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
}