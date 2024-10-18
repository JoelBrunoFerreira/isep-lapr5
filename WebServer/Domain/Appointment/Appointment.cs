using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.Appointment;

public class Appointment
{
    [Key]
    [Required]
    public int Id { get; set; }
    
    [Required]
    public int RequestId { get; set; }

    [Required]
    public int RoomId { get; set; }
    
    [Required]
    public DateTime OperationDate { get; set; }

    [Required]
    public Status Status { get; set; }
}