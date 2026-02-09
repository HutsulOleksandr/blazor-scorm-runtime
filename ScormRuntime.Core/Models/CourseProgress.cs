namespace ScormRuntime.Core.Models;

public class CourseProgress
{
    public string Id { get; set; } = string.Empty;
    public string CourseId { get; set; } = string.Empty;
    public string LearnerId { get; set; } = string.Empty;
    public string CompletionStatus { get; set; } = string.Empty;
    public string SuccessStatus { get; set; } = string.Empty;
    public decimal Score { get; set; }
    public TimeSpan TimeSpent { get; set; }
    public string LessonLocation { get; set; } = string.Empty;
    public DateTime LastAccessed { get; set; } = DateTime.UtcNow;
    public Dictionary<string, string> Data { get; set; } = new();
}
