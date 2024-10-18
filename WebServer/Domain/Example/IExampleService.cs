namespace WebServer.Domain.Example;

public interface IExampleService
{
    // GET
    Task<List<ExampleDto>> GetAllAsync();
    
    // GET by id
    Task<ExampleDto?> GetByIdAsync(int id);
    
    // POST
    Task<ExampleDto> CreateAsync(CreateExampleRequestDto exampleDto);
    
    // PUT
    Task<ExampleDto?> UpdateAsync(int id, UpdateExampleRequestDto exampleDto);
    
    // PATCH
    Task<ExampleDto?> PatchAsync(int id, PatchExampleRequestDto exampleDto);
    // DELETE
    Task<bool> DeleteAsync(int id);
}