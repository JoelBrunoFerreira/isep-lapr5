using System.ComponentModel.DataAnnotations;
namespace WebServer.Domain.SurgeryTypes;


public class SurgeryType {
    [Key]
    public int SurgeryTypeId  { get; set; }
    public string InternalCode { get; set; } = string.Empty;
    public string Designation { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;

}