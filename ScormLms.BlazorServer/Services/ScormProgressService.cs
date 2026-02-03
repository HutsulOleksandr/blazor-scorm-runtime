using ScormRuntime.Core.Entities;
using ScormRuntime.Core.Interfaces;

namespace ScormLms.BlazorServer.Services;

public class ScormProgressService : IScormProgressService
{
    private readonly IScormProgressRepository _repository;
    private readonly ILogger<ScormProgressService> _logger;

    public ScormProgressService(
        IScormProgressRepository repository,
        ILogger<ScormProgressService> logger)
    {
        _repository = repository;
        _logger = logger;
    }

    public async Task UpdateProgressAsync(Guid packageId, string userId, Dictionary<string, object> scormData)
    {
        var existing = await _repository.GetByPackageAndUserAsync(packageId, userId);

        var progress = existing ?? new ScormProgress
        {
            Id = Guid.NewGuid(),
            PackageId = packageId,
            UserId = userId,
            LastUpdated = DateTime.UtcNow
        };

        if (scormData.TryGetValue("cmi.core.lesson_status", out var status) || 
            scormData.TryGetValue("cmi.completion_status", out status))
            progress.LessonStatus = status?.ToString() ?? string.Empty;

        if (scormData.TryGetValue("cmi.core.lesson_location", out var location) ||
            scormData.TryGetValue("cmi.location", out location))
            progress.LessonLocation = location?.ToString() ?? string.Empty;

        if (scormData.TryGetValue("cmi.core.score.raw", out var raw) ||
            scormData.TryGetValue("cmi.score.raw", out raw))
            if (double.TryParse(raw?.ToString(), out var rawValue))
                progress.ScoreRaw = rawValue;

        if (scormData.TryGetValue("cmi.core.score.min", out var min) ||
            scormData.TryGetValue("cmi.score.min", out min))
        {
            if (double.TryParse(min?.ToString(), out var minValue))
                progress.ScoreMin = minValue;
        }

        if (scormData.TryGetValue("cmi.core.score.max", out var max) ||
            scormData.TryGetValue("cmi.score.max", out max))
        {
            if (double.TryParse(max?.ToString(), out var maxValue))
                progress.ScoreMax = maxValue;
        }

        if (scormData.TryGetValue("cmi.core.total_time", out var totalTime) ||
            scormData.TryGetValue("cmi.total_time", out totalTime))
        {
            if (TimeSpan.TryParse(totalTime?.ToString(), out var timeValue))
                progress.TotalTime = timeValue;
        }

        if (scormData.TryGetValue("cmi.progress_measure", out var progressMeasure))
        {
            if (double.TryParse(progressMeasure?.ToString(), out var progressValue))
                progress.CompletionAmount = progressValue;
        }

        progress.LastUpdated = DateTime.UtcNow;

        await _repository.CreateOrUpdateAsync(progress);
    }

    public async Task<ScormProgressDto?> GetProgressAsync(Guid packageId, string userId)
    {
        var progress = await _repository.GetByPackageAndUserAsync(packageId, userId);
        if (progress == null) return null;

        return new ScormProgressDto
        {
            LessonStatus = progress.LessonStatus,
            CompletionAmount = progress.CompletionAmount,
            ScoreRaw = progress.ScoreRaw,
            ScoreMax = progress.ScoreMax,
            TotalTime = progress.TotalTime
        };
    }
}
