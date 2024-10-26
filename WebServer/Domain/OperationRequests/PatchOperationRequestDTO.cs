namespace WebServer.Domain.OperationRequests.DTO;

public class PatchOperationRequestDTO
{
    public DateTime DeadLineDate { get; set; }
    public PriorityLevel Priority { get; set; }
    public OperationRequestStatus Status { get; set; }
}
