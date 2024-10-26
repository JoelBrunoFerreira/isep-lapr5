namespace WebServer.Domain.OperationRequests;

public class OperationRequestSearchDTO
{
    public int? Id { get; set; }
    public string? PatientId { get; set; }
    public int? DoctorId { get; set; }
    public int? OperationTypeId { get; set; }
    public DateTime? DeadLineDate { get; set; }
    public PriorityLevel? Priority { get; set; }
    public OperationRequestStatus? Status { get; set; }

}
