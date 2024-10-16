using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.SurgeryRoom;

public class SurgeryRoom
{
    [Key]
    public int RoomNumberId { get; set; }

    [Required]
    public RoomType RoomTypeType { get; set; }

    [Range(2, 10)]
    public int Capacity { get; set; }

    public bool Equipment { get; set; } = true;

    [Required]
    public CurrentStatus CurrentStatus { get; set; }

    public List<DateTime> MaintenanceSlots{ get; set; } = new List<DateTime>();
}