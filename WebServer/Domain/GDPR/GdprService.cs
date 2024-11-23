using WebServer.Domain.GDPR;

namespace WebServer.Domain.GDPR;

public class GdprService : IGdprService
{
    private readonly HttpClient _httpClient;
    private readonly ILogger<GdprService> _logger;

    public GdprService(IHttpClientFactory httpClientFactory, ILogger<GdprService> logger)
    {
        _httpClient = httpClientFactory.CreateClient("GDPRModule");
        _logger = logger;
    }

    public async Task LogLoginAttemptAsync(string email, string ipAddress, bool isSuccessful)
    {
        try
        {
            var loginAttempt = new
            {
                Email = email,
                IpAddress = ipAddress,
                IsSuccessful = isSuccessful,
                Timestamp = DateTime.UtcNow
            };

            await _httpClient.PostAsJsonAsync("api/v1/login-monitoring/monitor", loginAttempt);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to log login attempt with GDPR module");
        }
    }
}