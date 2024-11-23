using GDPRModule.Domain.LoginAudit;

namespace GDPRModule.Services;

public class LoginAuditService : ILoginAuditService
{
    private readonly HttpClient _httpClient;
    private readonly INotificationService _notificationService;
    private readonly ILogger<LoginAuditService> _logger;
    private const int FAILED_ATTEMPT_WINDOW_MINUTES = 30;
    private const int MAX_FAILED_ATTEMPTS = 3;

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
            // Send login attempt to WebServer for storage
            var response = await _httpClient.PostAsJsonAsync("api/v1/audit/login-attempts", attempt);
            response.EnsureSuccessStatusCode();

            if (!attempt.IsSuccessful)
            {
                var failedAttempts = await GetRecentFailedAttemptsAsync(attempt.Email);
                if (failedAttempts >= MAX_FAILED_ATTEMPTS)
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
        return await response.Content.ReadFromJsonAsync<int>();
    }

    private async Task NotifySecurityBreachAsync(string email, int failedAttempts)
    {
        var message = $"Security breach detected: {failedAttempts} failed login attempts in the last {FAILED_ATTEMPT_WINDOW_MINUTES} minutes";
        await _notificationService.SendBreachNotificationAsync(email, message);
    }
}