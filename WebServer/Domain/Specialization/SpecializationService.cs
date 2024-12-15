namespace WebServer.Domain.Specialization;

public class SpecializationService : ISpecializationService
{
    private readonly ISpecializationRepository _specializationRepository;
    
    // Constructor
    // ---------------------------------------------------------
    public SpecializationService(ISpecializationRepository specializationRepository)
    {
        _specializationRepository = specializationRepository;
    }
    
    // GET
    public async Task<List<SpecializationDto>> GetAllAsync()
    {
        var specializations = await _specializationRepository.GetAllAsync();
        return specializations.Select(s => s.ToSpecializationDto()).ToList();
    }

    // GET by id
    public async Task<SpecializationDto?> GetByIdAsync(int id)
    {
        var specialization = await _specializationRepository.GetByIdAsync(id);
        return specialization?.ToSpecializationDto();
    }
    
    // POST
    public async Task<SpecializationDto> CreateAsync(CreateSpecializationRequestDto specializationRequestDto, int id)
    {
        var specializationModel = specializationRequestDto.ToSpecializationFromCreateDto(id);
        var createdSpecialization = await _specializationRepository.CreateAsync(specializationModel);
        return createdSpecialization.ToSpecializationDto();
    }
    
    // PUT
    public async Task<SpecializationDto?> UpdateAsync(int staffId, UpdateSpecializationRequestDto specializationRequestDto)
    {
        var updatedSpecialization = await _specializationRepository.UpdateAsync(staffId, specializationRequestDto);
        return updatedSpecialization?.ToSpecializationDto();
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var deletedSpecialization = await _specializationRepository.DeleteAsync(id);
        return deletedSpecialization != null;
    }
}