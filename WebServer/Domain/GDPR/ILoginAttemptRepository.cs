using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace WebServer.Domain.GDPR;
public interface ILoginAttemptRepository
{
    Task AddAsync(LoginAttempt loginAttempt);
    Task<IEnumerable<LoginAttempt>> GetFailedAttemptsAsync(string email);
    Task<IEnumerable<LoginAttempt>> GetRecentAttemptsAsync(string email, int count);
}