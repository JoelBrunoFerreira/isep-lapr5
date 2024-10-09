namespace WebServer.Domain.Example;

public static class ExampleMapper
{
    // For GET
    // Data that you will return from GET...
    public static ExampleDto ToExampleDto(this Example exampleModel)
    {
        return new ExampleDto
        {
            Id = exampleModel.Id,
            Name = exampleModel.Name,
            Job = exampleModel.Job,
        };
    }

    // For POST
    // Data that you will be able to submit from POST....
    public static Example ToExampleFromCreateDto(this CreateExampleRequestDto exampleDto)
    {
        return new Example
        {
            Id = exampleDto.Id,
            Name = exampleDto.Name,
            Job = exampleDto.Job,
        };
    }
}