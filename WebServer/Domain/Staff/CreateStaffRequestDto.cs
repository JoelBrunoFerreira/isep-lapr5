using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.Staff;

public class CreateStaffRequestDto  // <-- To POST Requests
{
    
    public int StaffId { get; set; }
    public string LicenseNumberId { get; set; } = string.Empty;
    
    public string FirstName { get; set; } = string.Empty;

    public string LastName { get; set; } = string.Empty;
  
    public string FullName { get; set; } = string.Empty;
    
    [Required]
    [EmailAddress]
    public string Email { get; set; } = string.Empty;

    public string PhoneNumber { get; set; } = string.Empty;
    
}