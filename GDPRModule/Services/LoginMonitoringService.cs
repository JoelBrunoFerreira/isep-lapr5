using GDPRModule.Domain.LoginAudit;
using GDPRModule.Services;
using GDPRModule.Infrastructure;
using Microsoft.Extensions.Logging;

namespace GDPRModule.Services;

public class LoginMonitoringService : ILoginMonitoringService
{
    private readonly ILoginAttemptRepository _repository;
    private readonly HttpClient _httpClient;
    private readonly ILogger<LoginMonitoringService> _logger;
    private const int FAILED_ATTEMPT_WINDOW_MINUTES = 30;
    private const int MAX_FAILED_ATTEMPTS = 3;

    public LoginMonitoringService(
        ILoginAttemptRepository repository, 
        IHttpClientFactory httpClientFactory,
        ILogger<LoginMonitoringService> logger)
    {
        _repository = repository;
        _httpClient = httpClientFactory.CreateClient("WebServer");
        _logger = logger;
    }

    public async Task MonitorLoginAttemptAsync(LoginAttemptDto loginAttempt)
    {
        try
        {
            var attempt = new LoginAttempt
            {
                Email = loginAttempt.Email,
                IpAddress = loginAttempt.IpAddress,
                IsSuccessful = loginAttempt.IsSuccessful,
                Timestamp = DateTime.UtcNow
            };

            await _repository.AddAsync(attempt);

            if (!loginAttempt.IsSuccessful)
            {
                if (await ShouldNotifyUserAsync(loginAttempt.Email))
                {
                    await NotifyUserOfSuspiciousActivityAsync(loginAttempt);
                }
            }
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to monitor login attempt for {Email}", loginAttempt.Email);
            throw;
        }
    }

    public async Task<bool> ShouldNotifyUserAsync(string email)
    {
        var failedCount = await _repository.GetFailedAttemptsCountAsync(
            email, 
            TimeSpan.FromMinutes(FAILED_ATTEMPT_WINDOW_MINUTES));
        return failedCount >= MAX_FAILED_ATTEMPTS;
    }

    private async Task NotifyUserOfSuspiciousActivityAsync(LoginAttemptDto loginAttempt)
    {
        try
        {
            await _httpClient.PostAsJsonAsync("api/v1/notifications/security", new
            {
                Email = loginAttempt.Email,
                Message = $"Multiple failed login attempts detected from IP {loginAttempt.IpAddress}"
            });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to send security notification for {Email}", loginAttempt.Email);
            // Don't rethrow - notification failure shouldn't break the monitoring flow
        }
    }
}