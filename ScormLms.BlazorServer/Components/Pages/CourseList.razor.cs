using Microsoft.AspNetCore.Components;
using ScormRuntime.Core.Interfaces;
using ScormRuntime.Core.Models;

namespace ScormLms.BlazorServer.Components.Pages;

public partial class CourseList
{
    [Inject] public required IPackageService PackageService { get; set; } 
    [Inject] public required NavigationManager Navigation { get; set; }

    private List<CoursePackage> _courses = new();
    private bool _loading = true;

    protected override async Task OnInitializedAsync()
    {
        await LoadCourses();
    }

    private async Task LoadCourses()
    {
        _loading = true;
        _courses = (await PackageService.GetAllPackagesAsync()).ToList();
        _loading = false;
    }

    private void LaunchCourse(string courseId)
    {
        Navigation.NavigateTo($"/player/{courseId}");
    }
}
