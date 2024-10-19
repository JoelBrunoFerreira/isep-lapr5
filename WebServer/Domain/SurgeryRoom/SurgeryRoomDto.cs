namespace WebServer.Domain.SurgeryRoom;

public class SurgeryRoomDto
{
    public int RoomNumberId { get; set; }

    public RoomType RoomTypeType { get; set; }
    
    public int Capacity { get; set; }
    
    public bool Equipment { get; set; } = true;

    public CurrentStatus CurrentStatus { get; set; }

    public List<AvailabilitySlot.AvailabilitySlot> MaintenanceSlots { get; set; } =
        new List<AvailabilitySlot.AvailabilitySlot>();
}