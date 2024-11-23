using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace WebServer.Domain.GDPR;
public interface ILoginAttemptRepository
{
    Task AddAsync(LoginAttempt attempt);
    Task<int> GetFailedAttemptsCountAsync(string email, TimeSpan window);
    Task<IEnumerable<LoginAttempt>> GetRecentAttemptsAsync(string email, int count);
}