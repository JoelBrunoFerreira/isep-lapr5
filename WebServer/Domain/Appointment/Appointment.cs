using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.Appointment;

public class Appointment
{
    [Key]
    public int Id { get; set; }

    public int RequestId { get; set; }

    public int RoomId { get; set; }

    public DateTime OperationDate { get; set; }

    [Required]
    public Status Status { get; set; }
}