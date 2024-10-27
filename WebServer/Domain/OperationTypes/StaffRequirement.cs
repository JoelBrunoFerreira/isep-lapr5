using System;
using System.ComponentModel.DataAnnotations;
using WebServer.Domain.OperationTypes.SurgeryPhases;
namespace WebServer.Domain.OperationTypes
{
public class StaffRequirement
{
    [Key]
    [Required]
    public int Id { get; set; }

    public string Role { get; set; } = string.Empty;

    public int Quantity { get; set; }

    [Required]
    public List<SurgeryPhase> RequiredPhases { get; private set; } = new();

    public StaffRequirement() {}

    public StaffRequirement(string role, int quantity, List<SurgeryPhase> requiredPhases)
    {
        if (string.IsNullOrWhiteSpace(role))
            throw new ArgumentException("Role must not be empty.");
        if (quantity <= 0)
            throw new ArgumentException("Quantity must be greater than zero.");
            
        if (requiredPhases == null || requiredPhases.Count == 0)
            throw new ArgumentException("At least one required phase must be specified.");

        Role = role;
        Quantity = quantity;
        RequiredPhases = requiredPhases;
    }

    public StaffRequirement(string role)
    {
        Role = role;
    }
}
}
