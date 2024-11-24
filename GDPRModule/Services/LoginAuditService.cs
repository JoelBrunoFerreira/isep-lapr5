using GDPRModule.Domain.LoginAudit;
using GDPRModule.Domain.Notifications;
using GDPRModule.Constants;

namespace GDPRModule.Services;

public class LoginAuditService : ILoginAuditService
{
    private readonly HttpClient _httpClient;
    private readonly INotificationService _notificationService;
    private readonly ILogger<LoginAuditService> _logger;
    private const int SUSPICIOUS_IP_CHANGE_MINUTES = 30;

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
            else
            {
                await DetectIpBreachAsync(attempt);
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

    public async Task<bool> DetectIpBreachAsync(LoginAttemptDto attempt)
    {
        try
        {
            var response = await _httpClient.GetAsync($"api/v1/audit/recent-attempts/{attempt.Email}/2");
            response.EnsureSuccessStatusCode();
            
            var attempts = await response.Content.ReadFromJsonAsync<IEnumerable<LoginAttempt>>();
            if (attempts == null || !attempts.Any())
            {
                return false;
            }

            var recentAttempts = attempts.OrderByDescending(a => a.Timestamp).Take(2).ToList();
            if (recentAttempts.Count < 2) return false;

            var ipBreach = new IpBreachDetection
            {
                Email = attempt.Email,
                OriginalIp = recentAttempts[1].IpAddress,
                NewIp = recentAttempts[0].IpAddress,
                FirstAttempt = recentAttempts[1].Timestamp,
                SecondAttempt = recentAttempts[0].Timestamp
            };

            if (ipBreach.OriginalIp != ipBreach.NewIp && 
                ipBreach.TimeDifferenceMinutes < SUSPICIOUS_IP_CHANGE_MINUTES)
            {
                await NotifyIpBreachAsync(ipBreach);
                return true;
            }

            return false;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to detect IP breach for {Email}", attempt.Email);
            return false;
        }
    }

    private async Task NotifyIpBreachAsync(IpBreachDetection breach)
    {
        var geoLocationWarning = breach.TimeDifferenceMinutes < 5 
            ? "This login pattern is physically impossible and indicates a potential security breach."
            : "This login pattern is suspicious and requires your attention.";

        var notification = new BreachNotification
        {
            Email = breach.Email,
            Description = $"Suspicious login activity detected: Login attempts from different IP addresses ({breach.OriginalIp} and {breach.NewIp}) within {breach.TimeDifferenceMinutes:F1} minutes. {geoLocationWarning}",
            DetectionTime = DateTime.UtcNow,
            AffectedData = "Account access, IP addresses, and geolocation data",
            MitigationSteps = @"1. Your account access from new IP addresses will require additional verification
2. We have flagged these IP addresses for monitoring
3. A security review has been initiated for your account",
            UserRecommendations = @"1. Verify if you recently logged in from these locations:
   - Original location (IP: {breach.OriginalIp})
   - New location (IP: {breach.NewIp})
2. If you don't recognize either of these locations:
   - Change your password immediately at https://superbook.isep.ipp.pt/reset-password
   - Enable two-factor authentication in your security settings
   - Review all recent account activity
   - Check for unauthorized devices in your account settings
3. Consider these additional security measures:
   - Use a password manager
   - Don't reuse passwords across different services
   - Keep your recovery email and phone number up to date
4. Contact our security team immediately if:
   - You don't recognize these login locations
   - You notice any suspicious account activity
   - You need assistance securing your account",
            IsAuthorityNotified = true,
            AuthorityNotificationTime = DateTime.UtcNow
        };

        await _notificationService.SendDetailedBreachNotificationAsync(notification);
        await _notificationService.NotifyGdprAuthorityAsync(notification);
    }
}