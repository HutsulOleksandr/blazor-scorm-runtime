using ScormRuntime.Core.Entities;
using ScormRuntime.Core.Interfaces;

namespace ScormLms.BlazorServer.Infrastructure;

public class InMemoryScormProgressRepository : IScormProgressRepository
{
    private readonly Dictionary<string, ScormProgress> _progress = new();

    private string GetKey(Guid packageId, string userId) => $"{packageId}_{userId}";

    public Task<ScormProgress?> GetByPackageAndUserAsync(Guid packageId, string userId)
    {
        var key = GetKey(packageId, userId);
        _progress.TryGetValue(key, out var progress);
        return Task.FromResult(progress);
    }

    public Task<ScormProgress> CreateOrUpdateAsync(ScormProgress progress)
    {
        var key = GetKey(progress.PackageId, progress.UserId);
        _progress[key] = progress;
        return Task.FromResult(progress);
    }

    public Task<IEnumerable<ScormProgress>> GetByUserAsync(string userId)
    {
        var userProgress = _progress.Values.Where(p => p.UserId == userId);
        return Task.FromResult(userProgress);
    }
}
