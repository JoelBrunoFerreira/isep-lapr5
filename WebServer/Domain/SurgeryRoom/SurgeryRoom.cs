using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using WebServer.Domain.SurgeryTypes;

namespace WebServer.Domain.SurgeryRoom;

public class SurgeryRoom
{
    [Key]
    [Required]
    public int RoomNumberId { get; set; }

    // One-to-one relationship with SurgeryType
    [Required]
    public int SurgeryTypeId { get; set; } // Foreign key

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