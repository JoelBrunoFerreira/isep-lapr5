namespace WebServer.Domain.AvailabilitySlot;

public class CreateSlotRequestDto // <-- To POST Requests
{
    public DateTime Start { get; set; } 
    public DateTime End { get; set; } 
}