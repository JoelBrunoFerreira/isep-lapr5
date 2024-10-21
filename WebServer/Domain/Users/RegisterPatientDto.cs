using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.Users;

public class RegisterPatientDto
{
    [Required]
    public string? Name { get; set; }
    
    [Required]
    [MinLength(9), MaxLength(9)]
    public string? PhoneNumber { get; set; }
    
    [Required]
    [EmailAddress]
    public string? Email { get; set; }
    
    [Required]
    [DataType(DataType.Password)]
    public string? Password { get; set; }
    
}