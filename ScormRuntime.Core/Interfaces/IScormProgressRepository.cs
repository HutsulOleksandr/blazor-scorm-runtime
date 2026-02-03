using ScormRuntime.Core.Entities;

namespace ScormRuntime.Core.Interfaces;

public interface IScormProgressRepository
{
    Task<ScormProgress?> GetByPackageAndUserAsync(Guid packageId, string userId);
    Task<ScormProgress> CreateOrUpdateAsync(ScormProgress progress);
    Task<IEnumerable<ScormProgress>> GetByUserAsync(string userId);
}
