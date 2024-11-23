namespace GDPRModule.Services;

public interface INotificationService
{
    Task SendSecurityAlertAsync(string email, string message);
    Task SendBreachNotificationAsync(string email, string message);
}