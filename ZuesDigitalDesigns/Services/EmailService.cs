using MailKit.Net.Smtp;
using MailKit.Security;
using MimeKit;
using System.Threading.Tasks;
using MailKit;
using Microsoft.Extensions.Configuration;

namespace ZuesDigitalDesigns.Services
{
    public class EmailService
    {
        private readonly IConfiguration _config;

        public EmailService(IConfiguration config)
        {
            _config = config;
        }
        
        internal sealed record SmtpSettings(
            string Address,
            string Host,
            int Port,
            string Password);

        internal static SmtpSettings LoadSettings(IConfiguration config)
        {
            string address = GetRequiredSetting(config, "Email:Address");
            string host = GetRequiredSetting(config, "Email:Host");
            string portValue = GetRequiredSetting(config, "Email:Port");
            string password = GetRequiredSetting(config, "Email:Password");

            if (!int.TryParse(portValue, out int port) || port < 1 || port > 65535)
            {
                throw new InvalidOperationException(
                    $"Configuration value 'Email:Port' must be a valid port number (1-65535), got '{portValue}'.");
            }

            return new SmtpSettings(address, host, port, password);
        }

        private static string GetRequiredSetting(IConfiguration config, string key)
        {
            string? value = config[key];
            if (string.IsNullOrWhiteSpace(value))
            {
                throw new InvalidOperationException(
                    $"Required configuration value '{key}' is missing or empty.");
            }

            return value;
        }

        internal static MimeMessage BuildMessage(
            string appAddress,
            string name,
            string emailAddress,
            string messageBody)
        {
            MimeMessage email = new MimeMessage();

            // Sender (Your authenticated app email)
            email.From.Add(new MailboxAddress(
                "Zues Digital Web",
                appAddress));

            // Receiver (You, getting the notification)
            email.To.Add(new MailboxAddress(
                "Zac Kimball",
                appAddress));

            email.Subject = $"New Quote Request from {name}";

            BodyBuilder builder = new BodyBuilder
            {
                TextBody = $"Name: {name}\n" +
                           $"Email: {emailAddress}\n\n" +
                           $"Message:\n{messageBody}"
            };

            email.Body = builder.ToMessageBody();

            // Sets Reply-To so you can easily hit reply in your inbox
            email.ReplyTo.Add(new MailboxAddress(name, emailAddress));

            return email;
        }

        public virtual async Task SendEmailAsync(
            string name,
            string emailAddress,
            string messageBody)
        {
            SmtpSettings settings = LoadSettings(_config);
            MimeMessage email = BuildMessage(settings.Address, name, emailAddress, messageBody);

            using (SmtpClient smtp = new SmtpClient())
            {
                smtp.CheckCertificateRevocation = false;

                await smtp.ConnectAsync(
                    settings.Host,
                    settings.Port,
                    SecureSocketOptions.StartTls);

                await smtp.AuthenticateAsync(
                    settings.Address,
                    settings.Password);

                await smtp.SendAsync(email);
                await smtp.DisconnectAsync(true);
            }
        }
    }
}