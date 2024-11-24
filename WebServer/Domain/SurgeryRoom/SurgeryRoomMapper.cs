namespace WebServer.Domain.SurgeryRoom;

public static class AvailabilitySlotMapper
{
    // For GET
    public static SurgeryRoomDto ToSurgeryRoomDto(this SurgeryRoom surgeryRoomModel)
    {
        return new SurgeryRoomDto
        {
            RoomNumberId = surgeryRoomModel.RoomNumberId,
            RoomType = surgeryRoomModel.RoomType,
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
            RoomType = surgeryRoomDto.RoomType,
            Capacity = surgeryRoomDto.Capacity,
            Equipment = surgeryRoomDto.Equipment,
            CurrentStatus = CurrentStatus.Available,
            MaintenanceSlots = new List<AvailabilitySlot.AvailabilitySlot>()
        };
    }
    
}