using System.Threading.Tasks;

namespace WebServer.Domain.Shared
{
    public interface IUnitOfWork
    {
        Task<int> CommitAsync();
    }
}