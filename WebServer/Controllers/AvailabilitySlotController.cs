using Microsoft.AspNetCore.Mvc;
using WebServer.Domain.AvailabilitySlot;

namespace WebServer.Controllers;

[Route("api/v1/slot")]
[ApiController]
public class AvailabilitySlotController : ControllerBase
{
    private readonly IAvailabilitySlotService _availabilitySlotService;
    
    // Constructor
    // -----------------------------------------------------------
    public AvailabilitySlotController(IAvailabilitySlotService availabilitySlotService)
    {
        _availabilitySlotService = availabilitySlotService;
    }
    
    
    // GET
    // --------------------------------------------------------------
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var slots = await _availabilitySlotService.GetAllAsync();
        
        return Ok(slots);
    }

    // GET by id
    // ---------------------------------------------------------------
    [HttpGet("{slotId:int}")]
    public async Task<IActionResult> GetById([FromRoute] int slotId)
    {
        var slot = await _availabilitySlotService.GetByIdAsync(slotId);

        if (slot == null)
        {
            return NotFound();
        }

        return Ok(slot);
    }
    
    // POST 
    // --------------------------------------------------------------------
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateSlotRequestDto availabilitySlotRequestDto)
    {
        var createdSlot = await _availabilitySlotService.CreateAsync(availabilitySlotRequestDto);
        
        return CreatedAtAction(nameof(GetById), new { slotId = createdSlot.SlotId }, createdSlot);
    }
    
    // DELETE
    // --------------------------------------------------------------------
    [HttpDelete("{slotId:int}")]
    public async Task<IActionResult> Delete([FromRoute] int slotId)
    {
        var isDeleted = await _availabilitySlotService.DeleteAsync(slotId);

        if (!isDeleted)
        {
            return NotFound();
        }

        return NoContent();
    }
}