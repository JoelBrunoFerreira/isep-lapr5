using Microsoft.AspNetCore.Mvc;
using WebServer.Domain.AvailabilitySlot;
using WebServer.Domain.Staff;
using WebServer.Infrastructure;

namespace WebServer.Controllers;

[Route("api/v1/slot")]
[ApiController]
public class AvailabilitySlotController : ControllerBase
{
    private readonly ApplicationDbContext _context;
    private readonly IAvailabilitySlotService _availabilitySlotService;
    private readonly IAvailabilitySlotRepository _availabilitySlotRepository;
    private readonly IStaffRepository _staffRepository;
    
    // Constructor
    // -----------------------------------------------------------
    public AvailabilitySlotController(IAvailabilitySlotService availabilitySlotService, 
        ApplicationDbContext context, IAvailabilitySlotRepository availabilitySlotRepository, 
        IStaffRepository staffRepository)
    {
        _context = context;
        _availabilitySlotService = availabilitySlotService;
        _staffRepository = staffRepository;
        _availabilitySlotRepository = availabilitySlotRepository;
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
    [HttpPost("{staffId:int}")]
    public async Task<IActionResult> Create([FromRoute] int staffId, CreateSlotRequestDto availabilitySlotRequestDto)
    {
        if (!ModelState.IsValid)
        {
            return BadRequest(ModelState);
        }
        
        if (!await _staffRepository.StaffExists(staffId))
        {
            return BadRequest("Staff Id not found");
        }
        
        var availabilityModel = availabilitySlotRequestDto.ToAvailabilitySlotFromCreateDto(staffId);
        
        await _availabilitySlotRepository.CreateAsync(availabilityModel);
        
        return CreatedAtAction(nameof(GetById), new { slotId = availabilityModel.SlotId }, availabilityModel);
    }
    /* // POST 
    // --------------------------------------------------------------------
    [HttpPost("{surgeryRoomId:int}")]
    public async Task<IActionResult> CreateMaintenanceSlot([FromRoute] int surgeryRoomId, CreateSlotRequestDto availabilitySlotRequestDto)
    {
        if (!ModelState.IsValid)
        {
            return BadRequest(ModelState);
        }
        
        if (!await _staffRepository.StaffExists(surgeryRoomId))
        {
            return BadRequest("Staff Id not found");
        }
        
        var availabilityModel = availabilitySlotRequestDto.ToAvailabilitySlotFromCreateDto(surgeryRoomId);
        
        await _availabilitySlotRepository.CreateAsync(availabilityModel);
        
        return CreatedAtAction(nameof(GetById), new { slotId = availabilityModel.SlotId }, availabilityModel);
    } */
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