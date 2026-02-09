using ScormLms.BlazorServer.Components;
using ScormLms.BlazorServer.Services;
using ScormLms.BlazorServer.Infrastructure;
using ScormRuntime.Core.Interfaces;
using Microsoft.Extensions.FileProviders;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddRazorComponents()
    .AddInteractiveServerComponents();

builder.Services.AddScoped<IPackageRepository, InMemoryPackageRepository>();
builder.Services.AddScoped<IProgressRepository, InMemoryProgressRepository>();
builder.Services.AddScoped<IPackageService, PackageService>();
builder.Services.AddScoped<IProgressService, ProgressService>();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Error", createScopeForErrors: true);
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();
}

app.UseHttpsRedirection();

app.UseStaticFiles();

var coursesPath = Path.Combine(app.Environment.ContentRootPath, "courses");
Directory.CreateDirectory(coursesPath); 

var coursesFileProvider = new PhysicalFileProvider(coursesPath);
app.UseStaticFiles(new StaticFileOptions
{
    FileProvider = coursesFileProvider,
    RequestPath = "/courses",
    ServeUnknownFileTypes = true, 
    OnPrepareResponse = ctx =>
    {
        ctx.Context.Response.Headers.Append("Cache-Control", "no-cache");
    }
});

var logger = app.Services.GetRequiredService<ILogger<Program>>();
logger.LogInformation("Courses directory: {CoursesPath}", coursesPath);

app.UseAntiforgery();

app.MapGet("/courses/{courseId}/{**filePath}", async (string courseId, string filePath, IWebHostEnvironment env, ILogger<Program> log, HttpContext context) =>
{
    filePath = filePath.Replace('\\', '/');
    
    if (filePath.Contains(".."))
    {
        log.LogWarning("Invalid path attempt: {FilePath}", filePath);
        return Results.BadRequest();
    }
    
    var fullPath = Path.Combine(env.ContentRootPath, "courses", courseId, filePath);
    
    if (!File.Exists(fullPath))
    {
        log.LogWarning("Course file not found: {FullPath}", fullPath);
        return Results.NotFound();
    }
    
    var fileInfo = new FileInfo(fullPath);
    var contentType = fileInfo.Extension.ToLowerInvariant() switch
    {
        ".html" or ".htm" => "text/html",
        ".js" => "application/javascript",
        ".css" => "text/css",
        ".json" => "application/json",
        ".xml" => "application/xml",
        ".png" => "image/png",
        ".jpg" or ".jpeg" => "image/jpeg",
        ".gif" => "image/gif",
        ".svg" => "image/svg+xml",
        ".mp3" => "audio/mpeg",
        ".mp4" => "video/mp4",
        ".woff" => "font/woff",
        ".woff2" => "font/woff2",
        ".ttf" => "font/ttf",
        ".eot" => "application/vnd.ms-fontobject",
        _ => "application/octet-stream"
    };
    
    context.Response.Headers.Append("X-Frame-Options", "SAMEORIGIN");
    context.Response.Headers.Append("X-Content-Type-Options", "nosniff");
    
    if (contentType == "text/html")
    {
        context.Response.Headers.Append("Content-Security-Policy", "default-src * 'unsafe-inline' 'unsafe-eval' data: blob:; frame-ancestors 'self'; connect-src *;");
    }
    
    if (filePath.Contains("launchpage.html", StringComparison.OrdinalIgnoreCase))
    {
        context.Response.Headers.Append("Cache-Control", "no-store, no-cache, must-revalidate");
    }
    else
    {
        context.Response.Headers.Append("Cache-Control", "public, max-age=3600");
    }
    
    return Results.File(fullPath, contentType);
}).AllowAnonymous();

app.MapStaticAssets();
app.MapRazorComponents<App>()
    .AddInteractiveServerRenderMode();

app.Run();
