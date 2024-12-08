namespace WebServer.Domain.SurgeryTypes;

public interface ISurgeryTypeService
{
    // GET
    Task<List<SurgeryTypeDTO>> GetAllAsync();
    
    // GET by id
    Task<SurgeryTypeDTO?> GetByIdAsync(int id);
    
    // POST
    Task<SurgeryTypeDTO> CreateAsync(SurgeryTypeDTO dto);
    
    // DELETE
    Task<bool> DeleteAsync(int id);
}