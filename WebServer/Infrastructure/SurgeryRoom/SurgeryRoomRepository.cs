using Microsoft.EntityFrameworkCore;
using WebServer.Domain.SurgeryRoom;

namespace WebServer.Infrastructure.SurgeryRoom;

public class SurgeryRoomRepository : ISurgeryRoomRepository{


    private readonly ApplicationDbContext _context;

    // Constructor
    // -------------------------------------
    public SurgeryRoomRepository(ApplicationDbContext context)
    {
        _context = context;
    }

    // Methods
    // ------------------------------------

    // GET
    public async Task<List<Domain.SurgeryRoom.SurgeryRoom>> GetAllAsync()
    {
        return await _context.SurgeryRooms.ToListAsync();
    }

    // GET by id
    
    public async Task<Domain.SurgeryRoom.SurgeryRoom?> GetByIdAsync(int id)
    {
        return await _context.SurgeryRooms.FindAsync(id);
    }

    // POST
    public async Task<Domain.SurgeryRoom.SurgeryRoom> CreateAsync(Domain.SurgeryRoom.SurgeryRoom surgeryRoomModel)
    {
        await _context.SurgeryRooms.AddAsync(surgeryRoomModel);
        await _context.SaveChangesAsync();
        return surgeryRoomModel;
    }

    // DELETE
    public async Task<Domain.SurgeryRoom.SurgeryRoom?> DeleteAsync(int id)
    {
        var surgeryRoomModel = await _context.SurgeryRooms.FirstOrDefaultAsync(x => x.RoomNumberId == id);
        
        if (surgeryRoomModel == null)
        {
            return null;
        }
        
        _context.SurgeryRooms.Remove(surgeryRoomModel);
        await _context.SaveChangesAsync();
        return surgeryRoomModel;
    }

    // Check if staff exists
    public Task<bool> SurgeryRoomExists(int id)
    {
        return _context.SurgeryRooms.AnyAsync(i => i.RoomNumberId == id);
    }
}