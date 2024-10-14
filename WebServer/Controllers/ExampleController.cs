using Microsoft.AspNetCore.Mvc;
using WebServer.Domain.Example;
using WebServer.Infrastructure;

namespace WebServer.Controllers;

[Route("api/example")]
[ApiController]
public class ExampleController : ControllerBase
{
    private readonly IExampleService _exampleService;
    
    
    // Constructor
    // -----------------------------------------
    public ExampleController(IExampleService exampleService)
    {
        _exampleService = exampleService;
    }
    
    // GET Requests - Read from DB
    // ------------------------------------------------------------------------------
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var examples = await _exampleService.GetAllAsync();
        
        return Ok(examples);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById([FromRoute] int id)
    {
        var example = await _exampleService.GetByIdAsync(id);

        if (example == null)
        {
            return NotFound();
        }

        return Ok(example);
    }
    
    // POST Request - Create/Insert from DB
    // The Data will be passed in JSON format through the body 
    // --------------------------------------------------------------------------------
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateExampleRequestDto exampleDto)
    {
        var createdExample = await _exampleService.CreateAsync(exampleDto);
        
        return CreatedAtAction(nameof(GetById), new { id = createdExample.Id }, createdExample);
    }
    
    // PUT Request - Update from DB
    // ----------------------------------------------------------------------------------
    [HttpPut("{id}")]
    public async Task<IActionResult> Update([FromRoute] int id, [FromBody] UpdateExampleRequestDto updateDto)
    {
        var updatedExample = await _exampleService.UpdateAsync(id, updateDto);

        if (updatedExample == null)
        {
            return NotFound();
        }

        return Ok(updatedExample);
    }
    
    // PATCH Request - Update specific field from DB
    // ----------------------------------------------------------------------------------
    [HttpPatch("{id}")]
    public async Task<IActionResult> Patch([FromRoute] int id, [FromBody] PatchExampleRequestDto patchDto)
    {
        var updatedExample = await _exampleService.PatchAsync(id, patchDto);

        if (updatedExample == null)
        {
            return NotFound();
        }

        return Ok(updatedExample);
    }
    
    // DELETE Request - Delete from DB
    // ----------------------------------------------------------------------------------
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete([FromRoute] int id)
    {
        var isDeleted = await _exampleService.DeleteAsync(id);

        if (!isDeleted)
        {
            return NotFound();
        }

        return NoContent();
    }
}