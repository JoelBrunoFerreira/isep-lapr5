namespace WebServer.Domain.Staff;

public class PatchStaffRequestDto // <-- To PATCH Requests
{
    public string? Email { get; set; } = string.Empty;

    public int? PhoneNumber { get; set; }

    public Specialization.Specialization? Specialization { get; set; } = null!;

    public List<AvailabilitySlot.AvailabilitySlot>? AvailabilitySlots { get; set; } = new List<AvailabilitySlot.AvailabilitySlot>();
}