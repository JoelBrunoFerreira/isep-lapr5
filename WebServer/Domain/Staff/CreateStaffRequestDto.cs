using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.Staff;

public class CreateStaffRequestDto  // <-- To POST Requests
{
    [Required]
    public string LicenseNumberId { get; set; } = string.Empty;

    [Required]
    public string FirstName { get; set; } = string.Empty;

    [Required]
    public string LastName { get; set; } = string.Empty;

    [Required]
    public string FullName { get; set; } = string.Empty;
    
    [Required]
    [EmailAddress]
    public string Email { get; set; } = string.Empty;

    [Required]
    [RegularExpression(@"^\d{9}$", ErrorMessage = "Phone number must be 9 digits.")]
    public string PhoneNumber { get; set; } = string.Empty;

    public bool  IsActive { get; set; }
    
}