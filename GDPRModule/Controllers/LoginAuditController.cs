using GDPRModule.Domain.LoginAudit;
using GDPRModule.Services;
using Microsoft.AspNetCore.Mvc;

namespace GDPRModule.Controllers;

[ApiController]
[Route("api/login-audit")]
public class LoginAuditController : ControllerBase
{
    private readonly ILoginAuditService _loginAuditService;
    private readonly ILogger<LoginAuditController> _logger;

    public LoginAuditController(ILoginAuditService loginAuditService, ILogger<LoginAuditController> logger)
    {
        _loginAuditService = loginAuditService;
        _logger = logger;
    }

    [HttpPost("record")]
    public async Task<IActionResult> RecordLoginAttempt([FromBody] LoginAttemptDto attempt)
    {
        try
        {
            await _loginAuditService.ProcessLoginAttemptAsync(attempt);
            return Ok();
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to record login attempt");
            return StatusCode(500, "Failed to process login attempt");
        }
    }
}