namespace ScormRuntime.Core.Entities;

public class ScormProgress
{
    public Guid Id { get; set; }
    public Guid PackageId { get; set; }
    public string UserId { get; set; } = string.Empty;
    public string LessonStatus { get; set; } = string.Empty;
    public string LessonLocation { get; set; } = string.Empty;
    public double ScoreRaw { get; set; }
    public double ScoreMin { get; set; }
    public double ScoreMax { get; set; }
    public double CompletionAmount { get; set; }
    public TimeSpan TotalTime { get; set; }
    public DateTime LastUpdated { get; set; }
}
