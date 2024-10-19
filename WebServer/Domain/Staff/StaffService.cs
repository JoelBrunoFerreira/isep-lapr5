namespace WebServer.Domain.Staff;

public class StaffService : IStaffService
{
    private readonly IStaffRepository _StaffRepository;

    // Constructor
    // ---------------------------------------------------------
    public StaffService(IStaffRepository StaffRepository)
    {
        _StaffRepository = StaffRepository;
    }

    // GET
    // ----------------------------------------------------------
    public async Task<List<StaffDto>> GetAllAsync()
    {
        var Staffs = await _StaffRepository.GetAllAsync();
        return Staffs.Select(s => s.ToStaffDto()).ToList();
    }

    // GET by id
    // ------------------------------------------------------------
    public async Task<StaffDto?> GetByIdAsync(int id)
    {
        var Staff = await _StaffRepository.GetByIdAsync(id);
        return Staff?.ToStaffDto();
    }

    // POST
    // -------------------------------------------------------------
    public async Task<StaffDto> CreateAsync(CreateStaffRequestDto StaffDto)
    {
        var StaffModel = StaffDto.ToStaffFromCreateDto();
        var createdStaff = await _StaffRepository.CreateAsync(StaffModel);
        return createdStaff.ToStaffDto();
    }
    
    // PUT
    // ---------------------------------------------------------------
    public async Task<StaffDto?> UpdateAsync(int id, UpdateStaffRequestDto updateDto)
    {
        var updatedStaff = await _StaffRepository.UpdateAsync(id, updateDto);
        return updatedStaff?.ToStaffDto();
    }
    
    // PATCH
    // ---------------------------------------------------------------
    public async Task<StaffDto?> PatchAsync(int id, PatchStaffRequestDto patchDto)
    {
        var updatedStaff = await _StaffRepository.PatchAsync(id, patchDto);
        return updatedStaff?.ToStaffDto();
    }

    // DELETE
    public async Task<bool> DeleteAsync(int id)
    {
        var deletedStaff = await _StaffRepository.DeleteAsync(id);
        return deletedStaff != null;
    }
}