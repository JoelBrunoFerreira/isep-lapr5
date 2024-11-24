using Microsoft.AspNetCore.Mvc;
using WebServer.Domain.AvailabilitySlot;
using WebServer.Domain.Staff;
using WebServer.Domain.SurgeryRoom;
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
    private readonly ISurgeryRoomRepository _surgeryRoomRepository;
    
    // Constructor
    // -----------------------------------------------------------
    public AvailabilitySlotController(IAvailabilitySlotService availabilitySlotService, 
        ApplicationDbContext context, IAvailabilitySlotRepository availabilitySlotRepository, 
        IStaffRepository staffRepository, ISurgeryRoomRepository surgeryRoomRepository)
    {
        _context = context;
        _availabilitySlotService = availabilitySlotService;
        _staffRepository = staffRepository;
        _surgeryRoomRepository = surgeryRoomRepository;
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

    // GET for staffs by Date
    // ---------------------------------------------------------------
    [HttpGet("staff/{date}")]
    public async Task<IActionResult> GetForStaffsByDateAsync(string date)
    {
        var slots = await _availabilitySlotService.GetForStaffsByDateAsync(date);

        return Ok(slots);
    }

    // GET by SurgeryRoomId and Date
    // ---------------------------------------------------------------
    [HttpGet("surgeryRoom/{surgeryRoomId:int}/{date}")]
    public async Task<IActionResult> SearchAvailabilitySlotForSurgeryRoom([FromRoute] int surgeryRoomId, string date)
    {
        var slots = await _availabilitySlotService.GetBySurgeryRoomAndDateIdAsync(surgeryRoomId, date);

        return Ok(slots);
    }
    
    // POST 
    // --------------------------------------------------------------------
    [HttpPost("staff/{staffId:int}")]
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
        
        var createdSlot = await _availabilitySlotService.CreateAsyncForStaffs(availabilitySlotRequestDto, staffId);

        return CreatedAtAction(nameof(GetById), new { slotId = createdSlot.SlotId }, createdSlot);
    }

    // POST 
    // --------------------------------------------------------------------
    [HttpPost("surgeryRoom/{surgeryRoomId:int}")]
    public async Task<IActionResult> CreateMaintenanceSlot([FromRoute] int surgeryRoomId, CreateSlotRequestDto availabilitySlotRequestDto)
    {
        if (!ModelState.IsValid)
        {
            return BadRequest(ModelState);
        }
        
        if (!await _surgeryRoomRepository.SurgeryRoomExists(surgeryRoomId))
        {
            return BadRequest("SurgeryRoom Id not found");
        }
        
        var createdSlot = await _availabilitySlotService.CreateAsyncForSurgeryRooms(availabilitySlotRequestDto, surgeryRoomId);
        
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