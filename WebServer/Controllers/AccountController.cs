using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebServer.Domain.Users;

namespace WebServer.Controllers;

[Route("api/v1/account")]
[ApiController]

public class AccountController : ControllerBase
{
    private readonly UserManager<User> _userManager;
    private readonly IUsersService _usersService;
    private readonly SignInManager<User> _signInManager;
    
    // Constructor
    // -----------------------------------------
    public AccountController(UserManager<User> userManager, IUsersService usersService, SignInManager<User> signInManager)
    {
        _userManager = userManager;
        _usersService = usersService;
        _signInManager = signInManager;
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
                UserName = registerPatientDto.Name,
                PhoneNumber = registerPatientDto.PhoneNumber,
                Email = registerPatientDto.Email,
                
            };
            
            var createdPatient = await _userManager.CreateAsync(user, registerPatientDto.Password ?? 
                                                                      throw new InvalidOperationException("Password is empty."));

            if (createdPatient.Succeeded)
            {
                var assignRole = await _userManager.AddToRoleAsync(user, "Patient");

                if (assignRole.Succeeded)
                {
                    return Ok(
                        new NewPatientDto
                        {
                            Name = user.UserName,
                            PhoneNumber = user.PhoneNumber,
                            Email = user.Email,
                            Token = _usersService.CreateToken(user)
                        });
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
    
    // POST <-- Login for Patients
    [HttpPost("login-Patient")]
    public async Task<IActionResult> Login([FromBody] LoginPatientDto loginPatientDto)
    {
        if (!ModelState.IsValid)
        {
            return BadRequest(ModelState);
        }
        
        var user = await _userManager.Users.FirstOrDefaultAsync(u => u.Email == loginPatientDto.Email.ToLower());

        if (user == null)
        {
            return Unauthorized("Invalid username.");
        }
        
        var result = await _signInManager.CheckPasswordSignInAsync(user, loginPatientDto.Password, false);

        if (!result.Succeeded)
        {
            return Unauthorized("Username not found or password is incorrect :(");
        }

        return Ok(
            new NewPatientDto
            {
                Name = user.UserName,
                Email = user.Email,
                PhoneNumber = user.PhoneNumber,
                Token = _usersService.CreateToken(user)
            });
    }
    
}