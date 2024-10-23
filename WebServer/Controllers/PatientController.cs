using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using WebServer.Domain.Patients;

namespace WebServer.Controllers
{
    [Route("api/patient")]
    [ApiController]
    public class PatientsController : ControllerBase
    {
        private readonly IPatientService _patientService;

        public PatientsController(IPatientService patientService)
        {
            _patientService = patientService;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<GetPatientDTO>>> GetAllPatients()
        {
            var patients = await _patientService.GetAllPatientsAsync();
            return Ok(patients);
        }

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

        [HttpPost]
        public async Task<ActionResult> AddPatient(PatientDTO patientDto)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            await _patientService.AddPatientAsync(patientDto);
            return CreatedAtAction(nameof(GetPatientById), new { medicalRecordNumber = patientDto.FullName }, patientDto);
        }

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

        [HttpDelete("{medicalRecordNumber}")]
        public async Task<ActionResult> DeletePatient(string medicalRecordNumber)
        {
            try
            {
                await _patientService.DeletePatientAsync(medicalRecordNumber);
                return NoContent();
            }
            catch (Exception ex)
            {
                return NotFound(new { message = ex.Message });
            }
        }

        // PATCH Request - Update specific field from DB
        // ----------------------------------------------------------------------------------
        [HttpPatch("{id}")]
        public async Task<IActionResult> Patch([FromRoute] string id, [FromBody] PatchPatientDTO patchDTO)
        {
            var updatedPatient = await _patientService.PatchAsync(id, patchDTO);

            if (updatedPatient == null)
            {
                return NotFound();
            }

            return Ok(updatedPatient);
        }
    }
}
