using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.JsonPatch.Internal;

namespace WebServer.Domain.Staff;

public class PatchStaffRequestDto // <-- To PATCH Requests
{

    public string? FirstName { get; set; } = string.Empty;
    public string? LastName { get; set; } = string.Empty;
    public string? FullName { get; set; } = string.Empty;
    public string? LicenseNumberId { get; set; } = string.Empty;

  //  [EmailAddress(ErrorMessage = "Invalid Email Address")]
    public string? Email { get; set; } = string.Empty;

    [RegularExpression(@"^\d{9}$", ErrorMessage = "Phone number must be 9 digits.")]
    public string? PhoneNumber { get; set; } = string.Empty;

    public bool  IsActive { get; set; }
    
}