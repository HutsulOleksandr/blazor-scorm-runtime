# blazor-scorm-runtime

A modern Blazor Server application for uploading, managing, and playing SCORM (Sharable Content Object Reference Model) courses. This application provides a complete SCORM runtime environment with support for both SCORM 1.2 and SCORM 2004 standards.

## Features

- **SCORM Package Upload**: Upload and extract SCORM packages (ZIP files) with automatic manifest parsing
- **Course Management**: Browse and manage uploaded SCORM courses
- **SCORM Player**: Full-featured SCORM player with iframe-based course rendering
- **Progress Tracking**: Track learner progress, completion status, scores, and time spent
- **SCORM API Bridge**: JavaScript bridge for seamless communication between SCORM content and the Blazor backend
- **Multi-Standard Support**: Supports both SCORM 1.2 and SCORM 2004 specifications
- **Modern UI**: Clean, responsive interface built with Blazor Server and Bootstrap

## Technology Stack

- **.NET 9.0**: Latest .NET framework
- **Blazor Server**: Interactive web UI framework
- **Bootstrap 5**: UI styling and components
- **Bootstrap Icons**: Icon library
- **JavaScript**: SCORM API bridge and runtime communication

## Project Structure

```
blazor-scorm-runtime/
├── ScormLms.BlazorServer/          # Main Blazor Server application
│   ├── Components/                  # Blazor components (pages, layout)
│   ├── Services/                    # Business logic services
│   ├── Infrastructure/              # Infrastructure setup and extensions
│   └── wwwroot/                     # Static files (JS, CSS, SCORM bridge)
├── ScormRuntime.Core/               # Core domain models and interfaces
├── ScormAgain.Library/              # SCORM library wrapper
└── course example/                  # Example SCORM courses for testing
    ├── scorm12/                     # SCORM 1.2 example courses
    └── scorm2004/                   # SCORM 2004 example courses
```

## Getting Started

### Prerequisites

- [.NET 9.0 SDK](https://dotnet.microsoft.com/download/dotnet/9.0) or later
- A modern web browser

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd blazor-scorm-runtime
```

2. Restore dependencies:
```bash
dotnet restore
```

3. Build the solution:
```bash
dotnet build
```

4. Run the application:
```bash
cd ScormLms.BlazorServer
dotnet run
```

5. Open your browser and navigate to `https://localhost:5001` (or the URL shown in the console)

## Usage

### Uploading a SCORM Package

1. Navigate to the **Upload** page (`/upload`)
2. Click the upload area or drag and drop a SCORM package ZIP file
3. The application will automatically:
   - Extract the package
   - Parse the `imsmanifest.xml` file
   - Extract course metadata (title, description, version)
   - Determine the entry point
   - Make the course available for playback

### Playing a Course

1. Navigate to the **Courses** page (`/courses`)
2. Click on a course card to start playing
3. The course will open in the SCORM player with:
   - Progress tracking
   - Completion status
   - Score display (if available)
   - Slide navigation (if applicable)

### Course Management

- View all uploaded courses on the Courses page
- See course metadata (title, description, creation date)
- Track progress and completion status
- Resume courses from where you left off

## SCORM Support

### Supported Standards

- **SCORM 1.2**: Full support for SCORM 1.2 packages
- **SCORM 2004**: Full support for SCORM 2004 packages

### SCORM API Implementation

The application implements a complete SCORM API bridge that handles:

- **LMSInitialize**: Initialize communication with the LMS
- **LMSFinish**: Finalize communication with the LMS
- **LMSGetValue**: Retrieve SCORM data model values
- **LMSSetValue**: Set SCORM data model values
- **LMSCommit**: Commit data to the LMS
- **LMSGetLastError**: Get error information
- **LMSGetErrorString**: Get error string descriptions
- **LMSGetDiagnostic**: Get diagnostic information

### Progress Tracking

The application tracks:

- Completion status (completed, incomplete, not attempted, unknown)
- Success status (passed, failed, unknown)
- Score (raw score, min score, max score)
- Time spent in the course
- Lesson location (bookmark)
- Custom data model values

## Architecture

### Services

- **PackageService**: Handles SCORM package upload, extraction, and manifest parsing
- **ProgressService**: Manages learner progress and SCORM data persistence
- **PackageRepository**: In-memory storage for course packages
- **ProgressRepository**: In-memory storage for learner progress

### Components

- **Home**: Landing page with navigation to courses and upload
- **CourseList**: Displays all available courses
- **Player**: SCORM course player with progress tracking
- **Upload**: SCORM package upload interface

### SCORM Bridge

The JavaScript SCORM bridge (`scorm-bridge.js`) provides:

- SCORM API detection and wrapper
- Communication between SCORM content and Blazor backend
- Progress synchronization
- Data persistence

## Configuration

The application uses standard ASP.NET Core configuration. Key settings can be modified in:

- `appsettings.json`: General application settings
- `appsettings.Development.json`: Development-specific settings

## Development

### Building from Source

```bash
dotnet build blazor-scorm-runtime.sln
```

### Running Tests

Example courses are included in the `course example/` directory for testing:

- SCORM 1.2 examples: `course example/scorm12/`
- SCORM 2004 examples: `course example/scorm2004/`

### Project Dependencies

- `ScormRuntime.Core`: Core domain models and interfaces
- `ScormAgain.Library`: SCORM library wrapper

## Limitations

- **In-Memory Storage**: Currently uses in-memory repositories. Data is not persisted between application restarts.
- **Single User**: Designed for single-user scenarios. Multi-user support would require additional authentication and data isolation.
