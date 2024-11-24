using System.Text.Json.Serialization;

namespace PlanningModule.Domain;

public class AvailabilitySlot
    {
        [JsonPropertyName("slotId")]
        public int? SlotId { get; set; }

        [JsonPropertyName("start")]
        public DateTime StartTime { get; set; }

        [JsonPropertyName("end")]
        public DateTime EndTime { get; set; }

        [JsonPropertyName("staffId")]
        public int? StaffId { get; set; }

        [JsonPropertyName("surgeryRoomId")]
        public int? SurgeryRoomId { get; set; }
    }