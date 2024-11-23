using Microsoft.AspNetCore.Mvc;
using WebServer.Domain.Specialization;
using WebServer.Domain.Staff;
using WebServer.Infrastructure;

namespace WebServer.Controllers;

[Route("api/v1/specialization")]
[ApiController]

public class SpecializationController : ControllerBase
{
    private readonly ApplicationDbContext _context;
    private readonly ISpecializationService _specializationService;
    private readonly ISpecializationRepository _specializationRepository;
    private readonly IStaffRepository _staffRepository;

    // Constructor
    // -----------------------------------------
    public SpecializationController(ISpecializationService specializationService,
        ApplicationDbContext context, IStaffRepository staffRepository, ISpecializationRepository specializationRepository)
    {
        _context = context;
        _specializationService = specializationService;
        _staffRepository = staffRepository;
        _specializationRepository = specializationRepository;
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
    [HttpPost("{staffId:int}")]
    public async Task<IActionResult> Create([FromRoute] int staffId ,CreateSpecializationRequestDto createSpecializationRequestDto)
    {
        if (!ModelState.IsValid)
        {
            return BadRequest(ModelState);
        }

        if (!await _staffRepository.StaffExists(staffId))
        {
            return BadRequest("Staff Id not found");
        }

        var specializationModel = createSpecializationRequestDto.ToSpecializationFromCreateDto(staffId);
        
        await _specializationRepository.CreateAsync(specializationModel);
        
        return CreatedAtAction(nameof(GetById), new { id = specializationModel.Id }, specializationModel.ToSpecializationDto());
    }
    
    // PUT Request
    [HttpPut("{staffId:int}")]
    public async Task<IActionResult> Update([FromRoute] int staffId, UpdateSpecializationRequestDto updateSpecializationRequestDto)
    {
        if (!ModelState.IsValid)
        {
            return BadRequest(ModelState);
        }

        if (!await _staffRepository.StaffExists(staffId))
        {
            return BadRequest("Staff Id not found");
        }
        
        var updatedSpecialization = await _specializationService.UpdateAsync(staffId, updateSpecializationRequestDto);

        if (updatedSpecialization == null)
        {
            return NotFound();
        }

        return Ok(updatedSpecialization);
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