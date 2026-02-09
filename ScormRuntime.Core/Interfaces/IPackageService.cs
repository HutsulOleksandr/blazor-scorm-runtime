using ScormRuntime.Core.Models;

namespace ScormRuntime.Core.Interfaces;

public interface IPackageService
{
    Task<CoursePackage> UploadPackageAsync(Stream fileStream, string fileName);
    Task<IEnumerable<CoursePackage>> GetAllPackagesAsync();
    Task<CoursePackage?> GetPackageAsync(string id);
    Task<bool> DeletePackageAsync(string id);
}
