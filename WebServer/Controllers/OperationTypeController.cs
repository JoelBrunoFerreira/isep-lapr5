using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;
using System;
using System.Threading.Tasks;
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
        public async Task<ActionResult<IEnumerable<OperationTypeDTO>>> GetAllAsync()
        {
            var operationTypes = _service.GetAllOperationTypes();
            return Ok(operationTypes);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<OperationTypeDTO>> GetByIdAsync(int id)
        {
            var operationType = _service.GetOperationTypeById(id);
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

            var createdOperationType = _service.AddOperationType(operationTypeDTO);
            return CreatedAtAction("GetById", new { id = createdOperationType.Id }, createdOperationType);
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
        public async Task<IActionResult> UpdateAsync(int id, [FromBody] OperationTypeDTO operationTypeDTO)
        {
            if (id != operationTypeDTO.Id)
            {
                return BadRequest("ID mismatch");
            }

            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var updated = _service.UpdateOperationType(operationTypeDTO);
            if (!updated)
            {
                return NotFound();
            }

            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteAsync(int id)
        {
            var deleted = _service.DeleteOperationType(id);
            if (!deleted)
            {
                return NotFound();
            }

            return NoContent();
        }
    }
}
