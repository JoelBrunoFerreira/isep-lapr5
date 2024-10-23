namespace WebServer.Domain.Users;

public class NewPatientDto
{
    public string? Name { get; set; } = string.Empty;

    public string? PhoneNumber { get; set; } = string.Empty;

    public string? Email { get; set; } = string.Empty;

    public string Token { get; set; } = string.Empty;
}