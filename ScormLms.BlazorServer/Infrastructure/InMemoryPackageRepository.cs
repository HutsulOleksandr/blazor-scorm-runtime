using ScormRuntime.Core.Interfaces;
using ScormRuntime.Core.Models;

namespace ScormLms.BlazorServer.Infrastructure;

public class InMemoryPackageRepository : IPackageRepository
{
    private readonly Dictionary<string, CoursePackage> _packages = new();
    private readonly object _lock = new();

    public Task<CoursePackage?> GetByIdAsync(string id)
    {
        lock (_lock)
        {
            _packages.TryGetValue(id, out var package);
            return Task.FromResult(package);
        }
    }

    public Task<IEnumerable<CoursePackage>> GetAllAsync()
    {
        lock (_lock)
        {
            return Task.FromResult(_packages.Values.AsEnumerable());
        }
    }

    public Task<CoursePackage> CreateAsync(CoursePackage package)
    {
        lock (_lock)
        {
            _packages[package.Id] = package;
            return Task.FromResult(package);
        }
    }

    public Task<bool> DeleteAsync(string id)
    {
        lock (_lock)
        {
            return Task.FromResult(_packages.Remove(id));
        }
    }
}
