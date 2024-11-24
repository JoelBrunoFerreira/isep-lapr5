using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.Specialization;

public class UpdateSpecializationRequestDto
{
    [Required]
    [RegularExpression("Cardiology|Neurology|Orthopedics|Dermatology|Pediatrics|" +
                       "Oncology|Gastroenterology|Psychiatry|Obstetrics|Pulmonology|" +
                       "Anesthesiology|Surgeon|Instrumentalist")]
    public string SpecializationTypes { get; set; } = string.Empty;
}    