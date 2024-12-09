using System.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Identity.Client;
using WebServer.Domain.SurgeryTypes;

namespace WebServer.Controllers;

[Route("api/v1/roomtype")]
[ApiController]
public class SurgeryTypeController : ControllerBase
{
    private readonly ISurgeryTypeService _surgeryTypeService;


    // Constructor
    // -----------------------------------------------------------
    public SurgeryTypeController(ISurgeryTypeService surgeryTypeService)
    {
        _surgeryTypeService = surgeryTypeService;
    }

    // GET all
    // --------------------------------------------------------------
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var types = await _surgeryTypeService.GetAllAsync();
        return Ok(types);
    }

    // GET by ID
    // ---------------------------------------------------------------
    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById([FromRoute] int id)
    {
        var type = await _surgeryTypeService.GetByIdAsync(id);

        if (type == null)
        {
            return NotFound();
        }

        return Ok(type);
    }

    // POST
    // --------------------------------------------------------------------
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] SurgeryTypeDTO dto)
    {
        var createdSurgeryType = await _surgeryTypeService.CreateAsync(dto);
        return CreatedAtAction(nameof(GetById), new { id = createdSurgeryType.SurgeryTypeId }, createdSurgeryType);
    }
    // PATCH
    [HttpPatch("{id:int}")]
        public async Task<IActionResult> Patch([FromRoute] int id, [FromBody] SurgeryTypeDTO dto)
        {
            var updatedSurgeryType = await _surgeryTypeService.PatchAsync(id, dto);

            if (updatedSurgeryType == null)
            {
                return NotFound();
            }

            return Ok(updatedSurgeryType);
        }

    // DELETE
    // --------------------------------------------------------------------
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete([FromRoute] int id)
    {
        var isDeleted = await _surgeryTypeService.DeleteAsync(id);

        if (!isDeleted)
        {
            return NotFound();
        }

        return NoContent();
    }

}
