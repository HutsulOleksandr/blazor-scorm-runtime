using ScormRuntime.Core.Entities;
using ScormRuntime.Core.Interfaces;
using System.IO.Compression;
using System.Xml.Linq;

namespace ScormLms.BlazorServer.Services;

public class ScormPackageService : IScormPackageService
{
    private readonly IScormPackageRepository _repository;
    private readonly IWebHostEnvironment _environment;
    private readonly ILogger<ScormPackageService> _logger;

    public ScormPackageService(
        IScormPackageRepository repository,
        IWebHostEnvironment environment,
        ILogger<ScormPackageService> logger)
    {
        _repository = repository;
        _environment = environment;
        _logger = logger;
    }

    public async Task<Guid> UploadPackageAsync(Stream packageStream, string fileName)
    {
        var packageId = Guid.NewGuid();
        var storagePath = Path.Combine("scorm-packages", packageId.ToString());
        var fullPath = Path.Combine(_environment.WebRootPath, storagePath);

        Directory.CreateDirectory(fullPath);

        var zipPath = Path.Combine(fullPath, fileName);
        using (var fileStream = new FileStream(zipPath, FileMode.Create))
        {
            await packageStream.CopyToAsync(fileStream);
        }

        var entryPoint = await ExtractAndFindEntryPointAsync(zipPath, fullPath);

        var package = new ScormPackage
        {
            Id = packageId,
            Title = Path.GetFileNameWithoutExtension(fileName),
            FileName = fileName,
            StoragePath = storagePath,
            EntryPoint = entryPoint,
            UploadedAt = DateTime.UtcNow,
            FileSize = new FileInfo(zipPath).Length
        };

        await _repository.CreateAsync(package);
        return packageId;
    }

    public async Task<string?> GetPackageEntryPointAsync(Guid packageId)
    {
        var package = await _repository.GetByIdAsync(packageId);
        if (package == null) return null;

        var fullPath = Path.Combine(_environment.WebRootPath, package.StoragePath);
        return Path.Combine("/", package.StoragePath, package.EntryPoint).Replace("\\", "/");
    }

    public async Task<bool> DeletePackageAsync(Guid packageId)
    {
        var package = await _repository.GetByIdAsync(packageId);
        if (package == null) return false;

        var fullPath = Path.Combine(_environment.WebRootPath, package.StoragePath);
        if (Directory.Exists(fullPath))
            Directory.Delete(fullPath, true);

        return await _repository.DeleteAsync(packageId);
    }

    private async Task<string> ExtractAndFindEntryPointAsync(string zipPath, string extractPath)
    {
        ZipFile.ExtractToDirectory(zipPath, extractPath, overwriteFiles: true);

        var imsManifestPath = Directory.GetFiles(extractPath, "imsmanifest.xml", SearchOption.AllDirectories).FirstOrDefault();
        if (imsManifestPath == null)
            throw new InvalidOperationException("SCORM package does not contain imsmanifest.xml");

        var doc = XDocument.Load(imsManifestPath);
        var manifestDir = Path.GetDirectoryName(imsManifestPath) ?? extractPath;

        var namespaces = new Dictionary<string, XNamespace>
        {
            { "imscp", "http://www.imsproject.org/xsd/imscp_rootv1p1p2" },
            { "imscp_v1p1", "http://www.imsproject.org/xsd/imscp_rootv1p1" },
            { "adlcp", "http://www.adlnet.org/xsd/adlcp_rootv1p2" },
            { "adlcp_v1p3", "http://www.adlnet.org/xsd/adlcp_rootv1p3" }
        };

        var root = doc.Root;
        if (root == null)
        {
            throw new InvalidOperationException("SCORM manifest root element is missing");
        }

        var declaredNamespaces = root.Attributes()
            .Where(a => a.IsNamespaceDeclaration)
            .ToDictionary(a => a.Name.LocalName == "xmlns" ? "" : a.Name.LocalName, 
                         a => XNamespace.Get(a.Value));

        foreach (var ns in declaredNamespaces.Values.Concat(namespaces.Values).Distinct())
        {
            var resource = doc.Descendants(ns + "resource").FirstOrDefault();
            if (resource != null)
            {
                var href = resource.Attribute("href")?.Value;
                if (string.IsNullOrEmpty(href))
                {
                    var file = resource.Descendants(ns + "file").FirstOrDefault();
                    href = file?.Attribute("href")?.Value;
                }

                if (!string.IsNullOrEmpty(href))
                {
                    var entryPointPath = ResolvePath(manifestDir, href);
                    if (File.Exists(entryPointPath))
                    {
                        var relativePath = Path.GetRelativePath(extractPath, entryPointPath);
                        return relativePath.Replace("\\", "/");
                    }
                }
            }
        }

        var resourceWithoutNs = doc.Descendants().FirstOrDefault(e => e.Name.LocalName == "resource");
        if (resourceWithoutNs != null)
        {
            var href = resourceWithoutNs.Attribute("href")?.Value;
            if (string.IsNullOrEmpty(href))
            {
                var file = resourceWithoutNs.Descendants().FirstOrDefault(e => e.Name.LocalName == "file");
                href = file?.Attribute("href")?.Value;
            }

            if (!string.IsNullOrEmpty(href))
            {
                var entryPointPath = ResolvePath(manifestDir, href);
                if (File.Exists(entryPointPath))
                {
                    var relativePath = Path.GetRelativePath(extractPath, entryPointPath);
                    return relativePath.Replace("\\", "/");
                }
            }
        }

        var organizations = doc.Descendants().Where(e => e.Name.LocalName == "organization").ToList();
        foreach (var org in organizations)
        {
            var items = org.Descendants().Where(e => e.Name.LocalName == "item").ToList();
            foreach (var item in items)
            {
                var identifierRef = item.Attribute("identifierref")?.Value;
                if (!string.IsNullOrEmpty(identifierRef))
                {
                    var resource = doc.Descendants()
                        .FirstOrDefault(e => e.Name.LocalName == "resource" && 
                                            e.Attribute("identifier")?.Value == identifierRef);
                    
                    if (resource != null)
                    {
                        var href = resource.Attribute("href")?.Value;
                        if (string.IsNullOrEmpty(href))
                        {
                            var file = resource.Descendants().FirstOrDefault(e => e.Name.LocalName == "file");
                            href = file?.Attribute("href")?.Value;
                        }

                        if (!string.IsNullOrEmpty(href))
                        {
                            var entryPointPath = ResolvePath(manifestDir, href);
                            if (File.Exists(entryPointPath))
                            {
                                var relativePath = Path.GetRelativePath(extractPath, entryPointPath);
                                return relativePath.Replace("\\", "/");
                            }
                        }
                    }
                }
            }
        }

        throw new InvalidOperationException("SCORM manifest does not contain a valid entry point. Please ensure the package is a valid SCORM 1.2 or SCORM 2004 package.");
    }

    private string ResolvePath(string basePath, string relativePath)
    {
        if (Path.IsPathRooted(relativePath))
            return relativePath;

        var normalizedRelative = relativePath.Replace('/', Path.DirectorySeparatorChar);
        var resolvedPath = Path.Combine(basePath, normalizedRelative);
        
        if (!File.Exists(resolvedPath) && !Directory.Exists(resolvedPath))
        {
            var alternativePath = Path.Combine(basePath, relativePath);
            if (File.Exists(alternativePath) || Directory.Exists(alternativePath))
                return alternativePath;
        }

        return resolvedPath;
    }
}
