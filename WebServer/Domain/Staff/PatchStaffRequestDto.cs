using Microsoft.AspNetCore.JsonPatch.Internal;

namespace WebServer.Domain.Staff;

public class PatchStaffRequestDto // <-- To PATCH Requests
{
    public string? Email { get; set; } = string.Empty;

    public string? PhoneNumber { get; set; } = string.Empty;
    
}