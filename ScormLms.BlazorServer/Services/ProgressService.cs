using ScormRuntime.Core.Interfaces;
using ScormRuntime.Core.Models;

namespace ScormLms.BlazorServer.Services;

public class ProgressService : IProgressService
{
    private readonly IProgressRepository _repository;
    private readonly ILogger<ProgressService> _logger;

    public ProgressService(IProgressRepository repository, ILogger<ProgressService> logger)
    {
        _repository = repository;
        _logger = logger;
    }

    public async Task<CourseProgress> GetOrCreateProgressAsync(string courseId, string learnerId)
    {
        var progress = await _repository.GetAsync(courseId, learnerId);
        if (progress != null)
        {
            return progress;
        }

        progress = new CourseProgress
        {
            Id = Guid.NewGuid().ToString(),
            CourseId = courseId,
            LearnerId = learnerId,
            CompletionStatus = "incomplete",
            SuccessStatus = "unknown",
            Score = 0,
            TimeSpent = TimeSpan.Zero,
            LessonLocation = "",
            Data = new Dictionary<string, string>()
        };

        return await _repository.SaveAsync(progress);
    }

    public async Task<CourseProgress> UpdateProgressAsync(string courseId, string learnerId, Dictionary<string, string> scormData)
    {
        var progress = await GetOrCreateProgressAsync(courseId, learnerId);

        if (scormData.TryGetValue("cmi.core.lesson_status", out var status) || scormData.TryGetValue("cmi.completion_status", out status))
            progress.CompletionStatus = status;

        if (scormData.TryGetValue("cmi.core.score.raw", out var scoreStr) && decimal.TryParse(scoreStr, out var score))
            progress.Score = score;

        if (scormData.TryGetValue("cmi.core.lesson_location", out var location))
            progress.LessonLocation = location;

        if (scormData.TryGetValue("cmi.core.session_time", out var timeStr))
        {
            if (TimeSpan.TryParse(timeStr, out var time))
                progress.TimeSpent = progress.TimeSpent.Add(time);
        }

        foreach (var kvp in scormData)
        {
            progress.Data[kvp.Key] = kvp.Value;
        }

        return await _repository.SaveAsync(progress);
    }

    public Task<CourseProgress?> GetProgressAsync(string courseId, string learnerId)
    {
        return _repository.GetAsync(courseId, learnerId);
    }
}
