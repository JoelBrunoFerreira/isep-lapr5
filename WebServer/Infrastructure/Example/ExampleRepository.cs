using Microsoft.EntityFrameworkCore;
using WebServer.Domain.Example;

namespace WebServer.Infrastructure.Example;

public class ExampleRepository : IExampleRepository
{
    private readonly ApplicationDbContext _context;
    
    // Constructor
    // -------------------------------------
    public ExampleRepository(ApplicationDbContext context)
    {
        _context = context;
    }
    
    // Methods
    // ----------------------------------------
    public async Task<List<Domain.Example.Example>> GetAllAsync()
    {
        return await _context.Examples.ToListAsync();
    }

    public async Task<Domain.Example.Example?> GetByIdAsync(int id)
    {
        return await _context.Examples.FindAsync(id);
    }

    public async Task<Domain.Example.Example> CreateAsync(Domain.Example.Example exampleModel)
    {
        await _context.Examples.AddAsync(exampleModel);
        await _context.SaveChangesAsync();
        return exampleModel;
    }

    public async Task<Domain.Example.Example?> UpdateAsync(int id, UpdateExampleRequestDto exampleDto)
    {
        var existingExample = await _context.Examples.FirstOrDefaultAsync(x => x.Id == id);
        
        if (existingExample == null)
        {
            return null;
        }
        
        existingExample.Name = exampleDto.Name;
        existingExample.Job = exampleDto.Job;
        
        await _context.SaveChangesAsync();
        return existingExample;
    }

    public async Task<Domain.Example.Example?> DeleteAsync(int id)
    {
        var exampleModel = await _context.Examples.FirstOrDefaultAsync(x => x.Id == id);
        
        if (exampleModel == null)
        {
            return null;
        }
        
        _context.Examples.Remove(exampleModel);
        await _context.SaveChangesAsync();
        return exampleModel;
    }
}