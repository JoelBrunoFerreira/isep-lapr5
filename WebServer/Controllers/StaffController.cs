using Microsoft.AspNetCore.Mvc;
using WebServer.Domain.Staff;

namespace WebServer.Controllers;

[Route("api/staff")]
[ApiController]
public class StaffController : Controller {
  private readonly IStaffService _staffService;

  public StaffController(IStaffService staffService)
  {
    _staffService = staffService;    
  }

//GET Requests - Read from DB

// ------------------------------------------------------------------------------
  [HttpGet] //Postman e Swagger route

  public async Task<IActionResult> GetAll(){
    var staff = await _staffService.GetAllAsync();
    return Ok(staff); //Retorna tudo o que for Staff
  }


  [HttpGet("{id:int}")] //GET by id

  public async Task<IActionResult> GetById([FromRoute] int id){
    var staff = await _staffService.GetByIdAsync(id);
    if (staff == null){
      return NotFound();
    }
    return Ok(staff);
  }

  [HttpPost] //POST 5.1.12

  public async Task<IActionResult> Create([FromBody] CreateStaffRequestDto staffDto){
    var createdStaff = await _staffService.CreateAsync(staffDto);
    return CreatedAtAction(nameof(GetById), new {id = createdStaff.StaffId}, createdStaff);
  }


  [HttpPut("{id:int}")] //PUT
  public async Task<IActionResult> Update([FromRoute] int id, [FromBody] UpdateStaffRequestDto staffDto){
    var updatedStaff = await _staffService.UpdateAsync(id, staffDto);
    if (updatedStaff == null){
      return NotFound();
    }
    return Ok(updatedStaff);
  }


  [HttpPatch("{id:int}")] //PATCH 5.1.13

  public async Task<IActionResult> Patch([FromRoute] int id, [FromBody] PatchStaffRequestDto staffDto){
    var updatedStaff = await _staffService.PatchAsync(id, staffDto);
    if (updatedStaff == null){
      return NotFound();
    }
    return Ok(updatedStaff);
  }

  [HttpDelete("{id:int}")] //DELETE

  public async Task<IActionResult> Delete([FromRoute] int id){
    var deletedStaff = await _staffService.DeleteAsync(id);
    if (!deletedStaff){
      return NotFound();
    }
    return NoContent();
  }

}