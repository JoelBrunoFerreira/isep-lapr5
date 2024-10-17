namespace WebServer.Domain.AvailabilitySlot;

public interface IAvailabilitySlotRepository
{
    // GET
    Task<List<AvailabilitySlot>> GetAllAsync();
    
    // GET by id
    Task<AvailabilitySlot?> GetByIdAsync(int id);
    
    // POST
    Task<AvailabilitySlot> CreateAsync(AvailabilitySlot availabilitySlotModel);
    
    // DELETE
    Task<AvailabilitySlot?> DeleteAsync(int id);
}