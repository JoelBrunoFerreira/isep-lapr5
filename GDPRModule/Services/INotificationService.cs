using GDPRModule.Domain.Notifications;

namespace GDPRModule.Services;

public interface INotificationService
{
    Task SendSecurityAlertAsync(string email, string message);
    Task SendBreachNotificationAsync(string email, string message);
    Task NotifyGdprAuthorityAsync(BreachNotification breach);
    Task SendDetailedBreachNotificationAsync(BreachNotification breach);
}