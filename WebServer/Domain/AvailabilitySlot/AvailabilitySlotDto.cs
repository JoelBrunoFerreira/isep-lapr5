using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.AvailabilitySlot;

public class AvailabilitySlotDto
{
    public int SlotId { get; set; }
    
    public DateTime Start { get; set; } = DateTime.UtcNow;
    
    public DateTime End { get; set; } = DateTime.UtcNow;

    public int? StaffId { get; set; }

    public int? SurgeryRoomId { get; set; }
    
}