using System.Text;
using System.Text.Json;

namespace WebServer.Domain.ThreeDModule
{
    // The service class implements the IThreeDService interface
    public class ThreeDService : IThreeDService
    {
        private readonly HttpClient _httpClient;

        public ThreeDService(HttpClient httpClient)
        {
            _httpClient = httpClient;
        }

        public async Task<bool> SendRoomDataToServerAsync(int roomCount, int activeRooms, string protocol, string host, string port)
        {
            try
            {
                // Define the room data
                var roomData = RoomMapGenerator.GenerateMap(roomCount, activeRooms);
                foreach (var row in (roomData as dynamic).map)
                {
                    Console.WriteLine(string.Join(", ", row));
                }
                /*var roomData = new
                {
                    map = new int[][]
                    {
                        new int[] {13, 11, 0, 11, 0, 15, 0, 11, 0, 11, 14},
                        new int[] {0, 4, 0, 0, 0, 0, 0, 0, 0, 3, 0},
                        new int[] {13, 0, 0, 0, 0, 0, 0, 0, 0, 0, 14},
                        new int[] {0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0},
                        new int[] {13, 0, 0, 9, 0, 0, 0, 0, 0, 0, 14},
                        new int[] {0, 0, 0, 10, 0, 2, 0, 10, 0, 0, 0},
                        new int[] {13, 0, 0, 0, 0, 9, 0, 0, 0, 0, 14},
                        new int[] {0, 0, 0, 3, 0, 10, 0, 4, 0, 0, 0},
                        new int[] {13, 0, 0, 0, 0, 0, 0, 0, 0, 0, 14},
                        new int[] {0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0},
                        new int[] {0, 16, 0, 12, 0, 12, 0, 12, 0, 16, 0}
                    }
                };*/

                // Serialize the data to JSON
                string jsonData = JsonSerializer.Serialize(roomData);
                var content = new StringContent(jsonData, Encoding.UTF8, "application/json");

                // Define the URL of the Node.js server
                string serverUrl = $"{protocol}://{host}:{port}/api/v1/rooms/schedule";

                // Send the POST request to the Node.js server
                HttpResponseMessage response = await _httpClient.PostAsync(serverUrl, content);

                // Ensure the response is successful
                if (!response.IsSuccessStatusCode)
                {
                    Console.WriteLine($"Failed to send data. Status Code: {response.StatusCode}");
                    return false;
                }

                return true;
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error sending POST request: {ex.Message}");
                return false;
            }
        }
    }
}
