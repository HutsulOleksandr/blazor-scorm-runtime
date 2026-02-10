using Microsoft.AspNetCore.Components;
using Microsoft.JSInterop;
using ScormRuntime.Core.Interfaces;
using ScormRuntime.Core.Models;

namespace ScormLms.BlazorServer.Components.Pages;

public partial class Player : IAsyncDisposable
{
    [Parameter] public string CourseId { get; set; } = string.Empty;

    [Inject] public required IPackageService PackageService { get; set; }
    [Inject] public required IProgressService ProgressService { get; set; } 
    [Inject] public required NavigationManager Navigation { get; set; } 
    [Inject] public required IJSRuntime JSRuntime { get; set; }
    [Inject] public required ILogger<Player> Logger { get; set; }

    private CoursePackage? _package;
    private CourseProgress? _progress;
    private bool _loading = true;
    private string _courseUrl = string.Empty;
    private ElementReference _iframeRef;
    private int _currentSlideIndex;
    private int _totalSlides;
    private bool _isInitialized;
    private bool _scormReady;
    private DotNetObjectReference<Player>? _dotNetRef;
    private const string LearnerId = "demo-learner-1";
    
    private ScormLoadingSteps _scormSteps = new();
    
    private class ScormLoadingSteps
    {
        public bool Initializing { get; set; }
        public bool Initialized { get; set; }
        public bool Connecting { get; set; }
        public bool Connected { get; set; }
        public bool Ready { get; set; }
    }

    private int SlideProgressPercent => _totalSlides > 0 ? (int)Math.Round((decimal)(_currentSlideIndex + 1) / _totalSlides * 100) : 0;

    protected override Task OnInitializedAsync()
    {
        return LoadCourse();
    }

    protected override async Task OnAfterRenderAsync(bool firstRender)
    {
        if (firstRender && _package != null)
            await InitializeScormBridge();
    }
    
    private async Task WaitForScormReady()
    {
        _scormSteps.Initializing = true;
        StateHasChanged();
        
        await Task.Delay(500);
        
        _scormSteps.Initialized = true;
        _scormSteps.Initializing = false;
        _scormSteps.Connecting = true;
        StateHasChanged();
        
        await Task.Delay(1000);
        
        _scormSteps.Connected = true;
        _scormSteps.Connecting = false;
        _scormSteps.Ready = true;
        StateHasChanged();
        
        await Task.Delay(500);
        
        _scormReady = true;
        StateHasChanged();
        
        await Task.Delay(1500);
        await ConfigureIframeApi();
    }

    private async Task ConfigureIframeApi()
    {
        await JSRuntime.InvokeVoidAsync("eval", @"
            const frame = document.getElementById('scorm-frame');
            if (frame && frame.contentWindow) {
                if (window.API) {
                    frame.contentWindow.API = window.API;
                    frame.contentWindow.parent.API = window.API;
                    frame.contentWindow.top.API = window.API;
                }
            }
        ");
    }

    private async Task LoadCourse()
    {
        _loading = true;
        
        _package = await PackageService.GetPackageAsync(CourseId);
        if (_package is null)
        {
            _loading = false;
            return;
        }

        _courseUrl = $"/courses/{CourseId}/{_package.EntryPoint}";
        _progress = await ProgressService.GetOrCreateProgressAsync(CourseId, LearnerId);
        _loading = false;
    }

    private async Task InitializeScormBridge()
    {
        _ = WaitForScormReady();
        
        _dotNetRef = DotNetObjectReference.Create(this);
        await JSRuntime.InvokeVoidAsync("window.ScormBridge.initialize", CourseId, LearnerId, _dotNetRef);
        _isInitialized = true;
    }

    [JSInvokable]
    public async Task SaveProgressAsync(string courseId, string learnerId, Dictionary<string, string> scormData)
    {
        _progress = await ProgressService.UpdateProgressAsync(courseId, learnerId, scormData);
        StateHasChanged();
    }

    [JSInvokable]
    public void UpdateSlideProgress(int currentIndex, int totalSlides)
    {
        if (totalSlides <= 0) return;

        if (currentIndex < 0)
            currentIndex = 0;

        if (currentIndex >= totalSlides)
            currentIndex = totalSlides - 1;

        _currentSlideIndex = currentIndex;
        _totalSlides = totalSlides;
        StateHasChanged();
    }

    private void GoBack()
    {
        Navigation.NavigateTo("/courses");
    }

    public async ValueTask DisposeAsync()
    {
        if (!_isInitialized)
        {
            _dotNetRef?.Dispose();
            return;
        }

        try
        {
            await JSRuntime.InvokeVoidAsync("window.ScormBridge.terminate");
        }
        catch (InvalidOperationException)
        {
        }
        catch (JSDisconnectedException)
        {
        }
        
        _dotNetRef?.Dispose();
    }
}
