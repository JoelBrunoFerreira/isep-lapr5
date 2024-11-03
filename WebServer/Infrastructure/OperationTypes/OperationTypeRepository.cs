using Microsoft.EntityFrameworkCore;
using WebServer.Domain.OperationTypes;

namespace WebServer.Infrastructure.OperationTypes;

public class OperationTypeRepository : IOperationTypeRepository
{
    private readonly ApplicationDbContext _context;
    private readonly ILogger<OperationTypeRepository> _logger;

    public OperationTypeRepository(ApplicationDbContext context, ILogger<OperationTypeRepository> logger)
    {
        _context = context;
        _logger = logger;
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
            .FirstOrDefaultAsync(o => o.Id == id) ?? throw new InvalidOperationException("No operation type found by Id.");
    }

    public async Task<bool> OperationTypeExistsByNameAsync(string name)
    {
        return await _context.OperationTypes.AnyAsync(ot => ot.Name == name);
    }

    public async Task<OperationType> AddOperationType(OperationType operationType)
    {
        if (await OperationTypeExistsByNameAsync(operationType.Name))
        {
            _logger.LogError($"An OperationType with the name '{operationType.Name}' already exists.");
            throw new InvalidOperationException($"An OperationType with the name '{operationType.Name}' already exists.");
        }

        await _context.OperationTypes.AddAsync(operationType);
        await _context.SaveChangesAsync();

        _logger.LogInformation($"OperationType with name '{operationType.Name}' added successfully.");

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
        var operationType = await _context.OperationTypes
            .Include(ot => ot.RequiredStaff)
            .ThenInclude(rs => rs.StaffRequirements)
            .FirstOrDefaultAsync(ot => ot.Id == id);

        if (operationType == null)
        {
            return false;
        }

        // Remove associated RequiredStaff and StaffRequirements
        if (operationType.RequiredStaff != null)
        {
            _context.StaffRequirements.RemoveRange(operationType.RequiredStaff.StaffRequirements);
            _context.RequiredStaff.Remove(operationType.RequiredStaff);
        }

        _context.OperationTypes.Remove(operationType);
        await _context.SaveChangesAsync();
        return true;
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

    public async Task<OperationType> GetOperationTypeByName(string name)
    {
        return await _context.OperationTypes
            .Include(o => o.RequiredStaff)
            .ThenInclude(rs => rs.StaffRequirements)
            .FirstOrDefaultAsync(o => o.Name.ToLower() == name.ToLower()) ?? throw new InvalidOperationException("No operation type found by name.");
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