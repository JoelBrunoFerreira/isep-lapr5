using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.AvailabilitySlot;

public class AvailabilitySlot
{
    [Key]
    [Required]
    public int SlotId { get; set; }
    
    public DateTime Start { get; set; }
    
    public DateTime End { get; set; }
    
    // ####################################
    // Navigation Keys --> aka foreign keys
    public int? StaffId { get; set; }

    public int? SurgeryRoomId { get; set; }

    public Staff.Staff? Staff { get; set; }
}