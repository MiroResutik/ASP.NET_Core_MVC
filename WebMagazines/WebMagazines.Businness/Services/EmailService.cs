using Mailjet.Client;
using Mailjet.Client.TransactionalEmails;
using Microsoft.Extensions.Configuration;
using System;
using System.Collections.Generic;
using System.Text;
using WebMagazines.Business.Services.IServices;

namespace WebMagazines.Business.Services
{
    public class EmailService : IEmailService
    {
        // Private fields for configuration and Mailjet credentials
        private readonly IConfiguration _configuration;
        private readonly string _apiKey;
        private readonly string _secretKey;
        private readonly string _senderEmail;
        private readonly string _senderName;

        // Constructor to initialize configuration and retrieve Mailjet credentials
        public EmailService(IConfiguration configuration)
        {
            _configuration = configuration;
            _apiKey = _configuration["Mailjet:ApiKey"];
            _secretKey = _configuration["Mailjet:SecretKey"];
            _senderEmail = _configuration["Mailjet:SenderEmail"];
            _senderName = _configuration["Mailjet:SenderName"];
        }

        // Method to send an email using Mailjet
        public async Task<bool> SendEmailAsync(string toEmail, string subject, string htmlContent)
        {
            try
            {
                // Create Mailjet client
                MailjetClient client = new MailjetClient(_apiKey, _secretKey);

                // Build complete transaction email object with Properties included in the email - 
                var email = new TransactionalEmailBuilder().WithFrom(new SendContact(_senderEmail, _senderName))
                    .WithTo(new SendContact(toEmail))
                    .WithSubject(subject)
                    .WithHtmlPart(htmlContent)
                    .Build();

                // Send the email and check the response for success or failure
                var response = await client.SendTransactionalEmailAsync(email);

                // Check if the response contains messages and evaluate the status of the first message
                if (response.Messages != null && response.Messages.Length > 0)
                {
                    var message = response.Messages[0];
                    if (message.Status == "success")
                    {
                        return true;
                    }
                    else
                    {
                        return false;
                    }

                }

                return true;
            }
            catch (Exception e)
            {

                return false;
            }
        }

        // Method to send an order confirmation email with order details
        public async Task<bool> SendOrderConfirmationEmailAsync(
            string toEmail,
            int orderId,
            decimal orderTotal)
        {
            var subject = $"Order Confirmation #{orderId} - WebMagazines";

            var htmlContent = $@"
                <!DOCTYPE html>
                <html lang=""en"">
                <head>
                    <meta charset=""UTF-8"">
                    <meta name=""viewport"" content=""width=device-width, initial-scale=1.0"">
                    <title>Order Confirmation</title>
                </head>

                <body style=""
                    margin:0;
                    padding:0;
                    background-color:#f8fafc;
                    font-family:Arial,Helvetica,sans-serif;
                    color:#0f172a;
                "">

                    <table width=""100%"" cellpadding=""0"" cellspacing=""0"" border=""0""
                           style=""background-color:#f8fafc;padding:40px 15px;"">

                        <tr>
                            <td align=""center"">

                                <!-- Main Container -->
                                <table width=""100%"" cellpadding=""0"" cellspacing=""0"" border=""0""
                                       style=""
                                           max-width:600px;
                                           background-color:#ffffff;
                                           border-radius:12px;
                                           overflow:hidden;
                                           box-shadow:0 4px 15px rgba(15,23,42,0.08);
                                       "">

                                    <!-- Header -->
                                    <tr>
                                        <td align=""center""
                                            style=""
                                                padding:35px 25px;
                                                background:linear-gradient(135deg,#0f172a,#1e40af,#3b82f6);
                                            "">

                                            <div style=""
                                                width:55px;
                                                height:55px;
                                                line-height:55px;
                                                background-color:rgba(255,255,255,0.15);
                                                border-radius:50%;
                                                color:#ffffff;
                                                font-size:26px;
                                                margin-bottom:15px;
                                            "">
                                                ✓
                                            </div>

                                            <h1 style=""
                                                margin:0;
                                                color:#ffffff;
                                                font-size:28px;
                                                font-weight:700;
                                            "">
                                                Order Confirmed!
                                            </h1>

                                            <p style=""
                                                margin:10px 0 0;
                                                color:#dbeafe;
                                                font-size:15px;
                                            "">
                                                Thank you for shopping with WebMagazines
                                            </p>

                                        </td>
                                    </tr>


                                    <!-- Content -->
                                    <tr>
                                        <td style=""padding:35px 30px;"">

                                            <p style=""
                                                margin:0 0 15px;
                                                font-size:16px;
                                                line-height:1.6;
                                                color:#334155;
                                            "">
                                                Your order has been placed successfully.
                                                We've received your order and will begin
                                                processing it shortly.
                                            </p>


                                            <!-- Order Information -->
                                            <table width=""100%"" cellpadding=""0"" cellspacing=""0""
                                                   border=""0""
                                                   style=""
                                                       margin-top:25px;
                                                       border:1px solid #e2e8f0;
                                                       border-radius:10px;
                                                       overflow:hidden;
                                                   "">

                                                <tr>
                                                    <td colspan=""2""
                                                        style=""
                                                            padding:15px 18px;
                                                            background-color:#eff6ff;
                                                            border-bottom:1px solid #dbeafe;
                                                        "">

                                                        <strong style=""
                                                            color:#1e40af;
                                                            font-size:15px;
                                                        "">
                                                            ORDER DETAILS
                                                        </strong>

                                                    </td>
                                                </tr>

                                                <tr>
                                                    <td style=""
                                                        padding:15px 18px;
                                                        color:#64748b;
                                                        font-size:14px;
                                                    "">
                                                        Order Number
                                                    </td>

                                                    <td align=""right""
                                                        style=""
                                                            padding:15px 18px;
                                                            font-weight:700;
                                                            color:#0f172a;
                                                            font-size:14px;
                                                        "">
                                                        #{orderId}
                                                    </td>
                                                </tr>

                                                <tr>
                                                    <td style=""
                                                        padding:15px 18px;
                                                        color:#64748b;
                                                        font-size:14px;
                                                        border-top:1px solid #f1f5f9;
                                                    "">
                                                        Order Date
                                                    </td>

                                                    <td align=""right""
                                                        style=""
                                                            padding:15px 18px;
                                                            color:#0f172a;
                                                            font-size:14px;
                                                            border-top:1px solid #f1f5f9;
                                                        "">
                                                        {DateTime.Now:MMMM dd, yyyy}
                                                    </td>
                                                </tr>

                                            </table>


                                            <!-- Total -->
                                            <table width=""100%"" cellpadding=""0"" cellspacing=""0""
                                                   border=""0""
                                                   style=""
                                                       margin-top:20px;
                                                       border-radius:10px;
                                                       overflow:hidden;
                                                   "">

                                                <tr>
                                                    <td style=""
                                                        padding:20px;
                                                        background-color:#0f172a;
                                                    "">

                                                        <span style=""
                                                            color:#bfdbfe;
                                                            font-size:14px;
                                                        "">
                                                            Order Total
                                                        </span>

                                                    </td>

                                                    <td align=""right""
                                                        style=""
                                                            padding:20px;
                                                            background-color:#0f172a;
                                                        "">

                                                        <span style=""
                                                            color:#ffffff;
                                                            font-size:24px;
                                                            font-weight:700;
                                                        "">
                                                            {orderTotal:C}
                                                        </span>

                                                    </td>
                                                </tr>

                                            </table>


                                            <!-- Next Steps -->
                                            <div style=""
                                                margin-top:30px;
                                                padding:20px;
                                                background-color:#f8fafc;
                                                border-left:4px solid #2563eb;
                                                border-radius:6px;
                                            "">

                                                <p style=""
                                                    margin:0 0 8px;
                                                    color:#0f172a;
                                                    font-weight:700;
                                                    font-size:15px;
                                                "">
                                                    What's next?
                                                </p>

                                                <p style=""
                                                    margin:0;
                                                    color:#64748b;
                                                    font-size:14px;
                                                    line-height:1.6;
                                                "">
                                                    We'll process your order and keep you
                                                    updated as it moves through our
                                                    fulfilment process.
                                                </p>

                                            </div>


                                            <p style=""
                                                margin:30px 0 0;
                                                color:#64748b;
                                                font-size:14px;
                                                line-height:1.6;
                                            "">
                                                If you have any questions about your order,
                                                please contact the WebMagazines team.
                                            </p>

                                        </td>
                                    </tr>


                                    <!-- Footer -->
                                    <tr>
                                        <td align=""center""
                                            style=""
                                                padding:25px 30px;
                                                background-color:#f8fafc;
                                                border-top:1px solid #e2e8f0;
                                            "">

                                            <p style=""
                                                margin:0 0 8px;
                                                color:#1e40af;
                                                font-size:16px;
                                                font-weight:700;
                                            "">
                                                WebMagazines
                                            </p>

                                            <p style=""
                                                margin:0;
                                                color:#94a3b8;
                                                font-size:12px;
                                                line-height:1.5;
                                            "">
                                                Thank you for choosing WebMagazines.
                                            </p>

                                            <p style=""
                                                margin:12px 0 0;
                                                color:#cbd5e1;
                                                font-size:11px;
                                            "">
                                                This is an automated email. Please do not reply
                                                directly to this message.
                                            </p>

                                        </td>
                                    </tr>

                                </table>

                            </td>
                        </tr>

                    </table>

                </body>
                </html>";

            return await SendEmailAsync(toEmail, subject, htmlContent);
        }
    }
}
