
namespace GDPRModule.Domain.LoginAudit;

public class IpBreachDetection
{
    public required string Email { get; set; }
    public required string OriginalIp { get; set; }
    public required string NewIp { get; set; }
    public required DateTime FirstAttempt { get; set; }
    public required DateTime SecondAttempt { get; set; }
    public double TimeDifferenceMinutes => (SecondAttempt - FirstAttempt).TotalMinutes;
}