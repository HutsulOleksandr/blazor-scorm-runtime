using Microsoft.Extensions.FileProviders;

namespace ScormLms.BlazorServer.Infrastructure.Extensions;

public static class CoursesStaticFilesExtensions
{
    public static IApplicationBuilder ConfigureCoursesStaticFiles(this IApplicationBuilder app)
    {
        var webApp = (WebApplication)app;
        var coursesPath = Path.Combine(webApp.Environment.ContentRootPath, "courses");
        Directory.CreateDirectory(coursesPath);

        var coursesFileProvider = new PhysicalFileProvider(coursesPath);
        webApp.UseStaticFiles(new StaticFileOptions
        {
            FileProvider = coursesFileProvider,
            RequestPath = "/courses",
            ServeUnknownFileTypes = true,
            OnPrepareResponse = ctx =>
            {
                ctx.Context.Response.Headers.Append("Cache-Control", "no-cache");
            }
        });

        var logger = webApp.Services.GetRequiredService<ILogger<Program>>();
        logger.LogInformation("Courses directory: {CoursesPath}", coursesPath);

        return app;
    }
}
