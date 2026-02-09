using ScormRuntime.Core.Models;

namespace ScormRuntime.Core.Interfaces;

public interface IProgressService
{
    Task<CourseProgress> GetOrCreateProgressAsync(string courseId, string learnerId);
    Task<CourseProgress> UpdateProgressAsync(string courseId, string learnerId, Dictionary<string, string> scormData);
    Task<CourseProgress?> GetProgressAsync(string courseId, string learnerId);
}
