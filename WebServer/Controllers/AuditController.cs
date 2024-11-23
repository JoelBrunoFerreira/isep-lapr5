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
    private const int FAILED_ATTEMPT_WINDOW_MINUTES = 30;

    public AuditController(ILoginAttemptRepository repository, ILogger<AuditController> logger)
    {
        _repository = repository;
        _logger = logger;
    }

    [HttpPost("login")]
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

    [HttpGet("login/failed-count/{email}")]
    public async Task<IActionResult> GetFailedLoginCount(string email)
    {
        var count = await _repository.GetFailedAttemptsCountAsync(
            email, 
            TimeSpan.FromMinutes(FAILED_ATTEMPT_WINDOW_MINUTES));
        return Ok(count);
    }
}