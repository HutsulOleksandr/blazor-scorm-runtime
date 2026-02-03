using Microsoft.AspNetCore.Components;
using Microsoft.JSInterop;
using ScormRuntime.Core.Interfaces;

namespace ScormLms.BlazorServer.Components.Pages;

public partial class ScormPlayer
{
    [Parameter] public Guid PackageId { get; set; }

    private bool isLoading = true;
    private bool isInitializing = false;
    private string? errorMessage;
    private string? entryPoint;

    protected override async Task OnInitializedAsync()
    {
        try
        {
            entryPoint = await PackageService.GetPackageEntryPointAsync(PackageId);
            if (string.IsNullOrEmpty(entryPoint))
            {
                errorMessage = $"SCORM package not found. Package ID: {PackageId}. Please check if the package was uploaded correctly.";
                isLoading = false;
                return;
            }

            Logger.LogInformation("Loaded SCORM package entry point: {EntryPoint}", entryPoint);
        }
        catch (Exception ex)
        {
            Logger.LogError(ex, "Error loading SCORM package: {Message}", ex.Message);
            errorMessage = $"Failed to load SCORM package: {ex.Message}";
            if (ex.InnerException != null)
                errorMessage += $" ({ex.InnerException.Message})";
            isLoading = false;
            return;
        }

        isLoading = false;
    }

    protected override async Task OnAfterRenderAsync(bool firstRender)
    {
        if (firstRender && !string.IsNullOrEmpty(entryPoint))
        {
            try
            {
                isInitializing = true;
                await InvokeAsync(StateHasChanged);

                await Task.Delay(1000);

                await LoadScormBridgeScript();
                await Task.Delay(500);

                var progressUpdateCallback = DotNetObjectReference.Create(this);
                await JSRuntime.InvokeVoidAsync("ScormBridge.setProgressCallback", progressUpdateCallback);

                await Task.Delay(300);

                var initialized = await JSRuntime.InvokeAsync<bool>("ScormBridge.initialize", PackageId.ToString(), "user1");

                if (!initialized)
                    Logger.LogWarning("SCORM bridge initialization returned false");

                await Task.Delay(500);
            }
            catch (Exception ex)
            {
                Logger.LogError(ex, "Error initializing SCORM runtime");
                errorMessage = $"Failed to initialize SCORM runtime: {ex.Message}";
            }
            finally
            {
                isInitializing = false;
                await InvokeAsync(StateHasChanged);
            }
        }
    }

    private async Task LoadScormBridgeScript()
    {
        try
        {
            var scriptLoaded = await JSRuntime.InvokeAsync<bool>("eval", "typeof ScormBridge !== 'undefined'");

            if (scriptLoaded) return;

            await JSRuntime.InvokeVoidAsync("eval", @"
                    (function() {
                        if (document.getElementById('scorm-bridge-script')) return;
                        const script = document.createElement('script');
                        script.id = 'scorm-bridge-script';
                        script.src = '/js/scorm/scorm-bridge.js';
                        document.head.appendChild(script);
                    })();
                ");

            for (int i = 0; i < 20; i++)
            {
                await Task.Delay(100);
                scriptLoaded = await JSRuntime.InvokeAsync<bool>("eval", "typeof ScormBridge !== 'undefined'");
                if (scriptLoaded) break;
            }

            if (!scriptLoaded)
                throw new InvalidOperationException("Failed to load SCORM bridge script");
        }
        catch (JSDisconnectedException)
        {
            Logger.LogWarning("JavaScript disconnected during script loading");
        }
    }

    private void NavigateToUpload()
    {
        Navigation.NavigateTo("/scorm/upload");
    }

    [JSInvokable]
    public async Task OnProgressUpdate(Dictionary<string, object> scormData)
    {
        try
        {
            await ProgressService.UpdateProgressAsync(PackageId, "user1", scormData);
            await InvokeAsync(StateHasChanged);
        }
        catch (Exception ex)
        {
            Logger.LogError(ex, "Error updating progress");
        }
    }

    public async ValueTask DisposeAsync()
    {
        try
        {
            await JSRuntime.InvokeVoidAsync("ScormBridge.terminate");
        }
        catch { }
    }
}
