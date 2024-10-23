using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.Users;

public class RegisterBackOfficeDto
{
    
    [Required]
    [EmailAddress]
    public string? Email { get; set; }
    
    [Required]
    [RegularExpression("Admin|Doctor|Nurse|Technician", ErrorMessage = "Invalid role!")]
    public string? Role { get; set; }

    [Required]
    [DataType(DataType.Password)]
    public string? Password { get; set; }
    
    [Required]
    public bool? IsActive { get; set; }
    
    
    // NOTES:
    // ----------------------------------------------------------------------------------------
    // For a backoffice user the username will be the email, with one of the following formats:
    // For Admins Ayearnnnnn@superbook.pt
    // For Doctors: Dyearnnnnn@superbook.pt
    // For Nurses: Nyearnnnnn@superbook.pt
    // For Technicians: Tyearnnnnn@superbook.pt
    // year e.g = 2024
    // nnnnn e.g = 12345 (Random unique number)
}