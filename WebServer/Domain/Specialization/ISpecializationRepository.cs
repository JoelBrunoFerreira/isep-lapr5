namespace WebServer.Domain.Specialization;

public interface ISpecializationRepository
{
    // GET
    Task<List<Specialization>> GetAllAsync();
    
    // GET by id
    Task<Specialization?> GetByIdAsync(int id);
    
    // POST
    Task<Specialization> CreateAsync(Specialization specializationModel);
    
    // PUT
    Task<Specialization?> UpdateAsync(int staffId, UpdateSpecializationRequestDto specializationModel);
    
    // Delete
    Task<Specialization?> DeleteAsync(int id);
}