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
    public async Task<List<ExampleDto>> GetAllAsync()
    {
        var examples = await _exampleRepository.GetAllAsync();
        return examples.Select(s => s.ToExampleDto()).ToList();
    }

    // GET by id
    // ------------------------------------------------------------
    public async Task<ExampleDto?> GetByIdAsync(int id)
    {
        var example = await _exampleRepository.GetByIdAsync(id);
        return example?.ToExampleDto();
    }

    // POST
    // -------------------------------------------------------------
    public async Task<AddPatientDTO> AddAsync(AddPatientDTO dto)
    {
        var patient = dto.ToPatientFromAddPatientDto();
        var createdPatient = await _patientRepository.AddAsync(patient);
        return createdPatient.ToAddPatientDto();

    }

    // UPDATE
    // ---------------------------------------------------------------
    public async Task<ExampleDto?> UpdateAsync(int id, UpdateExampleRequestDto updateDto)
    {
     var updatedExample = await _exampleRepository.UpdateAsync(id, updateDto);
        return updatedExample?.ToExampleDto();
    }

    // DELETE
    public async Task<bool> DeleteAsync(int id)
    {
      var deletedExample = await _exampleRepository.DeleteAsync(id);
        return deletedExample != null;
    }
}