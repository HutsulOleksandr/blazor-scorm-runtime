using Microsoft.AspNetCore.Components;
using Microsoft.AspNetCore.Components.Forms;
using Microsoft.JSInterop;
using ScormRuntime.Core.Interfaces;

namespace ScormLms.BlazorServer.Components.Pages;

public partial class Upload
{
    [Inject] public required IPackageService PackageService { get; set; }
    [Inject] public required NavigationManager Navigation { get; set; }
    [Inject] public required ILogger<Upload> Logger { get; set; }
    [Inject] public required IJSRuntime JSRuntime { get; set; }

    private string _selectedFileName = string.Empty;
    private long _fileSize;
    private IBrowserFile? _selectedFile;
    private bool _uploading;
    private string _errorMessage = string.Empty;

    protected override async Task OnAfterRenderAsync(bool firstRender)
    {
        if (firstRender)
            await JSRuntime.InvokeVoidAsync("setupFileDrop", "scorm-file-input", "file-drop-zone");
    }

    private void HandleFileSelected(InputFileChangeEventArgs e)
    {
        _selectedFile = e.File;
        _selectedFileName = e.File.Name;
        _fileSize = e.File.Size;
        _errorMessage = string.Empty;
    }

    private async Task HandleUpload()
    {
        if (_selectedFile == null) return;

        _uploading = true;
        _errorMessage = string.Empty;

        using var stream = _selectedFile.OpenReadStream(maxAllowedSize: 100 * 1024 * 1024);
        var package = await PackageService.UploadPackageAsync(stream, _selectedFile.Name);
        Navigation.NavigateTo($"/player/{package.Id}");
        _uploading = false;
    }

    private async Task TriggerFileInput()
    {
        await JSRuntime.InvokeVoidAsync("clickFileInput", "scorm-file-input");
    }

    private async Task ClearSelection()
    {
        _selectedFile = null;
        _selectedFileName = string.Empty;
        _fileSize = 0;
        _errorMessage = string.Empty;
        await JSRuntime.InvokeVoidAsync("clearFileInput", "scorm-file-input");
    }

    private static string FormatFileSize(long bytes)
    {
        string[] sizes = { "B", "KB", "MB", "GB" };
        double len = bytes;
        int order = 0;
        
        while (len >= 1024 && order < sizes.Length - 1)
        {
            order++;
            len /= 1024;
        }
        
        return $"{len:0.##} {sizes[order]}";
    }
}
