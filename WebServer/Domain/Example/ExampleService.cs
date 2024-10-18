namespace WebServer.Domain.Example;

public class ExampleService : IExampleService
{
    private readonly IExampleRepository _exampleRepository;

    // Constructor
    // ---------------------------------------------------------
    public ExampleService(IExampleRepository exampleRepository)
    {
        _exampleRepository = exampleRepository;
    }

    // GET
    // ----------------------------------------------------------
    public async Task<List<ExampleDto>> GetAllAsync()
    {
        var examples = await _exampleRepository.GetAllAsync();
        return examples.Select(s => s.ToExampleDto()).ToList();
    }

    // GET by id
    // ------------------------------------------------------------
    public async Task<ExampleDto?> GetByIdAsync(int id)
    {
        var example = await _exampleRepository.GetByIdAsync(id);
        return example?.ToExampleDto();
    }

    // POST
    // -------------------------------------------------------------
    public async Task<ExampleDto> CreateAsync(CreateExampleRequestDto exampleDto)
    {
        var exampleModel = exampleDto.ToExampleFromCreateDto();
        var createdExample = await _exampleRepository.CreateAsync(exampleModel);
        return createdExample.ToExampleDto();
    }
    
    // PUT
    // ---------------------------------------------------------------
    public async Task<ExampleDto?> UpdateAsync(int id, UpdateExampleRequestDto updateDto)
    {
        var updatedExample = await _exampleRepository.UpdateAsync(id, updateDto);
        return updatedExample?.ToExampleDto();
    }
    
    // PATCH
    // ---------------------------------------------------------------
    public async Task<ExampleDto?> PatchAsync(int id, PatchExampleRequestDto patchDto)
    {
        var updatedExample = await _exampleRepository.PatchAsync(id, patchDto);
        return updatedExample?.ToExampleDto();
    }

    // DELETE
    public async Task<bool> DeleteAsync(int id)
    {
        var deletedExample = await _exampleRepository.DeleteAsync(id);
        return deletedExample != null;
    }
}