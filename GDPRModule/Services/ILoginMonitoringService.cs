
using GDPRModule.Domain.LoginAudit;

namespace GDPRModule.Services;

public interface ILoginMonitoringService
{
    Task MonitorLoginAttemptAsync(LoginAttemptDto loginAttempt);
    Task<bool> ShouldNotifyUserAsync(string email);
}