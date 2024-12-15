using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using WebServer.Domain.Patients;
using WebServer.Domain.Users;

namespace WebServer.Controllers
{
    [Route("api/v1/patient")]
    [ApiController]
    public class PatientsController : ControllerBase
    {
        private readonly IPatientService _patientService;
        private readonly IUsersService _usersService;

        public PatientsController(IPatientService patientService, IUsersService usersService)
        {
            _patientService = patientService;
            _usersService = usersService;
        }

        // GET ALL
        // ----------------------------------------------------------------------------------
        [HttpGet]
        public async Task<ActionResult<IEnumerable<GetPatientDTO>>> GetAllPatients()
        {
            var patients = await _patientService.GetAllPatientsAsync();
            return Ok(patients);
        }
        // POST
        // ----------------------------------------------------------------------------------
        [HttpPost]
        public async Task<ActionResult> AddPatient(PatientDTO patientDto)
        {

            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(ModelState);
                }
                var patientResult = await _patientService.AddPatientAsync(patientDto);
                return CreatedAtAction(nameof(GetPatientById), new { medicalRecordNumber = patientDto.FullName }, patientResult);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { error = ex.Message });
            }
            catch (Exception)
            {
                // Return a generic error response for other exceptions
                return StatusCode(500, new { error = "An unexpected error occurred." });

            }

        }
        // GET by MedicalRecordNumber
        // ------\----------------------------------------------------------------------------
        [HttpGet("{medicalRecordNumber}")]
        public async Task<ActionResult<GetPatientDTO>> GetPatientById(string medicalRecordNumber)
        {
            var patient = await _patientService.GetPatientByIdAsync(medicalRecordNumber);
            if (patient == null)
            {
                return NotFound();
            }
            return Ok(patient);
        }
        // Get by filters
        // ----------------------------------------------------------------------------------
        [HttpGet("search")]
        public async Task<IActionResult> SearchPatients([FromQuery] PatientSearchDTO dto)
        {
            try
            {
                // Call the service to search for patients
                List<GetPatientDTO> patients = await _patientService.SearchPatientsAsync(dto);

                // If no patients found, return 404
                if (patients == null || patients.Count == 0)
                {
                    return NotFound("No patients found matching the search criteria.");
                }

                // Return 200 OK with the list of patients
                return Ok(patients);
            }
            catch (ArgumentException ex)
            {
                // Return 400 Bad Request if the search criteria are invalid
                return BadRequest(ex.Message);
            }
            catch (Exception ex)
            {
                // Return 500 Internal Server Error for any unexpected issues
                return StatusCode(500, $"An error occurred: {ex.Message}");
            }
        }
        // PUT
        // ----------------------------------------------------------------------------------
        [HttpPut("{medicalRecordNumber}")]
        public async Task<ActionResult> UpdatePatient(string medicalRecordNumber, PatientDTO patientDto)
        {
            try
            {
                await _patientService.UpdatePatientAsync(medicalRecordNumber, patientDto);
                return NoContent();
            }
            catch (Exception ex)
            {
                return NotFound(new { message = ex.Message });
            }
        }

        // PATCH - Update specific field
        // ----------------------------------------------------------------------------------
        [HttpPatch("{medicalRecordNumber}")]
        public async Task<IActionResult> Patch([FromRoute] string medicalRecordNumber, [FromBody] PatchPatientDTO patchDTO)
        {
            var updatedPatient = await _patientService.PatchAsync(medicalRecordNumber, patchDTO);

            if (updatedPatient == null)
            {
                return NotFound();
            }

            return Ok(updatedPatient);
        }

        // DELETE
        // ----------------------------------------------------------------------------------
        [HttpDelete("{medicalRecordNumber}")]
        public async Task<ActionResult> DeletePatient(string medicalRecordNumber)
        {
            try
            {
                var patient = await _patientService.GetPatientByIdAsync(medicalRecordNumber);
                var deleted = await _usersService.DeleteUserByUserNameAsync(patient.Email);
                if (!deleted)
                {
                    return NotFound(new { message = "User not found or could not be deleted." });
                }
                await _patientService.DeletePatientAsync(medicalRecordNumber);
                return NoContent();

            }
            catch (Exception ex)
            {
                return NotFound(new { message = ex.Message });
            }
        }
    }
}
