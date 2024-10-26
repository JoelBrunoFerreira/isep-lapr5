namespace WebServer.Domain.OperationTypes;

using WebServer.Domain.Surgeries;

public class OperationTypeDTO
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public int AnaesthesiaPreparationDuration { get; set; } // Duration in minutes
    public int SurgeryProcessDuration { get; set; } // Duration in minutes
    public int CleaningDuration { get; set; } // Duration in minutes
    public List<StaffRequirementDTO> RequiredStaff { get; set; } = new List<StaffRequirementDTO>();
    public bool IsActive { get; set; }
}
