using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.OperationRequests;

public class OperationRequest
{
    [Key]
    [Required]
    public int Id { get; set; }

    [Required]
    public string PatientId { get; set; } = string.Empty;

    [Required]
    public int DoctorId { get; set; }

    [Required]
    public int OperationTypeId { get; set; }
    
    [Required]
    public DateTime DeadLineDate { get; set; } 
    
    [Required]
    public PriorityLevel Priority { get; set; } = PriorityLevel.Low;
    
    public OperationRequestStatus? Status { get; set; } = OperationRequestStatus.Requested;

}
