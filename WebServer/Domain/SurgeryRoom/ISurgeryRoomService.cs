namespace WebServer.Domain.SurgeryRoom;

public interface ISurgeryRoomService
{
    // GET
    Task<List<SurgeryRoomDto>> GetAllAsync();
    
    // GET by id
    Task<SurgeryRoomDto?> GetByIdAsync(int id);
    
    // POST
    Task<SurgeryRoomDto> CreateAsync(CreateSurgeryRoomRequestDto roomRequestDto);
    
    // DELETE
    Task<bool> DeleteAsync(int id);

    //Get room count
    Task<int> GetRoomCount();
    Task<int> ActiveRoomCount();
}