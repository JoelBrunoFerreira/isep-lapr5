using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using WebServer.Domain.Users;

namespace WebServer.Controllers;

[Route("api/v1/account")]
[ApiController]

public class AccountController : ControllerBase
{
    private readonly UserManager<User> _userManager;
    
    // Constructor
    // -----------------------------------------
    public AccountController(UserManager<User> userManager)
    {
        _userManager = userManager;
    }
    
    // POST <-- Register new Patient
    [HttpPost("register-Patient")]
    public async Task<IActionResult> Register([FromBody] RegisterPatientDto registerPatientDto)
    {
        try
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            // Will create a new User with email has Username and assign the role as Patient
            var user = new User
            {
                UserName = registerPatientDto.Username,
                PhoneNumber = registerPatientDto.PhoneNumber.ToString(),
                Email = registerPatientDto.Email,
                
            };
            
            var createdPatient = await _userManager.CreateAsync(user, registerPatientDto.Password);

            if (createdPatient.Succeeded)
            {
                var assignRole = await _userManager.AddToRoleAsync(user, "Patient");

                if (assignRole.Succeeded)
                {
                    return Ok("Patient successfully created");
                }
                else
                {
                    return BadRequest(assignRole.Errors);
                }
            }
            else
            {
                return BadRequest(createdPatient.Errors);
            }
        }
        catch (Exception e)
        {
            return StatusCode(500, e.Message);
        }
    }
}