using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.Users;

public class RegisterPatientDto
{
    [Required]
    public string? Username { get; set; }
    
    [Required]
    [MinLength(9), MaxLength(9)]
    public int PhoneNumber { get; set; }
    
    [Required]
    [EmailAddress]
    public string? Email { get; set; }
    
    [Required]
    [DataType(DataType.Password)]
    public string? Password { get; set; }
    
}