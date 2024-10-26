using System.Collections.Generic;
using System.Linq;
using WebServer.Domain.OperationTypes;
using Microsoft.EntityFrameworkCore;
using WebServer.Infrastructure;

public class OperationTypeRepository : IOperationTypeRepository
{
    private readonly ApplicationDbContext _context;

    public OperationTypeRepository(ApplicationDbContext context)
    {
        _context = context;
    }

    public IEnumerable<OperationType> GetAllOperationTypes()
    {
        return _context.OperationTypes.Include(o => o.RequiredStaff).ToList();
    }

    public OperationType GetOperationTypeById(int id)
    {
    // Start Generation Here
    var operationType = _context.OperationTypes
        .Include(o => o.RequiredStaff)
            .ThenInclude(rs => rs.StaffRequirements)
        .FirstOrDefault(o => o.Id == id);
    if (operationType == null)
    {
        throw new Exception("OperationType not found.");
    }
    return operationType;

    }

    public bool AddOperationType(OperationType operationType)
    {
        _context.OperationTypes.Add(operationType);
        return _context.SaveChanges() > 0;
    }

    public bool UpdateOperationTypeAsync(OperationType operationType)
    {
        _context.OperationTypes.Update(operationType);
        return _context.SaveChanges() > 0;
    }

    public bool DeleteOperationType(int id)
    {
        var operationType = _context.OperationTypes.Find(id);
        if (operationType != null)
        {
            _context.OperationTypes.Remove(operationType);
            return _context.SaveChanges() > 0;
        }
        return false;
    }

    //PATCH - deactivate
    public async Task<OperationType?> PatchDeactivateAsync(int id, DeactivateOperationTypeDto operationTypeDto){
        var operationType = await _context.OperationTypes.FirstOrDefaultAsync(x => x.Id == id);
        
        if (operationType == null){
            return null;
        }

        operationType.IsActive = operationTypeDto.IsActive;

        await _context.SaveChangesAsync();
        return operationType;
    }
}
