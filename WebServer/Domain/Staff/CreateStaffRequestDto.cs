namespace WebServer.Domain.Staff;

public class CreateStaffRequestDto  // <-- To POST Requests
{
    
    public string LicenseNumberId { get; set; } = string.Empty;
    
    public string FirstName { get; set; } = string.Empty;

    public string LastName { get; set; } = string.Empty;
  
    public string FullName { get; set; } = string.Empty;
  
    public Specialization.Specialization Specialization { get; set; } = null!;

    public string Email { get; set; } = string.Empty;

    public int PhoneNumber { get; set; }

    //One to many relationship
    public List<AvailabilitySlot.AvailabilitySlot> AvailabilitySlots { get; set; } = new List<AvailabilitySlot.AvailabilitySlot>();
    
    }