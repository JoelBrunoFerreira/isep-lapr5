using System.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Identity.Client;
using WebServer.Domain.SurgeryRoom;
using WebServer.Domain.ThreeDModule;

namespace WebServer.Controllers;

[Route("api/v1/room")]
[ApiController]
public class SurgeryRoomController : ControllerBase
{
    private readonly ISurgeryRoomService _surgeryRoomService;
    private readonly IThreeDService _threeDService;


    // Constructor
    // -----------------------------------------------------------
    public SurgeryRoomController(ISurgeryRoomService surgeryRoomService, IThreeDService threeDService)
    {
        _surgeryRoomService = surgeryRoomService;
        _threeDService = threeDService;
    }

    // GET: Get all rooms
    // --------------------------------------------------------------
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var rooms = await _surgeryRoomService.GetAllAsync();
        return Ok(rooms);
    }

    // GET: Get room by ID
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

    // POST: Create a new surgery room
    // --------------------------------------------------------------------
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateSurgeryRoomRequestDto surgeryRoomRequestDto)
    {
        var createdRoom = await _surgeryRoomService.CreateAsync(surgeryRoomRequestDto);
        return CreatedAtAction(nameof(GetById), new { id = createdRoom.RoomNumberId }, createdRoom);
    }

    // DELETE: Delete a surgery room by ID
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

    /*/ GET: Redirect to external website 3D Module
    // --------------------------------------------------------------------
    [HttpGet("3DFloor")]
    public async Task<IActionResult> RedirectToExternalWebsiteAsync()
    {
        var roomCount = await _surgeryRoomService.GetRoomCount();
        var activeRooms = await _surgeryRoomService.ActiveRoomCount();

        var protocol = "http";
        var host = "localhost";
        var port = "3000";

        bool result = await _threeDService.SendRoomDataToServerAsync(roomCount, activeRooms, protocol, host, port);
        if (!result)
        {
            return StatusCode(500, "Error while sending room data.");
        }
        string externalUrl = $"{protocol}://{host}:{port}/api/v1/server-page-url"; // Replace with your target URL
        return Redirect(externalUrl);
    }*/
    [HttpGet("roomStats")]
    public async Task<IActionResult> GetRoomStatsAsync()
    {
        try
        {
            var roomCount = await _surgeryRoomService.GetRoomCount();
            var activeRooms = await _surgeryRoomService.ActiveRoomCount();

            return Ok(new
            {
                totalRooms = roomCount,
                activeRooms = activeRooms
            });
        }
        catch (Exception)
        {
            return StatusCode(500, "Error fetching room stats.");
        }
    }

    [HttpGet("3DFloor")]
    public async Task<IActionResult> Open3DFloorBrowserAsync()
    {
        try
        {
            // Fetch room data
            var roomCount = await _surgeryRoomService.GetRoomCount();
            var activeRooms = await _surgeryRoomService.ActiveRoomCount();

            // Define target server and URL
            var protocol = "http";
            var host = "vsgate-http.dei.isep.ipp.pt";
            var port = "10342";
            string externalUrl = $"{protocol}://{host}:{port}/surgery_floor.html";

            // Send room data to the server
            bool dataSent = await _threeDService.SendRoomDataToServerAsync(roomCount, activeRooms, protocol, host, port);
            if (!dataSent)
            {
                return StatusCode(500, "Failed to send room data to the server.");
            }

            // Redirect the client to the external URL
            return Redirect(externalUrl);
        }
        catch (Exception ex)
        {
            return StatusCode(500, $"An unexpected error occurred: {ex.Message}");
        }
    }

}
