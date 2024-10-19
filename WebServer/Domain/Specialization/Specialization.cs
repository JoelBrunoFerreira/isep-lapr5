using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.Specialization;

public class Specialization
{
    [Key]
    [Required]
    public int Id { get; set; }
    
    public SpecializationTypes SpecializationTypes { get; set; }
}