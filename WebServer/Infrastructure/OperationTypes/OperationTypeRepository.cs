using System.Collections.Generic;
using System.Linq;
using WebServer.Domain.OperationTypes;
using Microsoft.EntityFrameworkCore;
using WebServer.Domain.OperationTypes.interfaces;
using WebServer.Infrastructure;

public class OperationTypeRepository : IOperationTypeRepository
{
    private readonly ApplicationDbContext _context;

    public OperationTypeRepository(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<List<OperationType>> GetAllOperationTypes()
    {
        return await _context.OperationTypes.Include(o => o.RequiredStaff).ToListAsync();
    }

    public async Task<OperationType> GetOperationTypeById(int id)
    {
        // Start Generation Here
        var operationType = await _context.OperationTypes
            .Include(o => o.RequiredStaff)
                .ThenInclude(rs => rs.StaffRequirements)
            .FirstOrDefaultAsync(o => o.Id == id);
        if (operationType == null)
        {
            throw new Exception("OperationType not found.");
        }
        return operationType;

    }

    public async Task<bool> AddOperationType(OperationType operationType)
    {
        await _context.OperationTypes.AddAsync(operationType);
        return await _context.SaveChangesAsync() > 0;
    }

    public async Task<bool> UpdateOperationTypeAsync(OperationType operationType)
    {
        _context.OperationTypes.Update(operationType);
        return await _context.SaveChangesAsync() > 0;
    }

    public async Task<bool> DeleteOperationType(int id)
    {
        var operationType = await _context.OperationTypes.FindAsync(id);
        if (operationType != null)
        {
            _context.OperationTypes.Remove(operationType);
            return await _context.SaveChangesAsync() > 0;
        }
        return false;
    }

    //PATCH - deactivate
    public async Task<OperationType?> PatchDeactivateAsync(int id, DeactivateOperationTypeDto operationTypeDto)
    {
        var operationType = await _context.OperationTypes.FirstOrDefaultAsync(x => x.Id == id);

        if (operationType == null)
        {
            return null;
        }

        operationType.IsActive = operationTypeDto.IsActive;

        await _context.SaveChangesAsync();
        return operationType;
    }

    public async Task<int> GetOperationTypeIdByOperationTypeNameAsync(string operationTypeName)
    {
        return await _context.OperationTypes.Where(o => o.Name == operationTypeName).Select(o => o.Id).FirstOrDefaultAsync();

    }

    public async Task<List<OperationType>> SearchOperationTypeAsync(string? name, bool? active)
    {
        var query = _context.Set<OperationType>().AsQueryable();

        if (!string.IsNullOrEmpty(name))
        {
            query = query.Where(o => o.Name.Contains(name));
        }
        if (active.HasValue)
        {
            query = query.Where(o => o.IsActive == active);
        }
        return await query.Select(o => new OperationType
        {
            Id = o.Id,
            Name = o.Name,
            IsActive = o.IsActive
        }).ToListAsync();
    }
}
