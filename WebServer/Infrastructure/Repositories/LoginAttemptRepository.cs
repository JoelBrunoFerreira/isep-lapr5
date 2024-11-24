using Microsoft.EntityFrameworkCore;
using WebServer.Domain.GDPR;
using WebServer.Infrastructure;

namespace WebServer.Infrastructure.Repositories;

public class LoginAttemptRepository : ILoginAttemptRepository
{
    private readonly ApplicationDbContext _context;

    public LoginAttemptRepository(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task AddAsync(LoginAttempt loginAttempt)
    {
        await _context.LoginAttempts.AddAsync(loginAttempt);
        await _context.SaveChangesAsync();
    }

    public async Task<IEnumerable<LoginAttempt>> GetFailedAttemptsAsync(string email)
    {
        return await _context.LoginAttempts
            .Where(a => a.Email == email && !a.IsSuccessful)
            .OrderByDescending(a => a.Timestamp)
            .ToListAsync();
    }

    public async Task<IEnumerable<LoginAttempt>> GetRecentAttemptsAsync(string email, int count)
    {
        return await _context.LoginAttempts
            .Where(a => a.Email == email)
            .OrderByDescending(a => a.Timestamp)
            .Take(count)
            .ToListAsync();
    }
}