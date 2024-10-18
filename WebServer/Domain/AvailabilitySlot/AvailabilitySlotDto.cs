namespace WebServer.Domain.AvailabilitySlot;

public class AvailabilitySlotDto
{
    public int SlotId { get; set; }
    
    public DateTime Start { get; set; }
    public DateTime End { get; set; }
}