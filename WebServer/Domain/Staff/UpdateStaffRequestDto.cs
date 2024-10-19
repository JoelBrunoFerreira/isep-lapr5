namespace WebServer.Domain.Staff;
public class UpdateStaffRequestDto  // <-- To PUT Requests
{
    
    public string Name { get; set; } = string.Empty;
    
    public string Job { get; set; } = string.Empty;
}