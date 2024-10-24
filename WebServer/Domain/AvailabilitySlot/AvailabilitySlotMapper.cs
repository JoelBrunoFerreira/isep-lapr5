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
        };
    }
    
    // For POST
    public static AvailabilitySlot ToAvailabilitySlotFromCreateDto(this CreateSlotRequestDto availabilitySlotDto, int staffId)
    {
        return new AvailabilitySlot
        {
            Start = availabilitySlotDto.Start,
            End = availabilitySlotDto.End,
            StaffId = staffId
        };
    }
    
}