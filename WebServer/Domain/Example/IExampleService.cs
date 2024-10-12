namespace WebServer.Domain.Example;

public interface IExampleService
{
    Task<List<ExampleDto>> GetAllAsync();
    
    Task<ExampleDto?> GetByIdAsync(int id);
    
    Task<ExampleDto> CreateAsync(CreateExampleRequestDto exampleDto);
    
    Task<ExampleDto?> UpdateAsync(int id, UpdateExampleRequestDto exampleDto);
    
    Task<bool> DeleteAsync(int id);
}