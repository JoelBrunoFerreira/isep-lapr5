namespace WebServer.Controllers
{
    using Microsoft.AspNetCore.Mvc;
    using System;
    using System.Collections.Generic;
    using System.Threading.Tasks;
    using WebServer.Domain.OperationRequests;
    using WebServer.Domain.OperationRequests.DTO;
    using WebServer.Domain.OperationTypes;
    using WebServer.Domain.Patients;

    [Route("api/v1/operation/request")]
    [ApiController]
    public class OperationRequestController : ControllerBase
    {
        private readonly IOperationRequestService _operationRequestService;

        private readonly IPatientService _patientService;
        private  readonly IOperationTypeService _operationTypeService;

        public OperationRequestController(IOperationRequestService operationRequestService, IPatientService patientService, IOperationTypeService operationTypeService)
        {
            _operationRequestService = operationRequestService;
            _patientService = patientService;
            _operationTypeService = operationTypeService;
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

        [HttpGet("search")]
        public async Task<IActionResult> SearchOperationRequest([FromQuery] OperationRequestSearchDTO dto)
        {
            try
            {
                string? patientId = null;
                int? operationTypeId = null;

                if (!string.IsNullOrWhiteSpace(dto.PatientFullName)){
                    patientId = await _patientService.GetPatientIdByFullName(dto.PatientFullName);
                } 
                if (!string.IsNullOrWhiteSpace(dto.OperationTypeName)){
                    operationTypeId = await _operationTypeService.GetOperationTypeIdByOperationTypeNameAsync(dto.OperationTypeName);
                }
                
                // Now safely call your search operation
                var operationRequestList = await _operationRequestService.SearchOperationRequests(
                    patientId,
                    operationTypeId,
                    dto.Priority,
                    dto.Status
                );

                if (operationRequestList == null || operationRequestList.Count == 0)
                {
                    return NotFound("No operation requests found matching the search criteria.");
                }

                return Ok(operationRequestList);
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

        private async Task<string?> GetPatientIDByName(string fullName)
        {
            if (fullName == null)
            {
                return null;
            }
            var patientId = await _patientService.GetPatientIdByFullName(fullName);
            if (patientId == null)
            {
                throw new Exception($"Patient with name {fullName} not found");
            }
            return patientId;
        }
    }
}
