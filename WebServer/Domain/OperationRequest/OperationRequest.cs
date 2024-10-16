using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.OperationRequest;

public class OperationRequest
{
    [Key]
    public int Id { get; set; }

    public int PatientId { get; set; }

    public int DoctorId { get; set; }

    public int OperationTypeId { get; set; }
    
    public DateTime DeadLineDate { get; set; }
    
    [Required]
    public PriorityLevel Priority { get; set; }
    
}