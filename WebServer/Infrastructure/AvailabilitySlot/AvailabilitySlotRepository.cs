using Microsoft.EntityFrameworkCore;
using WebServer.Domain.AvailabilitySlot;

namespace WebServer.Infrastructure.AvailabilitySlot;

public class AvailabilitySlotRepository : IAvailabilitySlotRepository
{
    private readonly ApplicationDbContext _context;

    // Constructor
    // -------------------------------------
    public AvailabilitySlotRepository(ApplicationDbContext context)
    {
        _context = context;
    }

    // Methods
    // ------------------------------------

    // GET
    public async Task<List<Domain.AvailabilitySlot.AvailabilitySlot>> GetAllAsync()
    {
        return await _context.AvailabilitySlots.ToListAsync();
    }

    // GET by id

    public async Task<Domain.AvailabilitySlot.AvailabilitySlot?> GetByIdAsync(int id)
    {
        return await _context.AvailabilitySlots.FindAsync(id);
    }

    // GET for staffs by Date
    public async Task<List<Domain.AvailabilitySlot.AvailabilitySlot>> GetForStaffsByDateAsync(string date){
        if (!DateTime.TryParse(date, out DateTime parsedDate))
        {
            throw new ArgumentException("Invalid date format. Please provide a valid date.");
        }  

        return await _context.AvailabilitySlots.Where(x => x.StaffId != null && x.Start.Date == parsedDate.Date).ToListAsync();

    }

    // GET by SurgeryRoomId
    public async Task<List<Domain.AvailabilitySlot.AvailabilitySlot>> GetBySurgeryRoomAndDateIdAsync(int surgeryRoomId, string date)
    {
        if (!DateTime.TryParse(date, out DateTime parsedDate))
        {
            throw new ArgumentException("Invalid date format. Please provide a valid date.");
        }       

        return await _context.AvailabilitySlots.Where(x => x.SurgeryRoomId == surgeryRoomId 
                                                        && x.Start.Date == parsedDate.Date).ToListAsync();
    }

    // POST
    public async Task<Domain.AvailabilitySlot.AvailabilitySlot> CreateAsync(Domain.AvailabilitySlot.AvailabilitySlot availabilitySlotModel)
    {
        await _context.AvailabilitySlots.AddAsync(availabilitySlotModel);
        await _context.SaveChangesAsync();
        return availabilitySlotModel;
    }

    // DELETE
    public async Task<Domain.AvailabilitySlot.AvailabilitySlot?> DeleteAsync(int id)
    {
        var availabilitySlotModel = await _context.AvailabilitySlots.FirstOrDefaultAsync(x => x.SlotId == id);

        if (availabilitySlotModel == null)
        {
            return null;
        }

        _context.AvailabilitySlots.Remove(availabilitySlotModel);
        await _context.SaveChangesAsync();
        return availabilitySlotModel;
    }
}