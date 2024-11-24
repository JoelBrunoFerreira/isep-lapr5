using WebServer.Domain.OperationTypes;
using System.ComponentModel.DataAnnotations;
using WebServer.Domain.OperationTypes.SurgeryPhases;
namespace WebServer.Domain.OperationTypes
{
public class RequiredStaff
{
    [Key]
    [Required]
    public int Id { get; set; }

    [Required]
    public int OperationTypeId { get; set; }

    public List<StaffRequirement> StaffRequirements { get; set; } = new List<StaffRequirement>();

    public RequiredStaff() {}

    public RequiredStaff(List<StaffRequirement> staffRequirements)
    {
        StaffRequirements = staffRequirements;
    }

    public void AddStaffRequirement(StaffRequirement staffRequirement)
    {
        StaffRequirements.Add(staffRequirement);
    }

    public void RemoveStaffRequirement(StaffRequirement staffRequirement)
    {
        StaffRequirements.Remove(staffRequirement);
    }
}   
}
