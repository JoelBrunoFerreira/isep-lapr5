namespace WebServer.Domain.SurgeryRoom;

public interface ISurgeryRoomRepository
{
    // GET
    Task<List<SurgeryRoom>> GetAllAsync();
    
    // GET by id
    Task<SurgeryRoom?> GetByIdAsync(int id);
    
    // POST
    Task<SurgeryRoom> CreateAsync(SurgeryRoom surgeryRoomModel);
    
    // DELETE
    Task<SurgeryRoom?> DeleteAsync(int id);
    // Check if id exists
    Task<bool> SurgeryRoomExists(int id);
}
