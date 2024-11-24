using GDPRModule.Services;
using GDPRModule.Domain.LoginAudit;
using Microsoft.AspNetCore.Mvc;

namespace GDPRModule.Controllers;

[ApiController]
[Route("api/v1/login-monitoring")]
public class LoginMonitoringController : ControllerBase
{
    private readonly ILoginMonitoringService _monitoringService;
    private readonly ILogger<LoginMonitoringController> _logger;

    public LoginMonitoringController(ILoginMonitoringService monitoringService, ILogger<LoginMonitoringController> logger)
    {
        _monitoringService = monitoringService;
        _logger = logger;
    }

    [HttpPost("monitor")]
    public async Task<IActionResult> MonitorLoginAttempt([FromBody] LoginAttemptDto loginAttempt)
    {
        try
        {
            await _monitoringService.MonitorLoginAttemptAsync(loginAttempt);
            return Ok();
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to monitor login attempt");
            return StatusCode(500, "Internal server error");
        }
    }
}