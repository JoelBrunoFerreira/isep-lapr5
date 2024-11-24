namespace WebServer.Exceptions;

public class OperationNotFoundException : Exception
{
    public OperationNotFoundException(string message) : base(message) { }
}