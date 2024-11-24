namespace WebServer.Domain.OperationRequests;

public class OperationRequestSearchDTO
{
   // public int? Id { get; set; }
    public string? PatientFullName { get; set; }
    // public int? DoctorId { get; set; }
    public string? OperationTypeName { get; set; }
    // public DateTime? DeadLineDate { get; set; }
    public PriorityLevel? Priority { get; set; }
    public OperationRequestStatus? Status { get; set; }

}
