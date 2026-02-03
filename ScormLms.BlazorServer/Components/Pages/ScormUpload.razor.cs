using Microsoft.AspNetCore.Components.Forms;

namespace ScormLms.BlazorServer.Components.Pages;

public partial class ScormUpload
{
    private IBrowserFile? selectedFile;
    private bool isUploading = false;
    private string? errorMessage;
    private Guid? successfulPackageId = null;

    private void HandleFileSelected(InputFileChangeEventArgs e)
    {
        selectedFile = e.File;
        errorMessage = null;
    }

    private async Task UploadFile()
    {
        if (selectedFile == null) return;

        var fileToUpload = selectedFile;
        isUploading = true;
        errorMessage = null;
        await InvokeAsync(StateHasChanged);

        Guid? packageId = null;

        try
        {
            Logger.LogInformation("Starting upload for file: {FileName}", fileToUpload.Name);
            using var fileStream = fileToUpload.OpenReadStream(maxAllowedSize: 500 * 1024 * 1024);
            packageId = await PackageService.UploadPackageAsync(fileStream, fileToUpload.Name);

            Logger.LogInformation("Upload successful. Package ID: {PackageId}", packageId);
        }
        catch (Exception ex)
        {
            Logger.LogError(ex, "Error uploading SCORM package: {Message}", ex.Message);
            var errorDetails = ex.InnerException != null ? $"{ex.Message} ({ex.InnerException.Message})" : ex.Message;
            errorMessage = $"Failed to upload package: {errorDetails}";
            isUploading = false;
            selectedFile = null;
            await InvokeAsync(StateHasChanged);
            return;
        }

        if (packageId.HasValue)
        {
            successfulPackageId = packageId.Value;
            isUploading = false;
            await InvokeAsync(StateHasChanged);
        }
    }


    private string FormatFileSize(long bytes)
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
