using System.Security.Claims;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebServer.Domain.Patients;
using WebServer.Domain.Users;
using WebServer.Domain.GDPR;

namespace WebServer.Controllers;

[Route("api/v1/account")]
[ApiController]

public class AccountController : ControllerBase
{
    private readonly UserManager<User> _userManager;
    private readonly IUsersService _usersService;
    private readonly SignInManager<User> _signInManager;
    private readonly IPatientService _patientService;
    private readonly IGdprService _gdprService;

    // Constructor
    // -----------------------------------------
    public AccountController(UserManager<User> userManager, IUsersService usersService, SignInManager<User> signInManager, IPatientService patientService, IGdprService gdprService)
    {
        _userManager = userManager;
        _usersService = usersService;
        _signInManager = signInManager;
        _patientService = patientService;
        _gdprService = gdprService;
    }


    // ###########################################################################
    // ############################# For Patients ###########################
    // ###########################################################################

    // GET Requests - Read from DB
    // ------------------------------------------------------------------------------
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var users = await _userManager.Users.ToListAsync();

        var userDtos = new List<object>();

        foreach (var user in users)
        {
            var roles = await _userManager.GetRolesAsync(user);

            userDtos.Add(new
            {
                user.UserName,
                user.Email,
                Role = roles.FirstOrDefault(),
                user.IsActive
            });
        }

        return Ok(userDtos);
    }


    [HttpDelete("{email}")]
    public async Task<IActionResult> DeleteUser([FromRoute] string email)
    {
        var user = await _userManager.Users.FirstOrDefaultAsync(u => u.Email == email);

        if (user == null)
        {
            return NotFound("User not found.");
        }
        var phoneNumber = user.PhoneNumber;
        if (email != null && phoneNumber != null)
        {
            var isPatient = await _patientService.VerifyPatientProfileExistsAsync(email, phoneNumber);
            if (!(isPatient == null))
            {
                await _patientService.DeletePatientAsync(isPatient.MedicalRecordNumber);
            }
        }
        var result = await _userManager.DeleteAsync(user);
        if (!result.Succeeded)
        {
            return BadRequest(result.Errors);
        }

        return Ok(new { message = "User deleted successfully" });
    }

    // POST <-- Register new Patient
    [HttpPost("register-Patient")]
    public async Task<IActionResult> Register([FromBody] RegisterPatientDto registerPatientDto)
    {
        // Allow CORS
        Response.Headers.Append("Access-Control-Allow-Origin", "http://localhost:5173");
        Response.Headers.Append("Access-Control-Allow-Methods", "POST, GET, OPTIONS");
        Response.Headers.Append("Access-Control-Allow-Headers", "Content-Type");

        try
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }
            var getPatientDTO = await _patientService.VerifyPatientProfileExistsAsync(registerPatientDto.Email ?? string.Empty, registerPatientDto.PhoneNumber ?? string.Empty);
            if (getPatientDTO == null)
            {
                return BadRequest("Patient profile doesn't exist!");
            }

            // Will create a new User with email has Username and assign the role as Patient
            var user = new User
            {
                UserName = registerPatientDto.Email,
                PhoneNumber = registerPatientDto.PhoneNumber,
                Email = registerPatientDto.Email,

            };

            // Check if patient already exists in Patients repository, if not, will create the user.
            var createdPatient = await _userManager.CreateAsync(user, registerPatientDto.Password ??
                                                                      throw new InvalidOperationException("Password is empty."));

            // Todo send verification email...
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
        // Allow CORS
        Response.Headers.Append("Access-Control-Allow-Origin", "http://localhost:5173");
        Response.Headers.Append("Access-Control-Allow-Methods", "POST, GET, OPTIONS");
        Response.Headers.Append("Access-Control-Allow-Headers", "Content-Type");

        if (!ModelState.IsValid)
        {
            return BadRequest(ModelState);
        }

        var ipAddress = HttpContext.Connection.RemoteIpAddress?.ToString() ?? "unknown";

        var user = await _userManager.Users.FirstOrDefaultAsync(u => u.Email == loginPatientDto.Email.ToLower());

        if (user == null)
        {
            await _gdprService.LogLoginAttemptAsync(loginPatientDto.Email, ipAddress, false);
            return Unauthorized("Invalid username.");
        }

        var result = await _signInManager.CheckPasswordSignInAsync(user, loginPatientDto.Password, false);

        if (!result.Succeeded)
        {
            await _gdprService.LogLoginAttemptAsync(loginPatientDto.Email, ipAddress, false);
            return Unauthorized("Username not found or password is incorrect :(");
        }

        await _gdprService.LogLoginAttemptAsync(loginPatientDto.Email, ipAddress, true);

        return Ok(
            new NewPatientDto
            {
                Name = user.UserName,
                Email = user.Email,
                PhoneNumber = user.PhoneNumber,
                Token = _usersService.CreateToken(user)
            });
    }

    // ###########################################################################
    // ############################# For BackOffice ###########################
    // ###########################################################################

    // POST <-- Register new BackOffice User
    [HttpPost("register-BackOfficeUser")]
    public async Task<IActionResult> RegisterBackOfficeUser([FromBody] RegisterBackOfficeDto registerBackOfficeDto)
    {
        // Allow CORS
        Response.Headers.Append("Access-Control-Allow-Origin", "http://localhost:5173");
        Response.Headers.Append("Access-Control-Allow-Methods", "POST, GET, OPTIONS");
        Response.Headers.Append("Access-Control-Allow-Headers", "Content-Type");

        try
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var user = new User
            {
                UserName = registerBackOfficeDto.Email,
                Email = registerBackOfficeDto.Email,
                IsActive = true

            };

            var createdUser = await _userManager.CreateAsync(user, registerBackOfficeDto.Password ??
                                                                   throw new InvalidOperationException("Password is empty."));

            if (createdUser.Succeeded)
            {
                var assignRole = await _userManager.AddToRoleAsync(user, registerBackOfficeDto.Role ??
                                                                         throw new InvalidOperationException("Role is empty."));

                if (assignRole.Succeeded)
                {
                    return Ok(new
                    {
                        user.UserName,
                        user.Email, // <-- Will also be the Username
                        registerBackOfficeDto.Role,
                        IsActive = true,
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
                return BadRequest(createdUser.Errors);
            }
        }
        catch (Exception e)
        {
            return StatusCode(500, e.Message);
        }
    }

    // POST <-- Login for BackOffice Users
    [HttpPost("login-BackOfficeUser")]
    public async Task<IActionResult> LoginBackofficeUser([FromBody] LoginBackOfficeUserDto loginBackOfficeUserDto)
    {
        // Allow CORS
        Response.Headers.Append("Access-Control-Allow-Origin", "http://localhost:5173");
        Response.Headers.Append("Access-Control-Allow-Methods", "POST, GET, OPTIONS");
        Response.Headers.Append("Access-Control-Allow-Headers", "Content-Type");

        if (!ModelState.IsValid)
        {
            return BadRequest(ModelState);
        }

        var ipAddress = HttpContext.Connection.RemoteIpAddress?.ToString() ?? "unknown";

        var user = await _userManager.Users.FirstOrDefaultAsync(u => u.Email == loginBackOfficeUserDto.Email);

        if (user == null)
        {
            await _gdprService.LogLoginAttemptAsync(loginBackOfficeUserDto.Email, ipAddress, false);
            return Unauthorized("Invalid username.");
        }

        var result = await _signInManager.CheckPasswordSignInAsync(user, loginBackOfficeUserDto.Password, false);

        if (!result.Succeeded)
        {
            await _gdprService.LogLoginAttemptAsync(loginBackOfficeUserDto.Email, ipAddress, false);
            return Unauthorized("Username not found or password is incorrect :(");
        }

        await _gdprService.LogLoginAttemptAsync(loginBackOfficeUserDto.Email, ipAddress, true);
        var roles = await _userManager.GetRolesAsync(user);

        var role = roles.FirstOrDefault();

        return Ok(
            new NewBackOfficeUserDto
            {
                Email = user.Email,
                Role = role,
                IsActive = user.IsActive,
                Token = _usersService.CreateToken(user)
            });
    }

    [HttpPatch("update-password")]
    public async Task<IActionResult> UpdatePassword([FromBody] UpdatePasswordRequestDto updatePasswordDto)
    {
        if (!ModelState.IsValid)
        {
            return BadRequest(ModelState);
        }

        // Search user by email
        var user = await _userManager.FindByEmailAsync(updatePasswordDto.Email ??
                                                       throw new InvalidOperationException("No user found."));

        if (user == null)
        {
            return NotFound("User not found.");
        }

        var result = await _userManager.RemovePasswordAsync(user);
        if (!result.Succeeded)
        {
            return BadRequest(result.Errors);
        }

        result = await _userManager.AddPasswordAsync(user, updatePasswordDto.NewPassword ??
                                                           throw new InvalidOperationException("Must provide the new password."));
        if (!result.Succeeded)
        {
            return BadRequest(result.Errors);
        }

        return Ok("Password updated successfully.");
    }

    [HttpPut("update-state")]
    public async Task<IActionResult> UpdateUserState([FromBody] UpdateUserStateRequestDto updateUserStateDto)
    {
        if (!ModelState.IsValid)
        {
            return BadRequest(ModelState);
        }
        
        var user = await _userManager.FindByEmailAsync(updateUserStateDto.Email ?? 
                                                       throw new InvalidOperationException("No user found."));

        if (user == null)
        {
            return NotFound("User not found.");
        }

        // Convert IsActive from string to bool
        if (!bool.TryParse(updateUserStateDto.IsActive, out var isActive))
        {
            return BadRequest("Invalid state value.");
        }
        
        user.IsActive = isActive;
        
        var result = await _userManager.UpdateAsync(user);

        if (!result.Succeeded)
        {
            return BadRequest(result.Errors);
        }

        return Ok("User state updated successfully.");
    }
    
}
