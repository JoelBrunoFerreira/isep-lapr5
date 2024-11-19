namespace WebServer.Domain.ThreeDModule
{
    // This is the interface that defines the contract for the ThreeDService
    public interface IThreeDService
    {
        // Defines an asynchronous method to send room data to the server
        Task<bool> SendRoomDataToServerAsync(int roomCount, int activeRooms, string protocol, string host, string port);
    }
}
