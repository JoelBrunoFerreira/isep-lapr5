using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.AvailabilitySlot;

public class CreateSlotRequestDto // <-- To POST Requests
{
    [Required]
    [DataType(DataType.Date)]
    public DateTime Start { get; set; } = DateTime.UtcNow;
    
    [Required]
    [DataType(DataType.Date)]
    public DateTime End { get; set; } = DateTime.UtcNow;
}