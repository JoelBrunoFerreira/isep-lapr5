using WebServer.Domain.Example;

namespace WebServer.Domain.AvailabilitySlot;

public interface IAvailabilitySlotService
{
    // GET
    Task<List<AvailabilitySlotDto>> GetAllAsync();
    
    // GET by id
    Task<AvailabilitySlotDto?> GetByIdAsync(int id);

    // GET by SurgeryRoomId
    Task<List<AvailabilitySlotDto>> GetBySurgeryRoomIdAsync(int surgeryRoomId);
    
    // POST
    Task<AvailabilitySlotDto> CreateAsyncForStaffs(CreateSlotRequestDto availabilityRequestDto, int id);

    // POST
    Task<AvailabilitySlotDto> CreateAsyncForSurgeryRooms(CreateSlotRequestDto availabilityRequestDto, int id);
    
    // DELETE
    Task<bool> DeleteAsync(int id);
}