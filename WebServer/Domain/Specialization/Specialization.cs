using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.Specialization;

public class Specialization
{
    [Key]
    [Required]
    public int Id { get; set; }
    
    [Required]
    [MaxLength(50)]
    public string SpecializationTypes { get; set; } = string.Empty;
    
    // ####################################
    // Navigation Keys --> aka foreign keys
    public int? StaffId { get; set; }

    public Staff.Staff? Staff { get; set; }
}