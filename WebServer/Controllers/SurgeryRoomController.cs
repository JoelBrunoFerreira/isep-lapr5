using Microsoft.AspNetCore.Mvc;
using WebServer.Domain.SurgeryRoom;

namespace WebServer.Controllers;

[Route("api/v1/room")]
[ApiController]
public class SurgeryRoomController : ControllerBase
{
    private readonly ISurgeryRoomService _surgeryRoomService;
    
    // Constructor
    // -----------------------------------------------------------
    public SurgeryRoomController(ISurgeryRoomService surgeryRoomService)
    {
        _surgeryRoomService = surgeryRoomService;
    }
    
    
    // GET
    // --------------------------------------------------------------
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var rooms = await _surgeryRoomService.GetAllAsync();
        
        return Ok(rooms);
    }

    // GET by id
    // ---------------------------------------------------------------
    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById([FromRoute] int id)
    {
        var room = await _surgeryRoomService.GetByIdAsync(id);

        if (room == null)
        {
            return NotFound();
        }

        return Ok(room);
    }
    
    // POST 
    // --------------------------------------------------------------------
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateSurgeryRoomRequestDto surgeryRoomRequestDto)
    {
        var createdRoom = await _surgeryRoomService.CreateAsync(surgeryRoomRequestDto);
        
        return CreatedAtAction(nameof(GetById), new { roomNumberId = createdRoom.RoomNumberId }, createdRoom);
    }
    
    // DELETE
    // --------------------------------------------------------------------
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete([FromRoute] int id)
    {
        var isDeleted = await _surgeryRoomService.DeleteAsync(id);

        if (!isDeleted)
        {
            return NotFound();
        }

        return NoContent();
    }
}