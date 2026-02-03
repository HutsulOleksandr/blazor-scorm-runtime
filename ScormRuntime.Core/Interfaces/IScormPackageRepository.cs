using ScormRuntime.Core.Entities;

namespace ScormRuntime.Core.Interfaces;

public interface IScormPackageRepository
{
    Task<ScormPackage?> GetByIdAsync(Guid id);
    Task<IEnumerable<ScormPackage>> GetAllAsync();
    Task<ScormPackage> CreateAsync(ScormPackage package);
    Task<bool> DeleteAsync(Guid id);
}
