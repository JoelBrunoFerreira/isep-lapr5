using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.Users;

public class UpdatePasswordRequestDto
{
    [Required]
    [EmailAddress]
    public string? Email { get; set; }
    
    [Required]
    [DataType(DataType.Password)]
    public string? NewPassword { get; set; }
}