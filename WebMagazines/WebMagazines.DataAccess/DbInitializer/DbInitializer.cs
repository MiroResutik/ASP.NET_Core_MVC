using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Text;
using WebMagazines.DataAccess.Data;
using WebMagazines.Models;
using WebMagazines.Models.ViewModels;
using WebMagazines.Utility;

namespace WebMagazines.DataAccess.DbInitializer
{
    public class DbInitializer : IDbInitializer
    {
        // Inject Application user, Identity Role and DB using constructor

        private readonly UserManager<ApplicationUser> _userManager;
        private readonly RoleManager<IdentityRole> _roleManager;
        private readonly ApplicationDbContext _db;

        public DbInitializer(
            UserManager<ApplicationUser> userManger,
            RoleManager<IdentityRole> roleManager, 
            ApplicationDbContext db )
        {
            _roleManager = roleManager;
            _userManager = userManger;
            _db = db;
        }
        public async Task InitializeAsync()
        {
            // Check whether there are any pending migrations to DB
            try
            {
                // Retrieve any pending migrations
                if((await _db.Database.GetPendingMigrationsAsync()).Any())
                {
                    // Apply any pending migrations
                    //await _db.Database.MigrateAsync();
                    await _db.Database.GetAppliedMigrationsAsync();
                }
            }
            catch (Exception)
            {

                throw;
            }

            // Check if the roles exist, and create them if they don't 
            if (!await _roleManager.RoleExistsAsync(SD.RoleCustomer))
            {
                await _roleManager.CreateAsync(new IdentityRole(SD.RoleAdmin));
                await _roleManager.CreateAsync(new IdentityRole(SD.RoleCustomer));
                await _roleManager.CreateAsync(new IdentityRole(SD.RoleEmployee));
            }

            
            // Create user with admin credentials
            ApplicationUser? user = await _userManager.FindByEmailAsync("admin@hotmail.co.uk");
            if (user == null)
            {
                var result = await _userManager.CreateAsync(new ApplicationUser
                {
                    UserName = "admin@hotmail.co.uk",
                    Email = "admin@hotmail.co.uk",
                    EmailConfirmed = true,
                    Name = "Admin",
                    PhoneNumber = "07912028577",
                    StreetAddress = "Admin Street",
                    City = "Bristol",
                    State = "UK",
                    PostalCode = "BS110LW"
                }, "Admin123?");

                if (result.Succeeded)
                {
                    user = await _userManager.FindByEmailAsync("admin@hotmail.co.uk");
                    if (user == null)
                    {
                        throw new InvalidOperationException("The admin user could not be retrieved after creation.");
                    }

                    // Give the user role of Admin
                    await _userManager.AddToRoleAsync(user, SD.RoleAdmin);
                }
            }
        }
    }
}
