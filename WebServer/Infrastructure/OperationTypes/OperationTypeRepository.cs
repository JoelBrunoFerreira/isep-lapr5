using System.Collections.Generic;
using System.Linq;
using WebServer.Domain.OperationTypes;
using Microsoft.EntityFrameworkCore;
using WebServer.Domain.OperationTypes;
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
        return await _context.OperationTypes
        .Include(o => o.RequiredStaff)
        .ThenInclude(rs => rs.StaffRequirements)
        .ToListAsync();
    }

    public async Task<OperationType> GetOperationTypeById(int id)
    {
   
    return await _context.OperationTypes
        .Include(o => o.RequiredStaff)
            .ThenInclude(rs => rs.StaffRequirements)
        .FirstOrDefaultAsync(o => o.Id == id);
    }

    public async Task<bool> OperationTypeExistsByNameAsync(string name)
    {
        return await _context.OperationTypes.AnyAsync(ot => ot.Name == name);
    }

    public async Task<OperationType> AddOperationType(OperationType operationType)
    {
        if (await OperationTypeExistsByNameAsync(operationType.Name))
        {
            throw new InvalidOperationException($"An OperationType with the name '{operationType.Name}' already exists.");
        }

        await _context.OperationTypes.AddAsync(operationType);
        await _context.SaveChangesAsync();
        return operationType;
    }

    public async Task<bool> UpdateOperationTypeAsync(int id, PatchOperationTypeDTO patchOperationTypeDTO)
    {
        var operationType = await _context.OperationTypes.FindAsync(id);
        if (operationType == null)
        {   
            return false;
        }

        operationType.Name = patchOperationTypeDTO.Name;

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
