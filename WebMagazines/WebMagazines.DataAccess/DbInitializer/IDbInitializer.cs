using System;
using System.Collections.Generic;
using System.Text;

namespace WebMagazines.DataAccess.DbInitializer
{
    public interface IDbInitializer
    {
        // Method to initialize the database, apply migrations, and seed roles and admin user
        Task InitializeAsync();
    }
}
