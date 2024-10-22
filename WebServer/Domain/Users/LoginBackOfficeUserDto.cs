using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.Users;

public class LoginBackOfficeUserDto
{
    [Required]
    [EmailAddress]
    public string Email { get; set; } = string.Empty;
    
    [Required]
    [DataType(DataType.Password)]
    public string Password { get; set; } = string.Empty;
}