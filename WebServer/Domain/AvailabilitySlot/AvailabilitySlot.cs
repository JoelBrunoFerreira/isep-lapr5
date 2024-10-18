using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.AvailabilitySlot;

public class AvailabilitySlot
{
    [Key]
    [Required]
    public int SlotId { get; set; }

    [Required] 
    [DataType(DataType.DateTime)] 
    public DateTime Start { get; set; }
    
    [Required]
    [DataType(DataType.DateTime)]
    public DateTime End { get; set; }
}