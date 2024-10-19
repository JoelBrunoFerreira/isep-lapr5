using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.Users;

public class User
{
    [Key]
    [Required]
    public Guid Id { get; set; }
    
    [Required]
    [EmailAddress]
    public string Username { get; set; } = string.Empty;  // <-- Email 

    [Required]
    [DataType(DataType.Password)]
    public string Password { get; set; } = string.Empty;
    
    public Roles Role { get; set; } 
    
    public bool IsActive { get; set; } = false;
    
}