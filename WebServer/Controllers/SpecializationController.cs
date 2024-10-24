using Microsoft.AspNetCore.Mvc;
using WebServer.Domain.Specialization;

namespace WebServer.Controllers;

[Route("api/v1/specialization")]
[ApiController]

public class SpecializationController : ControllerBase
{
    private readonly ISpecializationService _specializationService;

    // Constructor
    // -----------------------------------------
    public SpecializationController(ISpecializationService specializationService)
    {
        _specializationService = specializationService;
    }
    
    
    // Methods
    // ------------------------------------------
    
    // GET Request
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var specializations = await _specializationService.GetAllAsync();
        
        return Ok(specializations);
    }
    
    // GET by id Request
    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById([FromRoute] int id)
    {
        var specialization = await _specializationService.GetByIdAsync(id);

        if (specialization == null)
        {
            return NotFound();
        }

        return Ok(specialization);
    }
    
    // POST Request
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateSpecializationRequestDto createSpecializationRequestDto)
    {
        var createdSpecialization = await _specializationService.CreateAsync(createSpecializationRequestDto);
        
        return CreatedAtAction(nameof(GetById), new { id = createdSpecialization.Id }, createdSpecialization);
    }
    
    // DELETE Request
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete([FromRoute] int id)
    {
        var isDeleted = await _specializationService.DeleteAsync(id);

        if (!isDeleted)
        {
            return NotFound();
        }

        return NoContent();
    }
}