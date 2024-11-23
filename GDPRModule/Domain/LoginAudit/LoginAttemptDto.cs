using System;

namespace GDPRModule.Domain.LoginAudit;

public class LoginAttemptDto
{
    public string Email { get; set; }
    public string IpAddress { get; set; }
    public bool IsSuccessful { get; set; }
    public DateTime Timestamp { get; set; }
    public string? FailureReason { get; set; }
}