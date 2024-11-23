using GDPRModule.Domain.LoginAudit;
using GDPRModule.Domain.Notifications;
using GDPRModule.Constants;

namespace GDPRModule.Services;

public class LoginAuditService : ILoginAuditService
{
    private readonly HttpClient _httpClient;
    private readonly INotificationService _notificationService;
    private readonly ILogger<LoginAuditService> _logger;

    public LoginAuditService(
        IHttpClientFactory httpClientFactory,
        INotificationService notificationService,
        ILogger<LoginAuditService> logger)
    {
        _httpClient = httpClientFactory.CreateClient("WebServer");
        _notificationService = notificationService;
        _logger = logger;
    }

    public async Task ProcessLoginAttemptAsync(LoginAttemptDto attempt)
    {
        try
        {
            var response = await _httpClient.PostAsJsonAsync("api/v1/audit/login-attempts", attempt);
            response.EnsureSuccessStatusCode();

            if (!attempt.IsSuccessful)
            {
                var failedAttempts = await GetRecentFailedAttemptsAsync(attempt.Email);
                if (failedAttempts >= SecurityConstants.MAX_FAILED_ATTEMPTS)
                {
                    await NotifySecurityBreachAsync(attempt.Email, failedAttempts);
                }
            }
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to process login attempt for {Email}", attempt.Email);
            throw;
        }
    }

    public async Task<int> GetRecentFailedAttemptsAsync(string email)
    {
        var response = await _httpClient.GetAsync($"api/v1/audit/failed-attempts/{email}");
        response.EnsureSuccessStatusCode();
        
        var attempts = await response.Content.ReadFromJsonAsync<IEnumerable<LoginAttempt>>();
        if (attempts == null)
        {
            _logger.LogWarning("No attempts returned for email {Email}", email);
            return 0;
        }
        
        var cutoffTime = DateTime.UtcNow.AddMinutes(-SecurityConstants.FAILED_ATTEMPT_WINDOW_MINUTES);
        return attempts.Count(a => a.Timestamp >= cutoffTime);
    }

    private async Task NotifySecurityBreachAsync(string email, int failedAttempts)
    {
        var breach = new BreachNotification
        {
            Email = email,
            Description = $"Security breach detected: {failedAttempts} failed login attempts in the last {SecurityConstants.FAILED_ATTEMPT_WINDOW_MINUTES} minutes",
            DetectionTime = DateTime.UtcNow,
            AffectedData = "Login credentials",
            MitigationSteps = "Your account access has been temporarily restricted for security purposes.",
            UserRecommendations = @"1. Change your password immediately by visiting: https://superbook.isep.ipp.pt/reset-password
            2. Use a strong password with at least 12 characters
            3. Include numbers, symbols, and mixed case letters
            4. Do not reuse passwords from other accounts
            5. Enable two-factor authentication if available
            6. Contact support if you need assistance"
        };

        await _notificationService.SendDetailedBreachNotificationAsync(breach);
        await _notificationService.NotifyGdprAuthorityAsync(breach);
    }
}