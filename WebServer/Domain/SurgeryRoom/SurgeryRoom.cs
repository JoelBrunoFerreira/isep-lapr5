using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.SurgeryRoom;

public class SurgeryRoom
{
    [Key]
    [Required]
    public int RoomNumberId { get; set; }

    [Required]
    public RoomType RoomTypeType { get; set; }
    
    [Required]
    [Range(2, 10)]
    public int Capacity { get; set; }
    
    [Required]
    public bool Equipment { get; set; } = true;

    [Required]
    public CurrentStatus CurrentStatus { get; set; }

    public List<AvailabilitySlot.AvailabilitySlot> MaintenanceSlots { get; set; } =
        new List<AvailabilitySlot.AvailabilitySlot>();

}