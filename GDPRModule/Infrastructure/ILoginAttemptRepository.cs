using GDPRModule.Domain.LoginAudit;

namespace GDPRModule.Infrastructure;
public interface ILoginAttemptRepository
{
    Task AddAsync(LoginAttempt attempt);
    Task<int> GetFailedAttemptsCountAsync(string email, TimeSpan window);
}