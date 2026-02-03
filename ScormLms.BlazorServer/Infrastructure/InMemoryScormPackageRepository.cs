using ScormRuntime.Core.Entities;
using ScormRuntime.Core.Interfaces;

namespace ScormLms.BlazorServer.Infrastructure;

public class InMemoryScormPackageRepository : IScormPackageRepository
{
    private readonly Dictionary<Guid, ScormPackage> _packages = new();

    public Task<ScormPackage?> GetByIdAsync(Guid id)
    {
        _packages.TryGetValue(id, out var package);
        return Task.FromResult(package);
    }

    public Task<IEnumerable<ScormPackage>> GetAllAsync()
    {
        return Task.FromResult<IEnumerable<ScormPackage>>(_packages.Values);
    }

    public Task<ScormPackage> CreateAsync(ScormPackage package)
    {
        _packages[package.Id] = package;
        return Task.FromResult(package);
    }

    public Task<bool> DeleteAsync(Guid id)
    {
        return Task.FromResult(_packages.Remove(id));
    }
}
