using System;
using System.Collections.Generic;

namespace WebServer.Domain.ThreeDModule
{
    public class RoomMapGenerator
    {
        public static object GenerateMap(int numberOfRooms, int activeRooms)
        {
            if (activeRooms > numberOfRooms)
            {
                throw new ArgumentException("Active rooms cannot exceed the total number of rooms.");
            }

            // Initialize an empty 11x11 map
            int mapSize = 11;
            int[][] map = new int[mapSize][];
            for (int i = 0; i < mapSize; i++)
            {
                map[i] = new int[mapSize];
            }

            // Setup boundaries
            SetupBoundaries(map);

            // List of room top-left corner positions
            var roomPositions = new List<(int x, int y)>();
            int active = activeRooms;
            int roomIdentifier;
            // Randomly generate positions for rooms (2x2), avoiding boundaries and overlapping
            var rand = new Random();
            while (roomPositions.Count < numberOfRooms)
            {
                int x = rand.Next(1, mapSize - 2); // Avoid top and bottom boundaries
                int y = rand.Next(1, mapSize - 2); // Avoid left and right boundaries

                // Check if a 2x2 room fits without overlapping
                if (IsSpaceAvailable(map, x, y))
                {
                    roomPositions.Add((x, y));
                    if (active > 0)
                    {
                        roomIdentifier = rand.Next(5, 9);
                        active--;
                    }
                    else
                    {
                        roomIdentifier = rand.Next(1, 5); // Assign identifiers 1-4 for inactive rooms
                    }
                    PlaceRoom(map, x, y, roomIdentifier);
                }
            }

            return new
            {
                map = map
            };
        }

        // Helper method to set up boundaries
        private static void SetupBoundaries(int[][] map)
        {
            int mapSize = map.Length;

            for (int i = 0; i < mapSize; i++)
            {
                for (int j = 0; j < mapSize; j++)
                {
                    if ((j == 0) && (i % 2 == 0) && (i != mapSize - 1))
                    {
                        map[i][j] = 13;
                    }
                    if ((i == 0) && (j % 2 != 0))
                    {
                        map[i][j] = 11;
                    }
                    if ((j == mapSize - 1) && (i % 2 == 0) && (i != mapSize - 1))
                    {
                        map[i][j] = 14;
                    }
                    if ((i == mapSize - 1) && (j % 2 != 0))
                    {
                        map[i][j] = 12;
                    }
                }
            }

            // Example paths or special identifiers for inner boundaries
            map[0][5] = 15;
            map[mapSize - 1][1] = 16;
            map[mapSize - 1][9] = 16;
        }

        // Helper method to check if a 2x2 room fits at position (x, y)
        private static bool IsSpaceAvailable(int[][] map, int x, int y)
        {
            return map[x][y] == 0 &&
                   map[x + 1][y] == 0 &&
                   map[x][y + 1] == 0 &&
                   map[x + 1][y + 1] == 0;
        }

        // Helper method to place a 2x2 room with a specific identifier
        private static void PlaceRoom(int[][] map, int x, int y, int roomIdentifier)
        {
            map[x][y] = roomIdentifier;
            switch (roomIdentifier)
            {
                case 1:
                case 5:
                    map[x + 1][y] = -3;
                    map[x][y + 1] = -1;
                    map[x + 1][y + 1] = -3;
                    break;
                case 2:
                case 6:
                    map[x + 1][y] = -1;
                    map[x][y + 1] = -3;
                    map[x + 1][y + 1] = -1;
                    break;
                case 3:
                case 7:
                    map[x + 1][y] = -3;
                    map[x][y + 1] = -1;
                    map[x + 1][y + 1] = -1;
                    break;
                case 4:
                case 8:
                    map[x + 1][y] = -1;
                    map[x][y + 1] = -3;
                    map[x + 1][y + 1] = -3;
                    break;
                default:
                    throw new ArgumentException("Invalid roomIdentifier", nameof(roomIdentifier));
            }

            /*
                map[x + 1][y] = -1;
                map[x][y + 1] = -1;
                map[x + 1][y + 1] = -1;*/
        }
    }
}
