using WebServer.Domain.AvailabilitySlot;
using WebServer.Domain.Specialization;

namespace WebServer.Domain.Staff;

public static class StaffMapper
{
    // For GET
    // Data that you will return from GET...
    public static StaffDto ToStaffDto(this Staff staffModel)
    {
        return new StaffDto
        {
            StaffId = staffModel.StaffId,
            LicenseNumberId = staffModel.LicenseNumberId,
            FirstName = staffModel.FirstName,
            LastName = staffModel.LastName,
            FullName = staffModel.FullName,
            Email = staffModel.Email,
            PhoneNumber = staffModel.PhoneNumber,
            IsActive = staffModel.IsActive,
            Specializations = staffModel.Specializations.Select(s => s.ToSpecializationDto()).ToList(),
            AvailabilitySlots = staffModel.AvailabilitySlots.Select(a => a.ToAvailabilitySlotDto()).ToList()
        };
    }

    // For POST
    // Data that you will be able to submit from POST....
    public static Staff ToStaffFromCreateDto(this CreateStaffRequestDto staffDto)
    {
        return new Staff
        {
            LicenseNumberId = staffDto.LicenseNumberId,
            FirstName = staffDto.FirstName,
            LastName = staffDto.LastName,
            FullName = staffDto.FullName,
            Email = staffDto.Email,
            IsActive = staffDto.IsActive,
            PhoneNumber = staffDto.PhoneNumber
        };
    }
    
}