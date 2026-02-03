namespace ScormRuntime.Core.Interfaces;

public interface IScormPackageService
{
    Task<Guid> UploadPackageAsync(Stream packageStream, string fileName);
    Task<string?> GetPackageEntryPointAsync(Guid packageId);
    Task<bool> DeletePackageAsync(Guid packageId);
}
