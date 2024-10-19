namespace WebServer.Controllers
{
    using Microsoft.AspNetCore.Mvc;
    using System;
    using System.Collections.Generic;
    using System.Threading.Tasks;
    using WebServer.Domain.OperationRequests;

    [Route("api/v1/operationRequest")]
    [ApiController]
    public class OperationRequestController : ControllerBase
    {
        private readonly IOperationRequestService _operationRequestService;

        public OperationRequestController(IOperationRequestService operationRequestService)
        {
            _operationRequestService = operationRequestService;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<OperationRequest>>> GetAllOperationRequests()
        {
            var operationRequests = await _operationRequestService.GetAllOperationRequestsAsync();
            return Ok(operationRequests);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<OperationRequest>> GetOperationRequestById(int id)
        {
            var operationRequest = await _operationRequestService.GetOperationRequestByIdAsync(id);
            if (operationRequest == null)
            {
                return NotFound();
            }
            return Ok(operationRequest);
        }

        [HttpPost]
        public async Task<ActionResult<OperationRequest>> AddOperationRequest([FromBody] OperationRequestDTO operationRequestDTO)
        {
            if (operationRequestDTO == null)
            {
                return BadRequest();
            }

            await _operationRequestService.AddOperationRequestAsync(operationRequestDTO);
    
            // Assuming AddOperationRequestAsync in the service adds the entity and updates the DTO with the new ID
            return CreatedAtAction(nameof(GetOperationRequestById), new { id = operationRequestDTO.Id }, operationRequestDTO);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateOperationRequest(int id, [FromBody] OperationRequestDTO operationRequestDTO)
        {
            if (operationRequestDTO == null || id != operationRequestDTO.Id)
            {
                return BadRequest();
            }

            await _operationRequestService.UpdateOperationRequestAsync(id, operationRequestDTO);
            
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteOperationRequest(int id)
        {
            await _operationRequestService.DeleteOperationRequestAsync(id);
            return NoContent();
        }
    }
}
