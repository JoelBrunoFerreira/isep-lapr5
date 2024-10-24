using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.Specialization;

public class CreateSpecializationRequestDto
{
    [Required]
    [RegularExpression("Cardiology|Neurology|Orthopedics|Dermatology|Pediatrics|" +
                       "Oncology|Gastroenterology|Psychiatry|Obstetrics|Pulmonology|Anesthesiology")]
    public string SpecializationTypes { get; set; } = string.Empty;
}