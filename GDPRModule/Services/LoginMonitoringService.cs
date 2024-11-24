using Microsoft.Extensions.Logging;
using GDPRModule.Domain.LoginAudit;
using System.Net.Http.Json;
using GDPRModule.Constants;

namespace GDPRModule.Services;

public class LoginMonitoringService : ILoginMonitoringService
{
    private readonly ILoginAuditService _loginAuditService;
    private readonly ILogger<LoginMonitoringService> _logger;

    public LoginMonitoringService(
        ILoginAuditService loginAuditService,
        ILogger<LoginMonitoringService> logger)
    {
        _loginAuditService = loginAuditService;
        _logger = logger;
    }

    public async Task MonitorLoginAttemptAsync(LoginAttemptDto loginAttempt)
    {
        try
        {
            await _loginAuditService.ProcessLoginAttemptAsync(loginAttempt);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to monitor login attempt for {Email}", loginAttempt.Email);
            throw;
        }
    }

    public async Task<bool> ShouldNotifyUserAsync(string email)
    {
        var failedCount = await _loginAuditService.GetRecentFailedAttemptsAsync(email);
        return failedCount >= SecurityConstants.MAX_FAILED_ATTEMPTS;
    }
}