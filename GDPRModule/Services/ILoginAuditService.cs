using GDPRModule.Domain.LoginAudit;

namespace GDPRModule.Services;

public interface ILoginAuditService
{
    Task ProcessLoginAttemptAsync(LoginAttemptDto attempt);
    Task<int> GetRecentFailedAttemptsAsync(string email);
    Task<bool> DetectIpBreachAsync(LoginAttemptDto attempt);
}