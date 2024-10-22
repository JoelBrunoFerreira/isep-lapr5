using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Identity;

namespace WebServer.Domain.Users;

public class User : IdentityUser
{
    // Check the RegisterPatientDto to see what attributes are required to register a Patient
    
    // Check the RegisterBackOfficeDto to see what attributes are required to register a BackOfficeUser
    
    // ##################################################################################################
    // Extra columns to AspNetUsers table add here....
    
    public override string? PhoneNumber { get; set; } = string.Empty;
    
    public bool IsActive { get; set; }
    
}