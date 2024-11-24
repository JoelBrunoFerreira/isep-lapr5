using Microsoft.AspNetCore.Mvc;
using WebServer.Domain.OperationTypes;

namespace WebServer.Controllers
{
    [ApiController]
    [Route("api/v1/operation/type")]
    public class OperationTypeController : ControllerBase
    {
        private readonly IOperationTypeService _service;

        public OperationTypeController(IOperationTypeService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<ActionResult<List<OperationTypeDTO>>> GetAllAsync()
        {
            var operationTypes = await _service.GetAllOperationTypes();
            return Ok(operationTypes);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<OperationTypeDTO>> GetByIdAsync(int id)
        {
            var operationType = await _service.GetOperationTypeById(id);
            if (operationType == null)
            {
                return NotFound();
            }
            return Ok(operationType);
        }

        [HttpPost]
        public async Task<IActionResult> CreateAsync([FromBody] OperationTypeDTO operationTypeDTO)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            try
    {
            var createdOperationType = await _service.AddOperationType(operationTypeDTO);
                return CreatedAtAction("GetById", new { id = createdOperationType.Id }, createdOperationType);
            }
            catch (InvalidOperationException ex)
            {
                return Conflict(new { message = ex.Message });
            }
        }

        [HttpPatch("deactivate/{id}")]
        public async Task<IActionResult> DeactivateAsync([FromRoute] int id, [FromBody] DeactivateOperationTypeDto deactivateDto)
        {
            var updated = await _service.PatchDeactivateAsync(id, deactivateDto);
            if (updated == null)
            {
                return NotFound();
            }
            return Ok(updated);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateAsync(int id, [FromBody] PatchOperationTypeDTO patchOperationTypeDTO)
        {
        
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var updated = await _service.UpdateOperationType(id, patchOperationTypeDTO);
            if (!updated)
            {
                return NotFound();
            }

            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteAsync(int id)
        {
            var deleted = await _service.DeleteOperationType(id);
            if (!deleted)
            {
                return NotFound();
            }

            return NoContent();
        }

                [HttpGet("search")]
        public async Task<IActionResult> SearchOperationType([FromQuery]  string? name, bool? isActive)
        {
            try
            {
                           
                // Now safely call your search operation
                var operationTypeList = await _service.SearchOperationTypes(
                    name, isActive
                );

                if (operationTypeList == null || operationTypeList.Count == 0)
                {
                    return NotFound("No operation types were found matching the search criteria.");
                }

                return Ok(operationTypeList);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(ex.Message);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"An error occurred: {ex.Message}");
            }
        }

	[HttpGet("name/{name}")]
    public async Task<ActionResult<OperationTypeDTO>> GetByName(string name)
    {
        var operationType = await _service.GetOperationTypeByName(name);
        if (operationType == null)
        {
            return NotFound($"Operation Type with name '{name}' not found.");
        }
        return Ok(operationType);
    }
  }
}
