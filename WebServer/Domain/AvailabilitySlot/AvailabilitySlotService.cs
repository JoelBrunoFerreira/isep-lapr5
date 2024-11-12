namespace WebServer.Domain.AvailabilitySlot;

public class AvailabilitySlotService : IAvailabilitySlotService
{
    private readonly IAvailabilitySlotRepository _availabilitySlotRepository;

    // Constructor
    // -------------------------------------------------
    public AvailabilitySlotService(IAvailabilitySlotRepository availabilitySlotRepository)
    {
        _availabilitySlotRepository = availabilitySlotRepository;
    }

    // GET
    // ----------------------------------------------------------
    public async Task<List<AvailabilitySlotDto>> GetAllAsync()
    {
        var slots = await _availabilitySlotRepository.GetAllAsync();
        return slots.Select(s => s.ToAvailabilitySlotDto()).ToList();
    }

    // GET by id
    // ------------------------------------------------------------
    public async Task<AvailabilitySlotDto?> GetByIdAsync(int id)
    {
        var slot = await _availabilitySlotRepository.GetByIdAsync(id);
        return slot?.ToAvailabilitySlotDto();
    }

    // GET for all staffs by date
    // ------------------------------------------------------------
    public async Task<List<AvailabilitySlotDto>> GetForStaffsByDateAsync(string date)
    {
        var slots = await _availabilitySlotRepository.GetForStaffsByDateAsync(date);
        return slots.Select(s => s.ToAvailabilitySlotDto()).ToList();
    }

    // GET by SurgeryRoomId
    // ------------------------------------------------------------
    public async Task<List<AvailabilitySlotDto>> GetBySurgeryRoomAndDateIdAsync(int surgeryRoomId, string date)
    {
        var slots = await _availabilitySlotRepository.GetBySurgeryRoomAndDateIdAsync(surgeryRoomId, date);
        return slots.Select(s => s.ToAvailabilitySlotDto()).ToList();
    }

    // POST
    // -------------------------------------------------------------
    public async Task<AvailabilitySlotDto> CreateAsyncForStaffs(CreateSlotRequestDto availabilityRequestDto, int id)
    {
        var availabilitySlotModel = availabilityRequestDto.ToAvailabilitySlotFromCreateDtoForStaffs(id);
        var createdSlot = await _availabilitySlotRepository.CreateAsync(availabilitySlotModel);
        return createdSlot.ToAvailabilitySlotDto();
    }
    
  // POST
    // -------------------------------------------------------------
    public async Task<AvailabilitySlotDto> CreateAsyncForSurgeryRooms(CreateSlotRequestDto availabilityRequestDto, int id)
    {
        var availabilitySlotModel = availabilityRequestDto.ToAvailabilitySlotFromCreateDtoForSurgeryRooms(id);
        var createdSlot = await _availabilitySlotRepository.CreateAsync(availabilitySlotModel);
        return createdSlot.ToAvailabilitySlotDto();
    }

    // DELETE
    // -------------------------------------------------------------
    public async Task<bool> DeleteAsync(int id)
    {
        var deletedSlot = await _availabilitySlotRepository.DeleteAsync(id);
        return deletedSlot != null;
    }
}