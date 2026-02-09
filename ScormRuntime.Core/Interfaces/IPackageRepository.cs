using ScormRuntime.Core.Models;

namespace ScormRuntime.Core.Interfaces;

public interface IPackageRepository
{
    Task<CoursePackage?> GetByIdAsync(string id);
    Task<IEnumerable<CoursePackage>> GetAllAsync();
    Task<CoursePackage> CreateAsync(CoursePackage package);
    Task<bool> DeleteAsync(string id);
}
