namespace WebServer.Domain.GDPR;

public class LoginAttemptDto
{
    public string Email { get; set; } = string.Empty;
    public string IpAddress { get; set; } = string.Empty;
    public bool IsSuccessful { get; set; }
    public DateTime Timestamp { get; set; }
    public string? FailureReason { get; set; }
}