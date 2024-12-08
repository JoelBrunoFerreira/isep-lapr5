using System.ComponentModel.DataAnnotations;
namespace WebServer.Domain.SurgeryTypes;

public class SurgeryTypeDTO
{

    public int? SurgeryTypeId{ get; set; }
    
    [Required]
    [RegularExpression("^[a-zA-Z0-9-]{1,8}$", ErrorMessage = "InternalCode must be 1 to 8 characters long and only contain letters, numbers, or '-'.")]
    public string InternalCode { get; set; } = string.Empty;

    [Required]
    [StringLength(50, ErrorMessage = "Designation must not exceed 50 characters.")]
    public string Designation { get; set; } = string.Empty;


    [StringLength(100, ErrorMessage = "Description must not exceed 100 characters.")]
    public string Description { get; set; } = string.Empty;
}