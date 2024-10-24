using WebServer.Domain.Example;

namespace WebServer.Domain.AvailabilitySlot;

public interface IAvailabilitySlotService
{
    // GET
    Task<List<AvailabilitySlotDto>> GetAllAsync();
    
    // GET by id
    Task<AvailabilitySlotDto?> GetByIdAsync(int id);
    
    // POST
    Task<AvailabilitySlotDto> CreateAsync(CreateSlotRequestDto availabilityRequestDto, int id);
    
    // DELETE
    Task<bool> DeleteAsync(int id);
}