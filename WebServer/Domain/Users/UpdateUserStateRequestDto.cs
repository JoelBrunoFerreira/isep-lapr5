using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.Users;

public class UpdateUserStateRequestDto
{
    [Required]
    [EmailAddress]
    public string? Email { get; set; }
    
    [Required]
    public string? IsActive { get; set; }
}