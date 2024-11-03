using System.ComponentModel.DataAnnotations;
using WebServer.Domain.OperationTypes.SurgeryPhases;
using System.Collections.Generic;

namespace WebServer.Domain.OperationTypes;

public class OperationType
{
    public int Id { get; set; }

    [Required]
    [MaxLength(30)] 
    // Name of the Operation Type
    public string Name { get; set; } = string.Empty;
    
    // Required Staff for the Operation Type
    [Required]
    public RequiredStaff RequiredStaff { get; set; } = new RequiredStaff();
    
    [Required]
     [Range(1, int.MaxValue, ErrorMessage = "Duration must be greater than zero.")]
    public int AnaesthesiaPreparationDuration { get; set; } // Duration in minutes

    [Required]
     [Range(1, int.MaxValue, ErrorMessage = "Duration must be greater than zero.")]
    public int SurgeryProcessDuration { get; set; } // Duration in minutes

    [Required]
     [Range(1, int.MaxValue, ErrorMessage = "Duration must be greater than zero.")]
    public int CleaningDuration { get; set; } // Duration in minutes

    [Required]
    public bool IsActive {get; set; } 
   
    public void AddStaffRequirement(string role, int quantity, List<SurgeryPhase> requiredPhases)
    {
        RequiredStaff.AddStaffRequirement(new StaffRequirement(role, quantity, requiredPhases));
    }

    
}
