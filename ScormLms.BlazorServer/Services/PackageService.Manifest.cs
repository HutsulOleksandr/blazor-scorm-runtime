using System.Xml.Linq;

namespace ScormLms.BlazorServer.Services;

public partial class PackageService
{
    private (string title, string description) ParseManifestMetadata(string manifestPath)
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

        return (title, description);
    }

    private Task<string> FindManifestPathAsync(string packagesPath)
    {
        var manifestPath = Path.Combine(packagesPath, "imsmanifest.xml");
        if (File.Exists(manifestPath)) return Task.FromResult(manifestPath);

        var manifestFiles = Directory.GetFiles(packagesPath, "imsmanifest.xml", SearchOption.AllDirectories);
        if (manifestFiles.Length > 0) return Task.FromResult(manifestFiles[0]);

        return Task.FromResult(string.Empty);
    }

    private async Task<string> DetermineEntryPointAsync(string manifestPath, string packagesPath)
    {
        var manifest = XDocument.Load(manifestPath);
        var ns = XNamespace.Get("http://www.imsproject.org/xsd/imscp_rootv1p1p2");

        var entryPoint = ExtractEntryPointFromManifest(manifest, ns, packagesPath);
        if (!string.IsNullOrEmpty(entryPoint))
            return entryPoint;

        entryPoint = await FindLaunchPageAsync(packagesPath);
        if (!string.IsNullOrEmpty(entryPoint)) return entryPoint;

        var htmlFiles = Directory.GetFiles(packagesPath, "*.html", SearchOption.AllDirectories);
        if (htmlFiles.Length > 0)
        {
            entryPoint = Path.GetRelativePath(packagesPath, htmlFiles[0]).Replace('\\', '/');
            return entryPoint;
        }

        return "index.html";
    }

    private string ExtractEntryPointFromManifest(XDocument manifest, XNamespace ns, string packagesPath)
    {
        var resource = manifest.Descendants(ns + "resource").FirstOrDefault();
        if (resource is null)
        {
            var organization = manifest.Descendants(ns + "organization").FirstOrDefault();
            var item = organization?.Descendants(ns + "item").FirstOrDefault();
            var itemResource = item?.Attribute("identifierref")?.Value;

            if (!string.IsNullOrEmpty(itemResource))
                resource = manifest.Descendants(ns + "resource")
                    .FirstOrDefault(r => r.Attribute("identifier")?.Value == itemResource);
        }

        if (resource is null) return string.Empty;

        var entryPoint = resource.Attribute("href")?.Value;
        if (!string.IsNullOrEmpty(entryPoint)) return entryPoint;

        var file = resource.Descendants(ns + "file").FirstOrDefault();
        entryPoint = file?.Attribute("href")?.Value;
        if (!string.IsNullOrEmpty(entryPoint)) return entryPoint;

        var commonFiles = new[] { "index.html", "launch.html", "start.html", "course.html", "main.html" };
        foreach (var commonFile in commonFiles)
        {
            var filePath = Path.Combine(packagesPath, commonFile);
            if (File.Exists(filePath)) return commonFile;
        }

        return string.Empty;
    }

    private async Task<string> FindLaunchPageAsync(string packagesPath)
    {
        string? actualContentFile = null;
        var entryPoint = string.Empty;

        var launchPagePath = Path.Combine(packagesPath, "shared", "launchpage.html");
        if (File.Exists(launchPagePath))
        {
            actualContentFile = await FindActualContentFileAsync(packagesPath);
            if (!string.IsNullOrEmpty(actualContentFile))
            {
                var contentParam = Path.GetFileName(actualContentFile);
                if (contentParam.EndsWith(".html", StringComparison.OrdinalIgnoreCase))
                    contentParam = contentParam.Substring(0, contentParam.Length - 5);
                entryPoint = $"shared/launchpage.html?content={contentParam}";
            }
            else
            {
                entryPoint = "shared/launchpage.html";
            }
            return entryPoint;
        }

        launchPagePath = Path.Combine(packagesPath, "launchpage.html");
        if (!File.Exists(launchPagePath)) return entryPoint;

        actualContentFile = await FindActualContentFileAsync(packagesPath);
        if (!string.IsNullOrEmpty(actualContentFile))
        {
            var contentParam = Path.GetFileName(actualContentFile);
            if (contentParam.EndsWith(".html", StringComparison.OrdinalIgnoreCase))
                contentParam = contentParam.Substring(0, contentParam.Length - 5);
            entryPoint = $"launchpage.html?content={contentParam}";
        }
        else
        {
            entryPoint = "launchpage.html";
        }

        return entryPoint;
    }

    private Task<string?> FindActualContentFileAsync(string packagesPath)
    {
        var manifestPath = Path.Combine(packagesPath, "imsmanifest.xml");
        if (!File.Exists(manifestPath))
        {
            var manifestFiles = Directory.GetFiles(packagesPath, "imsmanifest.xml", SearchOption.AllDirectories);
            if (manifestFiles.Length > 0)
                manifestPath = manifestFiles[0];
        }

        if (!File.Exists(manifestPath)) return Task.FromResult<string?>(null);

        var manifest = XDocument.Load(manifestPath);
        var ns = XNamespace.Get("http://www.imsproject.org/xsd/imscp_rootv1p1p2");
        var resource = manifest.Descendants(ns + "resource").FirstOrDefault();

        if (resource is null) return Task.FromResult<string?>(null);

        var entryPoint = resource.Attribute("href")?.Value;
        if (string.IsNullOrEmpty(entryPoint))
        {
            var file = resource.Descendants(ns + "file").FirstOrDefault();
            entryPoint = file?.Attribute("href")?.Value;
        }

        if (!string.IsNullOrEmpty(entryPoint) && !entryPoint.Contains("launchpage.html", StringComparison.OrdinalIgnoreCase))
            return Task.FromResult<string?>(entryPoint);

        return Task.FromResult<string?>(null);
    }
}
