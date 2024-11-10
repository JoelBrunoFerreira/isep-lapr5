using Microsoft.AspNetCore.Mvc;
using PlanningModule.Domain;

namespace PlanningModule.Controllers;

[ApiController]
[Route("[controller]")]
public class AvailabilitySlotController : ControllerBase
{
    private readonly IAvailabilitySlotService _availabilitySlotService;

    public AvailabilitySlotController(IAvailabilitySlotService availabilitySlotService)
    {
        _availabilitySlotService = availabilitySlotService;
    }

    //GET By roomId
    [HttpGet("{roomId}")]
    public async Task<IActionResult> GetBySurgeryRoomIdAsync([FromRoute] int roomId){
        var slots = await _availabilitySlotService.GetBySurgeryRoomIdAsync(roomId);
        if (slots == null){
            return NotFound("Availability slot not found");
        }
        return Ok(slots);
    }
}
