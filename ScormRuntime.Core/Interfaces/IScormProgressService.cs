namespace ScormRuntime.Core.Interfaces;

public interface IScormProgressService
{
    Task UpdateProgressAsync(Guid packageId, string userId, Dictionary<string, object> scormData);
    Task<ScormProgressDto?> GetProgressAsync(Guid packageId, string userId);
}

public class ScormProgressDto
{
    public string LessonStatus { get; set; } = string.Empty;
    public double CompletionAmount { get; set; }
    public double ScoreRaw { get; set; }
    public double ScoreMax { get; set; }
    public TimeSpan TotalTime { get; set; }
}
