using ScormLms.BlazorServer.Components;
using ScormLms.BlazorServer.Infrastructure.Endpoints;

namespace ScormLms.BlazorServer.Infrastructure.Extensions;

public static class ApplicationEndpointsExtensions
{
    public static IEndpointRouteBuilder MapApplicationEndpoints(this IEndpointRouteBuilder app)
    {
        app.MapCoursesEndpoints();
        app.MapStaticAssets();
        app.MapRazorComponents<App>()
            .AddInteractiveServerRenderMode();

        return app;
    }
}
