namespace WebServer.Domain.AvailabilitySlot;

public static class AvailabilitySlotMapper
{
    // For GET
    public static AvailabilitySlotDto ToAvailabilitySlotDto(this AvailabilitySlot availabilitySlotModel)
    {
        return new AvailabilitySlotDto
        {
            SlotId = availabilitySlotModel.SlotId,
            Start = availabilitySlotModel.Start,
            End = availabilitySlotModel.End,
            StaffId = availabilitySlotModel.StaffId,
            SurgeryRoomId = availabilitySlotModel.SurgeryRoomId
        };
    }
    
    // For POST
    public static AvailabilitySlot ToAvailabilitySlotFromCreateDtoForStaffs(this CreateSlotRequestDto availabilitySlotDto, int staffId)
    {
        return new AvailabilitySlot
        {
            Start = availabilitySlotDto.Start,
            End = availabilitySlotDto.End,
            StaffId = staffId
        };
    }

    public static AvailabilitySlot ToAvailabilitySlotFromCreateDtoForSurgeryRooms(this CreateSlotRequestDto availabilitySlotDto, int surgeryRoomId)
    {
        return new AvailabilitySlot
        {
            Start = availabilitySlotDto.Start,
            End = availabilitySlotDto.End,
            SurgeryRoomId = surgeryRoomId
        };
    }
    
}