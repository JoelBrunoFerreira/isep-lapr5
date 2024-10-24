namespace WebServer.Domain.Staff;

public class StaffService : IStaffService
{
    private readonly IStaffRepository _staffRepository;

    // Constructor
    // ---------------------------------------------------------
    public StaffService(IStaffRepository staffRepository)
    {
        _staffRepository = staffRepository;
    }

    // GET
    // ----------------------------------------------------------
    public async Task<List<StaffDto>> GetAllAsync()
    {
        var staffs = await _staffRepository.GetAllAsync();
        return staffs.Select(s => s.ToStaffDto()).ToList();
    }

    // GET by id
    // ------------------------------------------------------------
    public async Task<StaffDto?> GetByIdAsync(int id)
    {
        var staff = await _staffRepository.GetByIdAsync(id);
        return staff?.ToStaffDto();
    }

    // POST
    // -------------------------------------------------------------
    public async Task<StaffDto> CreateAsync(CreateStaffRequestDto staffDto)
    {
        var staffModel = staffDto.ToStaffFromCreateDto();
        var createdStaff = await _staffRepository.CreateAsync(staffModel);
        return createdStaff.ToStaffDto();
    }
    
    // PUT
    // ---------------------------------------------------------------
    public async Task<StaffDto?> UpdateAsync(int id, UpdateStaffRequestDto updateDto)
    {
        var updatedStaff = await _staffRepository.UpdateAsync(id, updateDto);
        return updatedStaff?.ToStaffDto();
    }
    
    // PATCH
    // ---------------------------------------------------------------
    public async Task<StaffDto?> PatchAsync(int id, PatchStaffRequestDto patchDto)
    {
        var updatedStaff = await _staffRepository.PatchAsync(id, patchDto);
        return updatedStaff?.ToStaffDto();
    }

    // DELETE
    public async Task<bool> DeleteAsync(int id)
    {
        var deletedStaff = await _staffRepository.DeleteAsync(id);
        return deletedStaff != null;
    }
}