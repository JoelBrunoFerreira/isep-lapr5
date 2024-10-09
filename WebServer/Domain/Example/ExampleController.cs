using Microsoft.AspNetCore.Mvc;
using WebServer.Infrastructure;

namespace WebServer.Domain.Example;

[Route("api/example")]
[ApiController]
public class ExampleController : ControllerBase
{

    private readonly ApplicationDbContext _context;
    private readonly IExampleRepository _exampleRepository;
    
    
    // Constructor
    // -----------------------------------------
    public ExampleController(ApplicationDbContext context, IExampleRepository exampleRepository)
    {
        _exampleRepository = exampleRepository;
        _context = context;
    }
    
    
    // Get Request - Read from DB
    // ------------------------------------------------------------------------------
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var examples = await _exampleRepository.GetAllAsync();
        var exampleDto = examples.Select(s => s.ToExampleDto());

        return Ok(examples);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById([FromRoute] int id)
    {
        var example = await _exampleRepository.GetByIdAsync(id);

        if (example == null)
        {
            return NotFound();
        }
        
        return Ok(example.ToExampleDto());
    }
    
    // Post Request - Create/Insert from DB
    // Note:
    // The Data will be passed in JSON format through the body and not through the URL
    // --------------------------------------------------------------------------------
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateExampleRequestDto exampleDto)
    {
        var exampleModel = exampleDto.ToExampleFromCreateDto();
        
        await _exampleRepository.CreateAsync(exampleModel);
        
        return CreatedAtAction(nameof(GetById), new { id = exampleModel.Id }, exampleModel.ToExampleDto());
    }
    
    // Put Request - Update from DB
    // ----------------------------------------------------------------------------------
    [HttpPut("{id}")]
    public async Task<IActionResult> Update([FromRoute] int id, [FromBody] UpdateExampleRequestDto updateDto)
    {
        var exampleModel = await _exampleRepository.UpdateAsync(id, updateDto);

        if (exampleModel == null)
        {
            return NotFound();
        }
        
        return Ok(exampleModel.ToExampleDto());
    }
    
    // Delete Request - Delete from DB
    // ----------------------------------------------------------------------------------
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete([FromRoute] int id)
    {
        var exampleModel = await _exampleRepository.DeleteAsync(id);
        
        if (exampleModel == null)
        {
            return NotFound();
        }
        
        return NoContent();
    }
}