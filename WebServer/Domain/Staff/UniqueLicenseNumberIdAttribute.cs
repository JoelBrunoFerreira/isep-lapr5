using System.ComponentModel.DataAnnotations;
using System.Linq;
using Microsoft.EntityFrameworkCore;
using WebServer.Infrastructure;

public class UniqueLicenseNumberIdAttribute : ValidationAttribute
{
    protected override ValidationResult IsValid(object? value, ValidationContext validationContext)
    {
        // Tenta obter o contexto da aplicação
        var context = (ApplicationDbContext?)validationContext.GetService(typeof(ApplicationDbContext));
        
        // Verifica se o contexto é nulo
        if (context == null)
        {
            return new ValidationResult("O contexto da aplicação não está disponível.");
        }

        var licenseNumberId = value as string;

        // Verifica se o LicenseNumberId está vazio
        if (string.IsNullOrEmpty(licenseNumberId))
        {
            return ValidationResult.Success; // Se for vazio, não faz sentido validar
        }

        // Verifica se o LicenseNumberId já existe
        var exists = context.Staffs.Any(s => s.LicenseNumberId == licenseNumberId);
        if (exists)
        {
            return new ValidationResult("O License Number ID já está em uso.");
        }

        return ValidationResult.Success;
    }
}
