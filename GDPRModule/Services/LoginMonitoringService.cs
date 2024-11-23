using Microsoft.Extensions.Logging;
using GDPRModule.Domain.LoginAudit;
using System.Net.Http.Json;

namespace GDPRModule.Services;

public class LoginMonitoringService : ILoginMonitoringService
{
    private readonly HttpClient _httpClient;
    private readonly INotificationService _notificationService;
    private readonly ILogger<LoginMonitoringService> _logger;
    private const int MAX_FAILED_ATTEMPTS = 3;

    public LoginMonitoringService(
        IHttpClientFactory httpClientFactory,
        INotificationService notificationService,
        ILogger<LoginMonitoringService> logger)
    {
        _httpClient = httpClientFactory.CreateClient("WebServer");
        _notificationService = notificationService;
        _logger = logger;
    }

    public async Task MonitorLoginAttemptAsync(LoginAttemptDto loginAttempt)
    {
        try
        {
            await _httpClient.PostAsJsonAsync("api/v1/audit/login", loginAttempt);

            if (!loginAttempt.IsSuccessful && await ShouldNotifyUserAsync(loginAttempt.Email))
            {
                await NotifyUserOfSuspiciousActivityAsync(loginAttempt);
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
        var response = await _httpClient.GetAsync($"api/v1/audit/login/failed-count/{email}");
        if (!response.IsSuccessStatusCode) return false;
        
        var failedCount = await response.Content.ReadFromJsonAsync<int>();
        return failedCount >= MAX_FAILED_ATTEMPTS;
    }

    private async Task NotifyUserOfSuspiciousActivityAsync(LoginAttemptDto loginAttempt)
    {
        try
        {
            var message = $"Multiple failed login attempts detected from IP {loginAttempt.IpAddress}";
            await _notificationService.SendSecurityAlertAsync(loginAttempt.Email, message);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to send security notification for {Email}", loginAttempt.Email);
        }
    }
}