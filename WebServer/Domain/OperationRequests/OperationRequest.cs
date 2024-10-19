using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.OperationRequests;

public class OperationRequest
{
    [Key]
    [Required]
    public int Id { get; set; }

    [Required]
    public int PatientId { get; set; }

    [Required]
    public int DoctorId { get; set; }

    [Required]
    public int OperationTypeId { get; set; }
    
    [Required]
    [DataType(DataType.DateTime)]
    public DateTime DeadLineDate { get; set; } 
    
    [Required]
    public PriorityLevel Priority { get; set; }
    
}