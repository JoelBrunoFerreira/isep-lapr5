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

    public async Task AddAsync(LoginAttempt attempt)
    {
        _context.LoginAttempts.Add(attempt);
        await _context.SaveChangesAsync();
    }

    public async Task<IEnumerable<LoginAttempt>> GetFailedAttemptsAsync(string email)
    {
        return await _context.LoginAttempts
            .Where(l => l.Email == email && !l.IsSuccessful)
            .OrderByDescending(l => l.Timestamp)
            .ToListAsync();
    }

    public async Task<IEnumerable<LoginAttempt>> GetRecentAttemptsAsync(string email, int count)
    {
        return await _context.LoginAttempts
            .Where(l => l.Email == email)
            .OrderByDescending(l => l.Timestamp)
            .Take(count)
            .ToListAsync();
    }
}