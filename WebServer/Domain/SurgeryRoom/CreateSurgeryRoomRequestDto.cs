namespace WebServer.Domain.SurgeryRoom;

    public class CreateSurgeryRoomRequestDto{

        public int SurgeryTypeId { get; set; }

        public int Capacity { get; set; }

        public bool Equipment { get; set; } = true;

    }
