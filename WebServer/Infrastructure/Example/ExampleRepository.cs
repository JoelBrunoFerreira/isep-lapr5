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
    
    public Task<List<Domain.Example.Example>> GetAllAsync()
    {
        throw new NotImplementedException();
    }

    public Task<Domain.Example.Example?> GetByIdAsync(int id)
    {
        throw new NotImplementedException();
    }

    public Task<Domain.Example.Example> CreateAsync(Domain.Example.Example exampleModel)
    {
        throw new NotImplementedException();
    }

    public Task<Domain.Example.Example?> UpdateAsync(int id, UpdateExampleRequestDto exampleDto)
    {
        throw new NotImplementedException();
    }

    public Task<Domain.Example.Example?> DeleteAsync(int id)
    {
        throw new NotImplementedException();
    }
}