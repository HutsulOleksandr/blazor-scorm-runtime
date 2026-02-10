using System.Xml.Linq;
using ScormRuntime.Core.Models;

namespace ScormLms.BlazorServer.Services;

public partial class PackageService
{
    private async Task ReloadSinglePackageFromDiskAsync(string packageId, string courseDir)
    {
        var manifestPath = await FindManifestPathAsync(courseDir);
        if (string.IsNullOrEmpty(manifestPath)) return;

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

        var entryPoint = ExtractEntryPointFromManifest(manifest, ns, courseDir);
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
            entryPoint = "shared/launchpage.html";
        else
        {
            launchPagePath = Path.Combine(courseDir, "launchpage.html");
            if (File.Exists(launchPagePath)) entryPoint = "launchpage.html";
        }

        if (string.IsNullOrEmpty(entryPoint))
        {
            var htmlFiles = Directory.GetFiles(courseDir, "*.html", SearchOption.AllDirectories);
            entryPoint = htmlFiles.Length > 0
                ? Path.GetRelativePath(courseDir, htmlFiles[0]).Replace('\\', '/')
                : "index.html";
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
    }

    private Task MoveSubdirectoryToRootAsync(string subdir, string packagesPath)
    {
        var subdirFiles = Directory.GetFiles(subdir, "*", SearchOption.AllDirectories);
        foreach (var file in subdirFiles)
        {
            var relativePath = Path.GetRelativePath(subdir, file);
            var destPath = Path.Combine(packagesPath, relativePath);
            var destDir = Path.GetDirectoryName(destPath);
            if (destDir != null && !Directory.Exists(destDir))
                Directory.CreateDirectory(destDir);
            File.Move(file, destPath, overwrite: true);
        }
        Directory.Delete(subdir, recursive: true);
        return Task.CompletedTask;
    }
}
