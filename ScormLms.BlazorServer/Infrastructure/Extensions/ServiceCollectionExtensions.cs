using ScormLms.BlazorServer.Services;
using ScormRuntime.Core.Interfaces;

namespace ScormLms.BlazorServer.Infrastructure.Extensions;

public static class ServiceCollectionExtensions
{
    public static IServiceCollection AddApplicationServices(this IServiceCollection services)
    {
        services.AddRazorComponents()
            .AddInteractiveServerComponents();

        services.AddScoped<IPackageRepository, InMemoryPackageRepository>();
        services.AddScoped<IProgressRepository, InMemoryProgressRepository>();
        services.AddScoped<IPackageService, PackageService>();
        services.AddScoped<IProgressService, ProgressService>();

        return services;
    }
}
