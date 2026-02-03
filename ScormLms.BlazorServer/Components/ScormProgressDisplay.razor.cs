using Microsoft.AspNetCore.Components;
using ScormRuntime.Core.Interfaces;

namespace ScormLms.BlazorServer.Components;

public partial class ScormProgressDisplay
{
    [Parameter] public Guid PackageId { get; set; }
    [Parameter] public EventCallback<ScormProgressDto?> ProgressUpdated { get; set; }

    private ScormProgressDto? progress;
    private System.Threading.Timer? refreshTimer;

    protected override async Task OnInitializedAsync()
    {
        await LoadProgress();
        refreshTimer = new System.Threading.Timer(async _ => await RefreshProgress(), null, TimeSpan.FromSeconds(2), TimeSpan.FromSeconds(2));
    }

    private async Task RefreshProgress()
    {
        try
        {
            var newProgress = await ProgressService.GetProgressAsync(PackageId, "user1");
            if (HasProgressChanged(progress, newProgress))
            {
                progress = newProgress;
                await InvokeAsync(() =>
                {
                    StateHasChanged();
                    if (ProgressUpdated.HasDelegate)
                    {
                        _ = ProgressUpdated.InvokeAsync(progress);
                    }
                });
            }
        }
        catch { }
    }

    private async Task LoadProgress()
    {
        try
        {
            progress = await ProgressService.GetProgressAsync(PackageId, "user1");
            await InvokeAsync(StateHasChanged);
        }
        catch { }
    }

    private bool HasProgressChanged(ScormProgressDto? oldProgress, ScormProgressDto? newProgress)
    {
        if (oldProgress == null && newProgress == null) return false;
        if (oldProgress == null || newProgress == null) return true;

        return oldProgress.LessonStatus != newProgress.LessonStatus ||
               Math.Abs(oldProgress.CompletionAmount - newProgress.CompletionAmount) > 0.001 ||
               Math.Abs(oldProgress.ScoreRaw - newProgress.ScoreRaw) > 0.001 ||
               oldProgress.TotalTime != newProgress.TotalTime;
    }

    private string FormatCompletion()
    {
        if (progress == null) return "0%";
        return $"{progress.CompletionAmount * 100:F1}%";
    }

    private double GetProgressPercentage()
    {
        if (progress == null) return 0;
        return Math.Min(100, Math.Max(0, progress.CompletionAmount * 100));
    }

    private string FormatScore()
    {
        if (progress == null || progress.ScoreMax == 0) return "N/A";
        return $"{progress.ScoreRaw:F1} / {progress.ScoreMax:F1}";
    }

    private string FormatTime(TimeSpan time)
    {
        if (time.TotalHours >= 1)
            return $"{(int)time.TotalHours}h {time.Minutes}m {time.Seconds}s";
        return $"{time.Minutes}m {time.Seconds}s";
    }

    private string GetStatusBadgeClass()
    {
        return progress?.LessonStatus?.ToLower() switch
        {
            "passed" => "bg-success",
            "failed" => "bg-danger",
            "completed" => "bg-success",
            "incomplete" => "bg-warning",
            "not attempted" => "bg-secondary",
            _ => "bg-secondary"
        };
    }

    private string GetProgressBarClass()
    {
        return progress?.LessonStatus?.ToLower() switch
        {
            "passed" => "bg-success",
            "failed" => "bg-danger",
            "completed" => "bg-success",
            "incomplete" => "bg-warning",
            _ => "bg-primary"
        };
    }

    public async ValueTask DisposeAsync()
    {
        refreshTimer?.Dispose();
    }
}
