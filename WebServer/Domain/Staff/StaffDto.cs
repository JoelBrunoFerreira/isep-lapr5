namespace WebServer.Domain.Staff;

public class StaffDto
{
   
    public int StaffId { get; set; }

    public string LicenseNumberId { get; set; } = string.Empty;
    
    public string FirstName { get; set; } = string.Empty;

    public string LastName { get; set; } = string.Empty;
  
    public string FullName { get; set; } = string.Empty;
  
    public Specialization.Specialization Specialization { get; set; } = null!;

    public string Email { get; set; } = string.Empty;

    public int PhoneNumber { get; set; }
    
    // One to Many Relationship
    public List<AvailabilitySlot.AvailabilitySlot> AvailabilitySlots { get; set; } =
        new List<AvailabilitySlot.AvailabilitySlot>();

}
