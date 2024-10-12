using System.Threading.Tasks;
using System.Collections.Generic;
using  WebServer.Domain.Shared;

namespace WebServer.Domain.Patients;

public class PatientService
{
    private readonly IPatientRepository _patientRepository;
    private readonly IUnitOfWork _unitOfWork;

    public PatientService(IPatientRepository patientRepository, IUnitOfWork unitOfWork){
        _patientRepository = patientRepository;
        _unitOfWork = unitOfWork;
    }

    // GET
    // ----------------------------------------------------------
    public async Task<List<PatientDTO>> GetAllAsync()
    {
        var examples = await _patientRepository.GetAllAsync();
        return examples.Select(s => s.ToPatientDto()).ToList();
        
    }

    // GET by id
    // ------------------------------------------------------------
    public async Task<ExampleDto?> GetByIdAsync(int id)
    {
    }

    // POST
    // -------------------------------------------------------------
    public async Task<ExampleDto> CreateAsync(CreateExampleRequestDto exampleDto)
    {
      
    }

    // UPDATE
    // ---------------------------------------------------------------
    public async Task<ExampleDto?> UpdateAsync(int id, UpdateExampleRequestDto updateDto)
    {
     
    }

    // DELETE
    public async Task<bool> DeleteAsync(int id)
    {
     
    }
}