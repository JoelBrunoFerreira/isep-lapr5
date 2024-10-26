namespace WebServer.Domain.OperationRequests;

public class OperationRequestUpdateDto
{
    public int PatientId { get; set; }
    public int DoctorId { get; set; }
    public int OperationTypeId { get; set; }
    public DateTime DeadLineDate { get; set; }
    public int Priority { get; set; }
    public OperationRequestStatus Status { get; set; }
}