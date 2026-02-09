using ScormRuntime.Core.Models;

namespace ScormRuntime.Core.Interfaces;

public interface IProgressRepository
{
    Task<CourseProgress?> GetAsync(string courseId, string learnerId);
    Task<CourseProgress> SaveAsync(CourseProgress progress);
    Task<IEnumerable<CourseProgress>> GetByLearnerAsync(string learnerId);
}
