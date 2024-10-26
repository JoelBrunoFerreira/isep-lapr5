namespace WebServer.Controllers
{
    using Microsoft.AspNetCore.Mvc;
    using System;
    using System.Collections.Generic;
    using System.Threading.Tasks;
    using WebServer.Domain.OperationRequests;
    using WebServer.Domain.OperationRequests.DTO;

    [Route("api/v1/operation/request")]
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

            if (operationRequests == null || !operationRequests.Any())
            {
                return NoContent(); // This will return a 204 No Content status
            }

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
    
            return CreatedAtAction(nameof(GetOperationRequestById), new { id = operationRequestDTO.Id }, operationRequestDTO);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateOperationRequest(int id, [FromBody] PatchOperationRequestDTO operationRequestDTO)
        {
            try
            {
                await _operationRequestService.UpdateOperationRequestAsync(id, operationRequestDTO);
                return NoContent();
            }
            catch (Exception)
            {
                return NotFound($"OperationRequest with ID {id} not found");
            }
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteOperationRequest(int id)
        {
            await _operationRequestService.DeleteOperationRequestAsync(id);
            return NoContent();
        }
    }
}
