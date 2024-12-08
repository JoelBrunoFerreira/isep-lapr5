namespace WebServer.Domain.SurgeryRoom;

public static class AvailabilitySlotMapper
{
    // For GET
    public static SurgeryRoomDto ToSurgeryRoomDto(this SurgeryRoom surgeryRoomModel)
    {
        return new SurgeryRoomDto
        {
            RoomNumberId = surgeryRoomModel.RoomNumberId,
            SurgeryTypeId = surgeryRoomModel.SurgeryTypeId,
            Capacity = surgeryRoomModel.Capacity,
            Equipment = surgeryRoomModel.Equipment,
            CurrentStatus = surgeryRoomModel.CurrentStatus,
            MaintenanceSlots = surgeryRoomModel.MaintenanceSlots
        };
    }
    
    // For POST
    public static SurgeryRoom ToSurgeryRoomFromCreateDto(this CreateSurgeryRoomRequestDto surgeryRoomDto)
    {
        return new SurgeryRoom
        {
            SurgeryTypeId = surgeryRoomDto.SurgeryTypeId,
            Capacity = surgeryRoomDto.Capacity,
            Equipment = surgeryRoomDto.Equipment,
            CurrentStatus = CurrentStatus.Available,
            MaintenanceSlots = new List<AvailabilitySlot.AvailabilitySlot>()
        };
    }
    
}