using System.IO.Compression;
using System.Xml.Linq;
using ScormRuntime.Core.Interfaces;
using ScormRuntime.Core.Models;

namespace ScormLms.BlazorServer.Services;

public class PackageService : IPackageService
{
    private readonly IPackageRepository _repository;
    private readonly IWebHostEnvironment _environment;
    private readonly ILogger<PackageService> _logger;

    public PackageService(
        IPackageRepository repository,
        IWebHostEnvironment environment,
        ILogger<PackageService> logger)
    {
        _repository = repository;
        _environment = environment;
        _logger = logger;
    }

    public async Task<CoursePackage> UploadPackageAsync(Stream fileStream, string fileName)
    {
        var packageId = Guid.NewGuid().ToString();
        var coursesRoot = Path.Combine(_environment.ContentRootPath, "courses");
        var packagesPath = Path.Combine(coursesRoot, packageId);
        Directory.CreateDirectory(packagesPath);

        _logger.LogInformation("Uploading package {PackageId} to {Path}", packageId, packagesPath);

        var zipPath = Path.Combine(packagesPath, fileName);
        using (var outputStream = new FileStream(zipPath, FileMode.Create))
        {
            await fileStream.CopyToAsync(outputStream);
            await outputStream.FlushAsync();
        }

        _logger.LogInformation("ZIP file saved to {ZipPath}, size: {Size} bytes", zipPath, new FileInfo(zipPath).Length);

        try
        {
            ZipFile.ExtractToDirectory(zipPath, packagesPath, overwriteFiles: true);
            _logger.LogInformation("ZIP extracted successfully to {Path}", packagesPath);
            
            var extractedFiles = Directory.GetFiles(packagesPath, "*", SearchOption.AllDirectories);
            _logger.LogInformation("Extracted {Count} files", extractedFiles.Length);
            foreach (var file in extractedFiles.Take(10))
            {
                _logger.LogInformation("  - {File}", file);
            }
            
            var subdirs = Directory.GetDirectories(packagesPath);
            if (subdirs.Length == 1 && !File.Exists(Path.Combine(packagesPath, "imsmanifest.xml")))
            {
                var subdir = subdirs[0];
                _logger.LogInformation("Files are in subdirectory {SubDir}, moving to root", subdir);
                var subdirFiles = Directory.GetFiles(subdir, "*", SearchOption.AllDirectories);
                foreach (var file in subdirFiles)
                {
                    var relativePath = Path.GetRelativePath(subdir, file);
                    var destPath = Path.Combine(packagesPath, relativePath);
                    var destDir = Path.GetDirectoryName(destPath);
                    if (destDir != null && !Directory.Exists(destDir))
                    {
                        Directory.CreateDirectory(destDir);
                    }
                    File.Move(file, destPath, overwrite: true);
                }
                Directory.Delete(subdir, recursive: true);
                _logger.LogInformation("Files moved to root directory");
            }
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to extract ZIP file");
            throw;
        }

        var manifestPath = Path.Combine(packagesPath, "imsmanifest.xml");
        if (!File.Exists(manifestPath))
        {
            var manifestFiles = Directory.GetFiles(packagesPath, "imsmanifest.xml", SearchOption.AllDirectories);
            if (manifestFiles.Length > 0)
            {
                manifestPath = manifestFiles[0];
                _logger.LogInformation("Found manifest in subdirectory: {Path}", manifestPath);
            }
            else
            {
                _logger.LogError("Manifest not found at {ManifestPath}", manifestPath);
                _logger.LogInformation("Available files in package directory:");
                foreach (var file in Directory.GetFiles(packagesPath, "*", SearchOption.TopDirectoryOnly))
                {
                    _logger.LogInformation("  - {File}", file);
                }
                throw new InvalidOperationException($"SCORM package must contain imsmanifest.xml. Files found: {string.Join(", ", Directory.GetFiles(packagesPath, "*", SearchOption.TopDirectoryOnly).Select(Path.GetFileName))}");
            }
        }

        var manifest = XDocument.Load(manifestPath);
        var ns = XNamespace.Get("http://www.imsproject.org/xsd/imscp_rootv1p1p2");
        var nsMd = XNamespace.Get("http://www.imsglobal.org/xsd/imsmd_rootv1p2p1");
        var nsLom = XNamespace.Get("http://ltsc.ieee.org/xsd/LOM");

        var title = manifest.Descendants(nsMd + "title").FirstOrDefault()?.Value ?? 
                   manifest.Descendants(nsLom + "title").FirstOrDefault()?.Descendants(nsLom + "string").FirstOrDefault()?.Value ??
                   "Untitled Course";
        var description = manifest.Descendants(nsMd + "description").FirstOrDefault()?.Descendants(nsMd + "langstring").FirstOrDefault()?.Value ??
                         manifest.Descendants(nsLom + "description").FirstOrDefault()?.Descendants(nsLom + "string").FirstOrDefault()?.Value ??
                         "";
        
        string? entryPoint = null;
        
        var resource = manifest.Descendants(ns + "resource").FirstOrDefault();
        if (resource != null)
        {
            entryPoint = resource.Attribute("href")?.Value;
            
            if (string.IsNullOrEmpty(entryPoint))
            {
                var file = resource.Descendants(ns + "file").FirstOrDefault();
                entryPoint = file?.Attribute("href")?.Value;
            }
        }
        
        if (string.IsNullOrEmpty(entryPoint))
        {
            var organization = manifest.Descendants(ns + "organization").FirstOrDefault();
            var item = organization?.Descendants(ns + "item").FirstOrDefault();
            var itemResource = item?.Attribute("identifierref")?.Value;
            
            if (!string.IsNullOrEmpty(itemResource))
            {
                resource = manifest.Descendants(ns + "resource")
                    .FirstOrDefault(r => r.Attribute("identifier")?.Value == itemResource);
                entryPoint = resource?.Attribute("href")?.Value;
                
                if (string.IsNullOrEmpty(entryPoint))
                {
                    var file = resource?.Descendants(ns + "file").FirstOrDefault();
                    entryPoint = file?.Attribute("href")?.Value;
                }
            }
        }
        
        if (string.IsNullOrEmpty(entryPoint))
        {
            var commonFiles = new[] { "index.html", "launch.html", "start.html", "course.html", "main.html" };
            foreach (var file in commonFiles)
            {
                var filePath = Path.Combine(packagesPath, file);
                if (File.Exists(filePath))
                {
                    entryPoint = file;
                    _logger.LogInformation("Using fallback entry point: {EntryPoint}", entryPoint);
                    break;
                }
            }
        }
        
        string? actualContentFile = null;
        if (!string.IsNullOrEmpty(entryPoint) && !entryPoint.Contains("launchpage.html", StringComparison.OrdinalIgnoreCase))
        {
            actualContentFile = entryPoint;
        }
        
        var launchPagePath = Path.Combine(packagesPath, "shared", "launchpage.html");
        if (File.Exists(launchPagePath))
        {
            if (!string.IsNullOrEmpty(actualContentFile))
            {
                var contentParam = Path.GetFileName(actualContentFile);
                if (contentParam.EndsWith(".html", StringComparison.OrdinalIgnoreCase))
                {
                    contentParam = contentParam.Substring(0, contentParam.Length - 5); 
                }
                entryPoint = $"shared/launchpage.html?content={contentParam}";
                _logger.LogInformation("Found launchpage.html wrapper, using with content parameter: {Content}", contentParam);
            }
            else
            {
                entryPoint = "shared/launchpage.html";
                _logger.LogInformation("Found launchpage.html, using as entry point");
            }
        }
        else
        {
            launchPagePath = Path.Combine(packagesPath, "launchpage.html");
            if (File.Exists(launchPagePath))
            {
                if (!string.IsNullOrEmpty(actualContentFile))
                {
                    var contentParam = Path.GetFileName(actualContentFile);
                    if (contentParam.EndsWith(".html", StringComparison.OrdinalIgnoreCase))
                    {
                        contentParam = contentParam.Substring(0, contentParam.Length - 5);
                    }
                    entryPoint = $"launchpage.html?content={contentParam}";
                    _logger.LogInformation("Found launchpage.html in root, using with content parameter: {Content}", contentParam);
                }
                else
                {
                    entryPoint = "launchpage.html";
                    _logger.LogInformation("Found launchpage.html in root, using as entry point");
                }
            }
        }
        
        if (string.IsNullOrEmpty(entryPoint))
        {
            var htmlFiles = Directory.GetFiles(packagesPath, "*.html", SearchOption.AllDirectories);
            if (htmlFiles.Length > 0)
            {
                entryPoint = Path.GetRelativePath(packagesPath, htmlFiles[0]).Replace('\\', '/');
                _logger.LogInformation("Using first HTML file found as entry point: {EntryPoint}", entryPoint);
            }
        }
        
        if (string.IsNullOrEmpty(entryPoint))
        {
            _logger.LogWarning("Could not determine entry point, defaulting to index.html");
            entryPoint = "index.html";
        }
        
        _logger.LogInformation("Course entry point: {EntryPoint}", entryPoint);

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
        
        if (package == null)
        {
            var coursesRoot = Path.Combine(_environment.ContentRootPath, "courses");
            var courseDir = Path.Combine(coursesRoot, id);
            
            if (Directory.Exists(courseDir))
            {
                _logger.LogInformation("Package {PackageId} not found in memory, attempting to reload from disk", id);
                try
                {
                    await ReloadSinglePackageFromDiskAsync(id, courseDir);
                    package = await _repository.GetByIdAsync(id);
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex, "Failed to reload package {PackageId} from disk", id);
                }
            }
        }
        
        return package;
    }

    public async Task<bool> DeletePackageAsync(string id)
    {
        var package = await _repository.GetByIdAsync(id);
        if (package != null && Directory.Exists(package.PackagePath))
        {
            Directory.Delete(package.PackagePath, true);
        }
        return await _repository.DeleteAsync(id);
    }

    private async Task ReloadSinglePackageFromDiskAsync(string packageId, string courseDir)
    {
        var manifestPath = Path.Combine(courseDir, "imsmanifest.xml");
        if (!File.Exists(manifestPath))
        {
            var manifestFiles = Directory.GetFiles(courseDir, "imsmanifest.xml", SearchOption.AllDirectories);
            if (manifestFiles.Length > 0)
            {
                manifestPath = manifestFiles[0];
            }
            else
            {
                _logger.LogWarning("Manifest not found for package {PackageId}", packageId);
                return;
            }
        }

        try
        {
            var manifest = XDocument.Load(manifestPath);
            var ns = XNamespace.Get("http://www.imsproject.org/xsd/imscp_rootv1p1p2");
            var nsMd = XNamespace.Get("http://www.imsglobal.org/xsd/imsmd_rootv1p2p1");
            var nsLom = XNamespace.Get("http://ltsc.ieee.org/xsd/LOM");

            var title = manifest.Descendants(nsMd + "title").FirstOrDefault()?.Value ??
                       manifest.Descendants(nsLom + "title").FirstOrDefault()?.Descendants(nsLom + "string").FirstOrDefault()?.Value ??
                       "Untitled Course";
            var description = manifest.Descendants(nsMd + "description").FirstOrDefault()?.Descendants(nsMd + "langstring").FirstOrDefault()?.Value ??
                             manifest.Descendants(nsLom + "description").FirstOrDefault()?.Descendants(nsLom + "string").FirstOrDefault()?.Value ??
                             "";

            string? entryPoint = null;
            var resource = manifest.Descendants(ns + "resource").FirstOrDefault();
            if (resource != null)
            {
                entryPoint = resource.Attribute("href")?.Value;
                if (string.IsNullOrEmpty(entryPoint))
                {
                    var file = resource.Descendants(ns + "file").FirstOrDefault();
                    entryPoint = file?.Attribute("href")?.Value;
                }
            }

            if (string.IsNullOrEmpty(entryPoint))
            {
                var commonFiles = new[] { "index.html", "launch.html", "start.html", "course.html", "main.html" };
                foreach (var file in commonFiles)
                {
                    var filePath = Path.Combine(courseDir, file);
                    if (File.Exists(filePath))
                    {
                        entryPoint = file;
                        break;
                    }
                }
            }

            var launchPagePath = Path.Combine(courseDir, "shared", "launchpage.html");
            if (File.Exists(launchPagePath))
            {
                entryPoint = "shared/launchpage.html";
            }
            else
            {
                launchPagePath = Path.Combine(courseDir, "launchpage.html");
                if (File.Exists(launchPagePath))
                {
                    entryPoint = "launchpage.html";
                }
            }

            if (string.IsNullOrEmpty(entryPoint))
            {
                var htmlFiles = Directory.GetFiles(courseDir, "*.html", SearchOption.AllDirectories);
                if (htmlFiles.Length > 0)
                {
                    entryPoint = Path.GetRelativePath(courseDir, htmlFiles[0]).Replace('\\', '/');
                }
                else
                {
                    entryPoint = "index.html";
                }
            }

            var package = new CoursePackage
            {
                Id = packageId,
                Title = title,
                Description = description,
                PackagePath = courseDir,
                EntryPoint = entryPoint,
                Version = "1.0"
            };

            await _repository.CreateAsync(package);
            _logger.LogInformation("Reloaded package {PackageId}: {Title}", packageId, title);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to reload package {PackageId}", packageId);
            throw;
        }
    }

    public async Task ReloadPackagesFromDiskAsync()
    {
        var coursesRoot = Path.Combine(_environment.ContentRootPath, "courses");
        if (!Directory.Exists(coursesRoot))
        {
            return;
        }

        var courseDirectories = Directory.GetDirectories(coursesRoot);
        _logger.LogInformation("Reloading {Count} courses from disk", courseDirectories.Length);

        foreach (var courseDir in courseDirectories)
        {
            var packageId = Path.GetFileName(courseDir);
            if (string.IsNullOrEmpty(packageId))
                continue;

            var existingPackage = await _repository.GetByIdAsync(packageId);
            if (existingPackage != null)
            {
                _logger.LogDebug("Package {PackageId} already loaded, skipping", packageId);
                continue;
            }

            try
            {
                await ReloadSinglePackageFromDiskAsync(packageId, courseDir);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Failed to reload package {PackageId} from disk", packageId);
            }
        }
    }
}
