using ScormRuntime.Core.Interfaces;
using ScormRuntime.Core.Models;

namespace ScormLms.BlazorServer.Infrastructure;

public class InMemoryProgressRepository : IProgressRepository
{
    private readonly Dictionary<string, CourseProgress> _progress = new();
    private readonly object _lock = new();

    private string GetKey(string courseId, string learnerId) => $"{courseId}:{learnerId}";

    public Task<CourseProgress?> GetAsync(string courseId, string learnerId)
    {
        lock (_lock)
        {
            var key = GetKey(courseId, learnerId);
            _progress.TryGetValue(key, out var progress);
            return Task.FromResult(progress);
        }
    }

    public Task<CourseProgress> SaveAsync(CourseProgress progress)
    {
        lock (_lock)
        {
            var key = GetKey(progress.CourseId, progress.LearnerId);
            progress.LastAccessed = DateTime.UtcNow;
            _progress[key] = progress;
            return Task.FromResult(progress);
        }
    }

    public Task<IEnumerable<CourseProgress>> GetByLearnerAsync(string learnerId)
    {
        lock (_lock)
        {
            return Task.FromResult(_progress.Values.Where(p => p.LearnerId == learnerId).AsEnumerable());
        }
    }
}
