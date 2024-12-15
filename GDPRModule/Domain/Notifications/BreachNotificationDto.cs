
namespace GDPRModule.Domain.Notifications;
public class BreachNotificationDto
{
    public string Email { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public DateTime DetectionTime { get; set; }
    public string AffectedData { get; set; } = string.Empty;
    public string MitigationSteps { get; set; } = string.Empty;
    public string UserRecommendations { get; set; } = string.Empty;
    public bool IsAuthorityNotified { get; set; }
    public DateTime? AuthorityNotificationTime { get; set; }
    public string BreachType { get; set; } = string.Empty;
}