using WebServer.Domain.SurgeryRoom;

namespace WebServer.Domain.ThreeDModule;

public class ThreeDService : IThreeDService
{
    private readonly ISurgeryRoomService _surgeryRoomService;

    public ThreeDService(ISurgeryRoomService surgeryRoomService)
    {
        _surgeryRoomService = surgeryRoomService;
    }

    public async Task<string> SurgeryRoomLayout()  // Return Task<string> for async method
    {
        // Example size parameters
        int nOfRooms = await _surgeryRoomService.GetRoomCount(); // Number of rooms
        int activeRooms = await _surgeryRoomService.ActiveRoomCount(); // Active rooms

        int width = 10; // Floor width
        int length = 10; // Floor length

        // Create the 3D floor plan
        var floorPlan = CreateFloorPlan(nOfRooms, activeRooms, width, length);

        if (floorPlan != null)
        {
            // Convert floor plan to a string representation
            return ConvertFloorPlanToString(floorPlan);
        }
        else
        {
            return "Error generating 3D floor plan.";
        }
    }

    private int[,]? CreateFloorPlan(int n, int activeRooms, int width, int length)
    {
        // Validate the input parameters
        if (n <= 0 || activeRooms < 0 || activeRooms > n || width <= 0 || length <= 0 || ((n * 10) > (width * length)))
        {
            Console.WriteLine("Invalid input parameters.");
            return null;
        }

        // Initialize the matrix (floor plan)
        int[,] floorPlan = new int[length, width];

        // Tracks the number of rooms placed
        int roomCount = 0;
        int activeRoomCount = 0;

        // A list to keep track of entrance directions for each room
        Random rand = new();

        // Try to place rooms in the matrix until we've placed `n` rooms
        while (roomCount < n)
        {
            // Try to find a random position to place a room (ensure enough space for a 2x2 room)
            int i = rand.Next(1, length - 2); // Avoid edges and leave room for a 2x2 room
            int j = rand.Next(1, width - 2);  // Avoid edges and leave room for a 2x2 room

            // Ensure the room doesn't overlap any existing room (check surrounding cells for overlap)
            if (IsRoomAvailable(floorPlan, i, j))
            {
                // Randomly assign an entrance direction (1-4)
                int entranceDirection = rand.Next(1, 5);

                // Check if placing the room with the entrance direction is valid
                if (CanPlaceRoomWithEntrance(floorPlan, i, j, entranceDirection))
                {
                    // If the room is active, increment the entrance direction by 4
                    if (activeRoomCount < activeRooms)
                    {
                        entranceDirection += 4; // Active room (South -> 5, North -> 6, West -> 7, East -> 8)
                        activeRoomCount++;
                    }

                    // Place the room (as a 2x2 block) with its unique room number in all four cells of the 2x2
                    floorPlan[i, j] = entranceDirection; // Place the room number in the top-left corner of the 2x2
                    floorPlan[i + 1, j] = -1;
                    floorPlan[i, j + 1] = -1;
                    floorPlan[i + 1, j + 1] = -1;

                    // Increment the room count
                    roomCount++;
                }
            }
        }

        // Return the generated floor plan matrix
        return floorPlan;
    }

    private bool IsRoomAvailable(int[,] floorPlan, int i, int j)
    {
        // Ensure the 2x2 space is free for the room
        if (floorPlan[i, j] != 0 || floorPlan[i + 1, j] != 0 ||
            floorPlan[i, j + 1] != 0 || floorPlan[i + 1, j + 1] != 0)
        {
            return false;
        }

        return true;
    }

    private static bool CanPlaceRoomWithEntrance(int[,] floorPlan, int i, int j, int entranceDirection)
    {
        // Check for valid placement based on room entrance direction
        if (entranceDirection == 1) // South
        {
            if (i == floorPlan.GetLength(0) - 2 || floorPlan[i + 2, j] != 0)
                return false; // Ensure no South-facing entrance is at the bottom row
        }
        if (entranceDirection == 2) // North
        {
            if (i == 0 || floorPlan[i - 1, j] != 0)
                return false; // Ensure no North-facing entrance is at the top row
        }
        if (entranceDirection == 3) // West
        {
            if (j == 0 || floorPlan[i, j - 1] != 0)
                return false; // Ensure no West-facing entrance is at the leftmost column
        }
        if (entranceDirection == 4) // East
        {
            if (j == floorPlan.GetLength(1) - 2 || floorPlan[i, j + 2] != 0)
                return false; // Ensure no East-facing entrance is at the rightmost column
        }

        return true; // If no conflicts, the room can be placed
    }

    private static string ConvertFloorPlanToString(int[,] floorPlan)
    {
        var mapString = "\"map\": [\n";

        for (int i = 0; i < floorPlan.GetLength(0); i++)
        {
            mapString += "        [";
            for (int j = 0; j < floorPlan.GetLength(1); j++)
            {
                mapString += floorPlan[i, j];
                if (j < floorPlan.GetLength(1) - 1)
                    mapString += ", ";
            }
            mapString += "]";
            if (i < floorPlan.GetLength(0) - 1)
                mapString += ",\n";
        }

        mapString += "\n    ]";

        return mapString;
    }

}
