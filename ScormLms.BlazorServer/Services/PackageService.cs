using System.IO.Compression;
using ScormRuntime.Core.Interfaces;
using ScormRuntime.Core.Models;

namespace ScormLms.BlazorServer.Services;

public partial class PackageService : IPackageService
{
    private readonly IPackageRepository _repository;
    private readonly IWebHostEnvironment _environment;

    public PackageService(IPackageRepository repository, IWebHostEnvironment environment)
    {
        _repository = repository;
        _environment = environment;
    }

    public async Task<CoursePackage> UploadPackageAsync(Stream fileStream, string fileName)
    {
        var packageId = Guid.NewGuid().ToString();
        var coursesRoot = Path.Combine(_environment.ContentRootPath, "courses");
        var packagesPath = Path.Combine(coursesRoot, packageId);
        Directory.CreateDirectory(packagesPath);

        var zipPath = Path.Combine(packagesPath, fileName);
        using (var outputStream = new FileStream(zipPath, FileMode.Create))
        {
            await fileStream.CopyToAsync(outputStream);
            await outputStream.FlushAsync();
        }

        ZipFile.ExtractToDirectory(zipPath, packagesPath, overwriteFiles: true);
        
        var extractedFiles = Directory.GetFiles(packagesPath, "*", SearchOption.AllDirectories);
        
        var subdirs = Directory.GetDirectories(packagesPath);
        if (subdirs.Length == 1 && !File.Exists(Path.Combine(packagesPath, "imsmanifest.xml")))
            await MoveSubdirectoryToRootAsync(subdirs[0], packagesPath);

        var manifestPath = await FindManifestPathAsync(packagesPath);
        if (string.IsNullOrEmpty(manifestPath))
            throw new InvalidOperationException($"SCORM package must contain imsmanifest.xml. Files found: {string.Join(", ", Directory.GetFiles(packagesPath, "*", SearchOption.TopDirectoryOnly).Select(Path.GetFileName))}");

        var (title, description) = ParseManifestMetadata(manifestPath);
        var entryPoint = await DetermineEntryPointAsync(manifestPath, packagesPath);

        var package = new CoursePackage
        {
            Id = packageId,
            Title = title,
            Description = description,
            PackagePath = packagesPath, 
            EntryPoint = entryPoint,
            Version = "1.0"
        };

        return await _repository.CreateAsync(package);
    }

    public async Task<IEnumerable<CoursePackage>> GetAllPackagesAsync()
    {
        await ReloadPackagesFromDiskAsync();
        return await _repository.GetAllAsync();
    }

    public async Task<CoursePackage?> GetPackageAsync(string id)
    {
        var package = await _repository.GetByIdAsync(id);
        
        if (package is null)
        {
            var coursesRoot = Path.Combine(_environment.ContentRootPath, "courses");
            var courseDir = Path.Combine(coursesRoot, id);
            
            if (Directory.Exists(courseDir))
            {
                await ReloadSinglePackageFromDiskAsync(id, courseDir);
                package = await _repository.GetByIdAsync(id);
            }
        }
        
        return package;
    }

    public async Task<bool> DeletePackageAsync(string id)
    {
        var package = await _repository.GetByIdAsync(id);
        if (package is not null && Directory.Exists(package.PackagePath))
            Directory.Delete(package.PackagePath, true);
        return await _repository.DeleteAsync(id);
    }

    public async Task ReloadPackagesFromDiskAsync()
    {
        var coursesRoot = Path.Combine(_environment.ContentRootPath, "courses");
        if (!Directory.Exists(coursesRoot)) return;

        var courseDirectories = Directory.GetDirectories(coursesRoot);

        foreach (var courseDir in courseDirectories)
        {
            var packageId = Path.GetFileName(courseDir);
            if (string.IsNullOrEmpty(packageId)) continue;

            var existingPackage = await _repository.GetByIdAsync(packageId);
            if (existingPackage is not null) continue;

            await ReloadSinglePackageFromDiskAsync(packageId, courseDir);
        }
    }
}
