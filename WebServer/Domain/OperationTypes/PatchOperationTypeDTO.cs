namespace WebServer.Domain.OperationTypes;

public class PatchOperationTypeDTO
{
    public string Name { get; set; } = string.Empty;
    public int AnaesthesiaPreparationDuration { get; set; }
    public int SurgeryProcessDuration { get; set; }
    public int CleaningDuration { get; set; }
    public List<StaffRequirementDTO> RequiredStaff { get; set; } = new List<StaffRequirementDTO>();
}
