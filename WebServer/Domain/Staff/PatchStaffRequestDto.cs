namespace WebServer.Domain.Staff;

public class PatchStaffRequestDto // <-- To PATCH Requests
{
    public string? Name { get; set; }
    
    public string? Job { get; set; }
}