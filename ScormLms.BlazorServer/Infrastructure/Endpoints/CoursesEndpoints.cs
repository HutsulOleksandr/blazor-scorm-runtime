using ScormLms.BlazorServer.Infrastructure.Utilities;

namespace ScormLms.BlazorServer.Infrastructure.Endpoints;

public static class CoursesEndpoints
{
    public static IEndpointRouteBuilder MapCoursesEndpoints(this IEndpointRouteBuilder app)
    {
        app.MapGet("/courses/{courseId}/{**filePath}", async (string courseId, string filePath, IWebHostEnvironment env, HttpContext context) =>
        {
            filePath = filePath.Replace('\\', '/');

            if (filePath.Contains(".."))
            {
                return Results.BadRequest();
            }

            var fullPath = Path.Combine(env.ContentRootPath, "courses", courseId, filePath);

            if (!File.Exists(fullPath))
            {
                return Results.NotFound();
            }

            var fileInfo = new FileInfo(fullPath);
            var contentType = ContentTypeProvider.GetContentType(fileInfo.Extension);

            SecurityHeadersHelper.ApplySecurityHeaders(context, contentType, filePath);

            return Results.File(fullPath, contentType);
        }).AllowAnonymous();

        return app;
    }
}
