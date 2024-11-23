using System.Net.Mail;
using System.Net;

namespace GDPRModule.Services;

public class EmailNotificationService : INotificationService
{
    private readonly ILogger<EmailNotificationService> _logger;
    private readonly SmtpClient _smtpClient;

    public EmailNotificationService(ILogger<EmailNotificationService> logger, IConfiguration configuration)
    {
        _logger = logger;
        _smtpClient = new SmtpClient
        {
            Host = "localhost",
            Port = 25,
            DeliveryMethod = SmtpDeliveryMethod.Network
        };
    }

    public async Task SendSecurityAlertAsync(string email, string message)
    {
        var mailMessage = new MailMessage
        {
            From = new MailAddress("superbook-security@isep.ipp.pt"),
            Subject = "Security Alert - Multiple failed login attempts with username: " + email,
            Body = message,
        };
        mailMessage.To.Add(email);

        await _smtpClient.SendMailAsync(mailMessage);
        _logger.LogInformation("Security alert sent to {Email}: {Message}", email, message);
    }

    public async Task SendBreachNotificationAsync(string email, string message)
    {
        var mailMessage = new MailMessage
        {
            From = new MailAddress("superbook-security@isep.ipp.pt"),
            Subject = "Security Breach Notification",
            Body = message,
        };
        mailMessage.To.Add(email);

        await _smtpClient.SendMailAsync(mailMessage);
        _logger.LogInformation("Breach notification sent to {Email}: {Message}", email, message);
    }
}