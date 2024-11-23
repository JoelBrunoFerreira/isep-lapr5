namespace GDPRModule.Domain.LoginAudit;

public class LoginAttemptDto
{
    public required string Email { get; set; }
    public required string IpAddress { get; set; }
    public bool IsSuccessful { get; set; }
    public DateTime Timestamp { get; set; }
    public string? FailureReason { get; set; }
}