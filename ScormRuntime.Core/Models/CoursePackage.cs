namespace ScormRuntime.Core.Models;

public class CoursePackage
{
    public string Id { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string PackagePath { get; set; } = string.Empty;
    public string EntryPoint { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public string Version { get; set; } = string.Empty;
}
