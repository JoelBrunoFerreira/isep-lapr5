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
    
    // GET
    public async Task<List<Domain.Example.Example>> GetAllAsync()
    {
        return await _context.Examples.ToListAsync();
    }

    // GET by id
    public async Task<Domain.Example.Example?> GetByIdAsync(int id)
    {
        return await _context.Examples.FindAsync(id);
    }

    // POST
    public async Task<Domain.Example.Example> CreateAsync(Domain.Example.Example exampleModel)
    {
        await _context.Examples.AddAsync(exampleModel);
        await _context.SaveChangesAsync();
        return exampleModel;
    }

    // PUT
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
    
    // PATCH
    public async Task<Domain.Example.Example?> PatchAsync(int id, PatchExampleRequestDto patchDto)
    {
        var existingExample = await _context.Examples.FirstOrDefaultAsync(x => x.Id == id);
    
        if (existingExample == null)
        {
            return null;
        }

        // Will Update only the fields that were sent in the DTO (not null)
        if (!string.IsNullOrEmpty(patchDto.Name))
        {
            existingExample.Name = patchDto.Name;
        }
    
        if (!string.IsNullOrEmpty(patchDto.Job))
        {
            existingExample.Job = patchDto.Job;
        }

        await _context.SaveChangesAsync();
        return existingExample;
    }

    // DELETE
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