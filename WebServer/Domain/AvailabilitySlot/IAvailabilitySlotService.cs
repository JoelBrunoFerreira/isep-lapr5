using WebServer.Domain.Example;

namespace WebServer.Domain.AvailabilitySlot;

public interface IAvailabilitySlotService
{
    // GET
    Task<List<AvailabilitySlotDto>> GetAllAsync();
    
    // GET by id
    Task<AvailabilitySlotDto?> GetByIdAsync(int id);

    // GET for staffs by Date
    Task<List<AvailabilitySlotDto>> GetForStaffsByDateAsync(string date);

    // GET by SurgeryRoomId
    Task<List<AvailabilitySlotDto>> GetBySurgeryRoomAndDateIdAsync(int surgeryRoomId, string date);
    
    // POST
    Task<AvailabilitySlotDto> CreateAsyncForStaffs(CreateSlotRequestDto availabilityRequestDto, int id);

    // POST
    Task<AvailabilitySlotDto> CreateAsyncForSurgeryRooms(CreateSlotRequestDto availabilityRequestDto, int id);
    
    // DELETE
    Task<bool> DeleteAsync(int id);
}