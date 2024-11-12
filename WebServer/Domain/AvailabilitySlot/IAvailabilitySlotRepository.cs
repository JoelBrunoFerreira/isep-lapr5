namespace WebServer.Domain.AvailabilitySlot;

public interface IAvailabilitySlotRepository
{
    // GET
    Task<List<AvailabilitySlot>> GetAllAsync();
    
    // GET by id
    Task<AvailabilitySlot?> GetByIdAsync(int id);

    // GET for staffs by Date
    Task<List<AvailabilitySlot>> GetForStaffsByDateAsync(string date);

    // GET by SurgeryRoomId
    Task<List<AvailabilitySlot>> GetBySurgeryRoomAndDateIdAsync(int surgeryRoomId, string date);
    
    // POST
    Task<AvailabilitySlot> CreateAsync(AvailabilitySlot availabilitySlotModel);

    // DELETE
    Task<AvailabilitySlot?> DeleteAsync(int id);
}