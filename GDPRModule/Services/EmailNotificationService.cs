using System.Net.Mail;
using System.Net;
using GDPRModule.Domain.Notifications;

namespace GDPRModule.Services;

public class EmailNotificationService : INotificationService
{
    private readonly ILogger<EmailNotificationService> _logger;
    private readonly SmtpClient _smtpClient;
    private const string GDPR_AUTHORITY_EMAIL = "gdpr-authority@superbook.pt";

    private const string APP_EMAIL = "superbook@superbook.pt";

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
            From = new MailAddress(APP_EMAIL),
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

    public async Task SendDetailedBreachNotificationAsync(BreachNotification breach)
    {
        var subject = breach.Description.Contains("failed login attempts")
            ? "Security Alert - Multiple Failed Login Attempts Detected"
            : "Security Alert - Suspicious Login Location Detected";

        var userMessage = new MailMessage
        {
            From = new MailAddress("superbook-security@isep.ipp.pt"),
            Subject = subject,
            Body = $@"Dear User,

We have detected a potential security breach affecting your account.

Details:
{breach.Description}

Affected Data:
{breach.AffectedData}

Steps We're Taking:
{breach.MitigationSteps}

Recommended Actions:
{breach.UserRecommendations}

Please take immediate action to secure your account.

Best regards,
Security Team",
            IsBodyHtml = false
        };
        userMessage.To.Add(breach.Email);

        await _smtpClient.SendMailAsync(userMessage);
        _logger.LogInformation("Breach notification sent to user {Email}", breach.Email);
    }

    public async Task NotifyGdprAuthorityAsync(BreachNotification breach)
    {
        var authorityMessage = new MailMessage
        {
            From = new MailAddress("superbook-security@isep.ipp.pt"),
            Subject = $"GDPR Breach Report - {breach.DetectionTime:yyyy-MM-dd HH:mm:ss}",
            Body = $@"GDPR Breach Report

Incident Detection Time: {breach.DetectionTime:yyyy-MM-dd HH:mm:ss}
Affected User: {breach.Email}

Breach Details:
{breach.Description}

Affected Data:
{breach.AffectedData}

Mitigation Steps Taken:
{breach.MitigationSteps}

User Notification Status: Sent
User Notification Time: {DateTime.UtcNow:yyyy-MM-dd HH:mm:ss}

This report is submitted in compliance with GDPR Article 33 requirement for notification within 72 hours.",
            IsBodyHtml = false
        };
        authorityMessage.To.Add(GDPR_AUTHORITY_EMAIL);

        await _smtpClient.SendMailAsync(authorityMessage);
        _logger.LogInformation("GDPR authority notification sent for breach affecting {Email}", breach.Email);
    }
}