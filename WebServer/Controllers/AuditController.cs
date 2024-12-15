using Microsoft.AspNetCore.Mvc;
using WebServer.Domain.GDPR;
using WebServer.Infrastructure.Repositories;

namespace WebServer.Controllers;

[ApiController]
[Route("api/v1/audit")]
public class AuditController : ControllerBase
{
    private readonly ILoginAttemptRepository _repository;
    private readonly ILogger<AuditController> _logger;

    public AuditController(ILoginAttemptRepository repository, ILogger<AuditController> logger)
    {
        _repository = repository;
        _logger = logger;
    }

    [HttpPost("login-attempts")]
    public async Task<IActionResult> LogLogin([FromBody] LoginAttemptDto attempt)
    {
        try
        {
            var loginAttempt = new LoginAttempt
            {
                Email = attempt.Email,
                IpAddress = attempt.IpAddress,
                IsSuccessful = attempt.IsSuccessful,
                Timestamp = DateTime.UtcNow
            };

            await _repository.AddAsync(loginAttempt);
            return Ok();
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to log login attempt");
            return StatusCode(500);
        }
    }

    [HttpGet("failed-attempts/{email}")]
    public async Task<IActionResult> GetFailedAttempts(string email)
    {
        var attempts = await _repository.GetFailedAttemptsAsync(email);
        return Ok(attempts);
    }

    [HttpGet("recent-attempts/{email}/{count}")]
    public async Task<IActionResult> GetRecentAttempts(string email, int count)
    {
        try
        {
            var attempts = await _repository.GetRecentAttemptsAsync(email, count);
            return Ok(attempts);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to get recent attempts for {Email}", email);
            return StatusCode(500, "Internal server error");
        }
    }
}