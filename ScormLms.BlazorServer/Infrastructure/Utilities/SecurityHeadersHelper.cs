namespace ScormLms.BlazorServer.Infrastructure.Utilities;

public static class SecurityHeadersHelper
{
    public static void ApplySecurityHeaders(HttpContext context, string contentType, string filePath)
    {
        context.Response.Headers.Append("X-Frame-Options", "SAMEORIGIN");
        context.Response.Headers.Append("X-Content-Type-Options", "nosniff");

        if (contentType == "text/html")
            context.Response.Headers.Append("Content-Security-Policy", "default-src * 'unsafe-inline' 'unsafe-eval' data: blob:; frame-ancestors 'self'; connect-src *;");

        if (filePath.Contains("launchpage.html", StringComparison.OrdinalIgnoreCase))
            context.Response.Headers.Append("Cache-Control", "no-store, no-cache, must-revalidate");
        else
            context.Response.Headers.Append("Cache-Control", "public, max-age=3600");
    }
}
