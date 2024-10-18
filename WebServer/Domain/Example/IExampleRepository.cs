namespace WebServer.Domain.Example;

public interface IExampleRepository
{
    // GET
    Task<List<Example>> GetAllAsync();
    
    // GET by id
    Task<Example?> GetByIdAsync(int id);
    
    // POST
    Task<Example> CreateAsync(Example exampleModel);
    
    // PUT
    Task<Example?> UpdateAsync(int id, UpdateExampleRequestDto exampleDto);
    
    // PATCH
    Task<Example?> PatchAsync(int id, PatchExampleRequestDto exampleDto);
    
    // Delete
    Task<Example?> DeleteAsync(int id);
}