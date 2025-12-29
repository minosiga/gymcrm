# PowerShell script to copy web and desktop application images to public folder
# Run this script from the project root directory

# Copy Web Images
Write-Host "`n=== Copying Web Application Images ===" -ForegroundColor Cyan
$webSourceDir = "C:\Users\Informatics\Desktop\my things\Projects\Mino memoire\images\web"
$webDestDir = "public\images\web"

# Create destination directory if it doesn't exist
if (-not (Test-Path $webDestDir)) {
    New-Item -ItemType Directory -Path $webDestDir -Force
}

# Copy all web images
$webImages = @(
    "client.jpg",
    "dash1.jpg",
    "debt tracking.jpg",
    "expenses.jpg",
    "login.jpg",
    "reports.jpg",
    "sessions.jpg",
    "settings.jpg",
    "users.jpg"
)

foreach ($image in $webImages) {
    $sourcePath = Join-Path $webSourceDir $image
    $destPath = Join-Path $webDestDir $image
    
    if (Test-Path $sourcePath) {
        Copy-Item -Path $sourcePath -Destination $destPath -Force
        Write-Host "Copied: $image" -ForegroundColor Green
    } else {
        Write-Host "Not found: $image" -ForegroundColor Yellow
    }
}

# Copy Desktop Images
Write-Host "`n=== Copying Desktop Application Images ===" -ForegroundColor Cyan
$desktopSourceDir = "C:\Users\Informatics\Desktop\my things\Projects\Mino memoire\images\desktop"
$desktopDestDir = "public\images\desktop"

# Create destination directory if it doesn't exist
if (-not (Test-Path $desktopDestDir)) {
    New-Item -ItemType Directory -Path $desktopDestDir -Force
}

# Copy all desktop images
$desktopImages = @(
    "activity.jpg",
    "charts.jpg",
    "cosumption.jpg",
    "dashboard.jpg",
    "debt.jpg",
    "inventory.jpg",
    "list of clients.jpg",
    "login.jpg",
    "offers.jpg",
    "settings.jpg",
    "users.jpg"
)

foreach ($image in $desktopImages) {
    $sourcePath = Join-Path $desktopSourceDir $image
    # Handle spaces in filename
    $encodedImage = $image -replace ' ', '%20'
    $destPath = Join-Path $desktopDestDir $image
    
    if (Test-Path $sourcePath) {
        Copy-Item -Path $sourcePath -Destination $destPath -Force
        Write-Host "Copied: $image" -ForegroundColor Green
    } else {
        Write-Host "Not found: $image" -ForegroundColor Yellow
    }
}

Write-Host "`n=== Image Copy Completed! ===" -ForegroundColor Cyan

