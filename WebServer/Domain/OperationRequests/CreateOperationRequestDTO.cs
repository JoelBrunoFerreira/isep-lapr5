namespace WebServer.Domain.OperationRequests.DTO;

public class CreateOperationRequestDTO
{
    public string PatientId { get; set; } = string.Empty;
    public int DoctorId { get; set; }
    public int OperationTypeId { get; set; }
    public DateTime DeadLineDate { get; set; }
    public int Priority { get; set; }
}
