namespace PlanningModule.Domain;


public interface IAvailabilitySlotService{

    // GET by SurgeryRoomId
    Task<List<AvailabilitySlot>?> GetBySurgeryRoomIdAsync(int surgeryRoomId);
}
