using WebServer.Domain.AvailabilitySlot;
using WebServer.Domain.Specialization;

namespace WebServer.Domain.Staff;

public class StaffDto
{
    public int StaffId { get; set; }

    public string LicenseNumberId { get; set; } = string.Empty;
    
    public string FirstName { get; set; } = string.Empty;

    public string LastName { get; set; } = string.Empty;
  
    public string FullName { get; set; } = string.Empty;
    
    public string Email { get; set; } = string.Empty;

    public string PhoneNumber { get; set; } = string.Empty;
    
    // ###############################################################################################
    // One to Many Relationship
    public List<SpecializationDto> Specializations { get; set; } = new List<SpecializationDto>();
    public List<AvailabilitySlotDto> AvailabilitySlots { get; set; } = new List<AvailabilitySlotDto>();

}
