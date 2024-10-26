using WebServer.Domain.OperationRequests;
using WebServer.Domain.OperationTypes;
using Microsoft.EntityFrameworkCore;
using System;
using WebServer.Domain.OperationRequests.DTO;
namespace WebServer.Infrastructure.OperationRequests;

public class OperationRequestRepository : IOperationRequestRepository
{
    private readonly ApplicationDbContext _context;
    private readonly ILogger<OperationRequestRepository> _logger;

    public OperationRequestRepository(ApplicationDbContext context, ILogger<OperationRequestRepository> logger)
    {
        _context = context;
        _logger = logger;
    }

    public async Task<List<OperationRequest>> GetAllOperationRequestsAsync()
    {
        _logger.LogInformation("Getting all operation requests");
        return await _context.Set<OperationRequest>().ToListAsync();
    }

    public async Task<OperationRequest> GetOperationRequestByIdAsync(int id)
    {
        _logger.LogInformation("Getting operation request by id: {id}", id);
        return await _context.Set<OperationRequest>().FindAsync(id) 
            ?? throw new KeyNotFoundException($"Operation request with id {id} not found.");
    }

    public async Task AddOperationRequestAsync(OperationRequest operationRequest)
    {
        _logger.LogInformation("Adding operation request: {operationRequest}", operationRequest);
        await _context.Set<OperationRequest>().AddAsync(operationRequest);
        await _context.SaveChangesAsync();
    }   

    public async Task UpdateOperationRequestAsync(int id, PatchOperationRequestDTO operationRequestDTO)
    {
        _logger.LogInformation($"Attempting to update OperationRequest with ID: {id}");
        var existingRequest = await _context.OperationRequests.FindAsync(id);
        if (existingRequest == null)
        {
            _logger.LogWarning($"OperationRequest with ID: {id} not found");
            return;
        }

         // Update excluding Id, DoctorId, PatientId, OperationTypeId
        existingRequest.DeadLineDate = operationRequestDTO.DeadLineDate;
        existingRequest.Priority = operationRequestDTO.Priority;
        existingRequest.Status = operationRequestDTO.Status;
        
        await _context.SaveChangesAsync();
        _logger.LogInformation($"Successfully updated OperationRequest with ID: {id}");
    }

    public async Task DeleteOperationRequestAsync(int id)
    {
        _logger.LogInformation("Deleting operation request by id: {id}", id);
        var operationRequest = await GetOperationRequestByIdAsync(id);
        if (operationRequest != null)
        {
            _context.Set<OperationRequest>().Remove(operationRequest);
            await _context.SaveChangesAsync();
        }
    }
}
