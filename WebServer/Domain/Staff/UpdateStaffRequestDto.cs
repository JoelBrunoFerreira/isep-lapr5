using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.Staff;
public class UpdateStaffRequestDto // <-- To PUT Requests
{

    public string LicenseNumberId { get; set; } = string.Empty;
    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public string FullName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;

    [RegularExpression(@"^\d{9}$", ErrorMessage = "Phone number must be 9 digits.")]
    public string PhoneNumber { get; set; } = string.Empty;

    public bool  IsActive { get; set; }
}