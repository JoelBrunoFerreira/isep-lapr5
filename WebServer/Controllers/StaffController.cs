using Microsoft.AspNetCore.Mvc;
using WebServer.Domain.Staff;
using WebServer.Domain.ThreeDModule;
namespace WebServer.Controllers;

[Route("api/staff")]
[ApiController]
public class StaffController : Controller
{
  private readonly IStaffService _staffService;
  private readonly IThreeDService _threeDService;

  public StaffController(IStaffService staffService, IThreeDService threeDService)
  {
    _staffService = staffService;
    _threeDService = threeDService;
  }

  //GET Requests - Read from DB

  // ------------------------------------------------------------------------------
  [HttpGet] //Postman e Swagger route

  public async Task<IActionResult> GetAll()
  {
    var staff = await _staffService.GetAllAsync();
    return Ok(staff); //Retorna tudo o que for Staff
  }
 
 //TODO
 /*[HttpGet] //3D_module
 public async Task<IActionResult> ThreeDModule()
  {
   //String map = _threeDService.SurgeryRoomLayout(); 
   POST -> 3D_Module
    return Ok();
  }*/

  [HttpGet("{id:int}")] //GET by id

  public async Task<IActionResult> GetById([FromRoute] int id)
  {
    var staff = await _staffService.GetByIdAsync(id);
    if (staff == null)
    {
      return NotFound();
    }
    return Ok(staff);
  }

  [HttpPost] //POST 5.1.12

  public async Task<IActionResult> Create([FromBody] CreateStaffRequestDto staffDto)
  {
    var createdStaff = await _staffService.CreateAsync(staffDto);
    return CreatedAtAction(nameof(GetById), new { id = createdStaff.StaffId }, createdStaff);
  }


  [HttpPut("{id:int}")] //PUT
  public async Task<IActionResult> Update([FromRoute] int id, [FromBody] UpdateStaffRequestDto staffDto)
  {
    var updatedStaff = await _staffService.UpdateAsync(id, staffDto);
    if (updatedStaff == null)
    {
      return NotFound();
    }
    return Ok(updatedStaff);
  }


  [HttpPatch("{id:int}")] //PATCH 5.1.13

  public async Task<IActionResult> Patch([FromRoute] int id, [FromBody] PatchStaffRequestDto staffDto)
  {
    var updatedStaff = await _staffService.PatchAsync(id, staffDto);
    if (updatedStaff == null)
    {
      return NotFound();
    }
    return Ok(updatedStaff);
  }

  [HttpDelete("{id:int}")] //DELETE

  public async Task<IActionResult> Delete([FromRoute] int id)
  {
    var deletedStaff = await _staffService.DeleteAsync(id);
    if (!deletedStaff)
    {
      return NotFound();
    }
    return NoContent();
  }
  [HttpGet("search")]
  public async Task<IActionResult> SearchStaff([FromQuery] StaffDto dto)
  {
    try
    {
      // Call the service to search for staff based on the provided criteria
      var staffList = await _staffService.SearchStaff(
          dto.StaffId,
          dto.LicenseNumberId,
          dto.FirstName,
          dto.LastName,
          dto.FullName,
          dto.Email,
          dto.PhoneNumber
      );

      // If no staff members are found, return 404 Not Found
      if (staffList == null || staffList.Count == 0)
      {
        return NotFound("No staff members found matching the search criteria.");
      }

      // Return 200 OK with the list of staff members
      return Ok(staffList);
    }
    catch (ArgumentException ex)
    {
      // Return 400 Bad Request if the search criteria are invalid
      return BadRequest(ex.Message);
    }
    catch (Exception ex)
    {
      // Return 500 Internal Server Error for any unexpected issues
      return StatusCode(500, $"An error occurred: {ex.Message}");
    }
  }

}
