using System;
using System.Collections.Generic;
using System.Text;

namespace WebMagazines.Business.Services.IServices
{
    public interface IEmailService
    {
        // Method/Base class to accept email parameters - 
        Task<bool> SendEmailAsync(string toEmail, string subject, string htmlContent);

        // Method to send order confirmation email
        Task<bool> SendOrderConfirmationEmailAsync(string toEmail, int orderId, decimal orderTotal);
    }
}
