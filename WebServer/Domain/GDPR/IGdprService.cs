using System.Threading.Tasks;

namespace WebServer.Domain.GDPR;
public interface IGdprService
{
    Task LogLoginAttemptAsync(string email, string ipAddress, bool isSuccessful);
}