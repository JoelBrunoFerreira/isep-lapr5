namespace WebServer.Domain.Staff;
public class UpdateStaffRequestDto  // <-- To PUT Requests
{
    
  public string LicenseNumberId { get; set; } = string.Empty;
    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public string FullName { get; set; } = string.Empty;
    public Specialization.Specialization Specialization { get; set; } = null!;
    public string Email { get; set; } = string.Empty;
    public int PhoneNumber { get; set; }
}