using WebServer.Domain.OperationTypes.SurgeryPhases;


namespace WebServer.Domain.OperationTypes;

public class StaffRequirementDTO
{
    public string Role { get; set; } = string.Empty;
    public int Quantity { get; set; }
    public List<SurgeryPhase> RequiredPhases { get; set; } = new List<SurgeryPhase>();

    public StaffRequirementDTO() {}

    public StaffRequirementDTO(string role, int quantity, List<SurgeryPhase> requiredPhases)
    {
        Role = role;
        Quantity = quantity;
        RequiredPhases = requiredPhases;
    }
}

