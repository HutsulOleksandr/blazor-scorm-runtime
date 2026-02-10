namespace ScormLms.BlazorServer.Infrastructure.Extensions;

public static class ApplicationBuilderExtensions
{
    public static IApplicationBuilder ConfigureMiddleware(this IApplicationBuilder app)
    {
        var webApp = (WebApplication)app;

        if (!webApp.Environment.IsDevelopment())
        {
            webApp.UseExceptionHandler("/Error", createScopeForErrors: true);
            webApp.UseHsts();
        }

        webApp.UseHttpsRedirection();
        webApp.UseStaticFiles();
        webApp.UseAntiforgery();

        return app;
    }
}
