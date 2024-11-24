namespace WebServer.Domain.SurgeryRoom;

public class SurgeryRoomService : ISurgeryRoomService
{
    private readonly ISurgeryRoomRepository _surgeryRoomRepository;
    
    // Constructor
    // -------------------------------------------------
    public SurgeryRoomService(ISurgeryRoomRepository surgeryRoomRepository)
    {
        _surgeryRoomRepository = surgeryRoomRepository;
    }
    
    // GET
    // ----------------------------------------------------------
    public async Task<List<SurgeryRoomDto>> GetAllAsync()
    {
        var rooms = await _surgeryRoomRepository.GetAllAsync();
        return rooms.Select(s => s.ToSurgeryRoomDto()).ToList();
    }

    // GET by id
    // ------------------------------------------------------------
    public async Task<SurgeryRoomDto?> GetByIdAsync(int id)
    {
        var room = await _surgeryRoomRepository.GetByIdAsync(id);
        return room?.ToSurgeryRoomDto();
    }
    
    // POST
    // -------------------------------------------------------------
    public async Task<SurgeryRoomDto> CreateAsync(CreateSurgeryRoomRequestDto surgeryRoomDto)
    {
        var surgeryRoomModel = surgeryRoomDto.ToSurgeryRoomFromCreateDto();
        var createdRoom = await _surgeryRoomRepository.CreateAsync(surgeryRoomModel);
        return createdRoom.ToSurgeryRoomDto();
    }

    // DELETE
    // -------------------------------------------------------------
    public async Task<bool> DeleteAsync(int id)
    {
        var deletedRoom = await _surgeryRoomRepository.DeleteAsync(id);
        return deletedRoom != null;
    }

    public async Task<int> GetRoomCount()
    {
        var surgeryRooms = await _surgeryRoomRepository.GetAllAsync();
        return surgeryRooms.Count();
    }

    public async Task<int> ActiveRoomCount()
    {
        var surgeryRooms = await _surgeryRoomRepository.GetAllAsync();
        var count = 0;
        foreach (SurgeryRoom sr in surgeryRooms)
        {
            if(sr.CurrentStatus.Equals("Occupied")){
                count++;
            }
        }
        return count;
    }
}