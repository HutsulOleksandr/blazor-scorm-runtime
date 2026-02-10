using ScormLms.BlazorServer.Infrastructure.Extensions;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddApplicationServices();

var app = builder.Build();

app.ConfigureMiddleware();
app.ConfigureCoursesStaticFiles();
app.MapApplicationEndpoints();

app.Run();
