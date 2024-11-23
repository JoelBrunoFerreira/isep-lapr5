namespace WebServer.Domain.Specialization;

public interface ISpecializationService
{
    // GET
    Task<List<SpecializationDto>> GetAllAsync();
    
    // GET by id
    Task<SpecializationDto?> GetByIdAsync(int id);
    
    // POST
    Task<SpecializationDto> CreateAsync(CreateSpecializationRequestDto specializationRequestDto, int id);
    
    // PUT
    Task<SpecializationDto?> UpdateAsync(int staffId, UpdateSpecializationRequestDto specializationRequestDto);
    
    // DELETE
    Task<bool> DeleteAsync(int id);
}