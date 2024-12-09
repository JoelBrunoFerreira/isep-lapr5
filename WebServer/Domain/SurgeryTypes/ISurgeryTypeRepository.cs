namespace WebServer.Domain.SurgeryTypes;

public interface ISurgeryTypeRepository
{
    // GET
    Task<List<SurgeryType>> GetAllAsync();

    // GET by id
    Task<SurgeryType?> GetByIdAsync(int id);
    // GET by internalCode (string)
    //Task<SurgeryType?> GetByIdAsync(string internalCode);

    // POST
    Task<SurgeryType> CreateAsync(SurgeryType surgeryType);
    // PATCH, update specific fields
    Task<SurgeryType?> PatchAsync(int id, SurgeryType surgeryType);

    // DELETE
    Task<SurgeryType?> DeleteAsync(int id);
    // Check if id exists
    Task<bool> SurgeryTypeICExists(string internalCode);
}
