using WebServer.Domain.OperationRequests;
using Microsoft.EntityFrameworkCore;

namespace WebServer.Infrastructure.OperationRequests;

public class OperationRequestRepository : IOperationRequestRepository
{
    private readonly ApplicationDbContext _context;

    public OperationRequestRepository(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<List<OperationRequest>> GetAllOperationRequestsAsync()
    {
        return await _context.Set<OperationRequest>().ToListAsync();
    }

    public async Task<OperationRequest> GetOperationRequestByIdAsync(int id)
    {
        return (await _context.Set<OperationRequest>().FindAsync(id))!;
    }

    public async Task AddOperationRequestAsync(OperationRequest operationRequest)
    {
        await _context.Set<OperationRequest>().AddAsync(operationRequest);
        await _context.SaveChangesAsync();
    }   

    public async Task UpdateOperationRequestAsync(int id, OperationRequest operationRequest)
    {
        _context.Set<OperationRequest>().Update(operationRequest);
        await _context.SaveChangesAsync();
    }

    public async Task DeleteOperationRequestAsync(int id)
    {
        var operationRequest = await GetOperationRequestByIdAsync(id);
        if (operationRequest != null)
        {
            _context.Set<OperationRequest>().Remove(operationRequest);
            await _context.SaveChangesAsync();
        }
    }

   public async Task<List<OperationRequest>> SearchOperationRequestAsync(string patientId, int operationTypeId, PriorityLevel priority, OperationRequestStatus status)
{
    // Start with the full dataset
    var query = _context.Set<OperationRequest>().AsQueryable();

    // Apply filters conditionally based on the provided parameters
    if (!string.IsNullOrEmpty(patientId))
    {
        query = query.Where(or => or.PatientId == patientId);
    }

    if (operationTypeId > 0) // Assuming 0 is an invalid or default ID
    {
        query = query.Where(or => or.OperationTypeId == operationTypeId);
    }

    if (priority == PriorityLevel.High || priority == PriorityLevel.Medium || priority == PriorityLevel.Low) // Adjust as necessary
    {
        query = query.Where(or => or.Priority == priority);
    }

    if (status == OperationRequestStatus.Planned || status == OperationRequestStatus.Requested) // Adjust as necessary 
    {
        query = query.Where(or => or.Status == status);
    }

    // Execute the query and return results
    return await query.ToListAsync();
}

}