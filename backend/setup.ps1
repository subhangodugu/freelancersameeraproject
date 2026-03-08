$py = Get-ChildItem -Path "$env:USERPROFILE\AppData\Local\Programs\Python" -Filter "python.exe" -Recurse | Select-Object -First 1 -ExpandProperty FullName
Write-Host "Using Python: $py"
Set-Location "d:\sameera final\backend"

if (!(Test-Path "manage.py")) {
    Write-Host "Initializing project..."
    & $py -m django startproject config .
}

$apps = @("users", "freelancer", "recruiter", "jobs", "applications", "notifications")
mkdir apps -ErrorAction SilentlyContinue

foreach ($app in $apps) {
    if (!(Test-Path "apps/$app")) {
        Write-Host "Creating app: $app"
        & $py manage.py startapp $app
        move $app apps/
    }
}

mkdir core -ErrorAction SilentlyContinue
@( "permissions.py", "utils.py", "constants.py") | ForEach-Object {
    if (!(Test-Path "core/$_")) {
        echo . > "core/$_"
    }
}

if (!(Test-Path ".env")) { echo . > .env }
if (!(Test-Path "requirements.txt")) { echo . > requirements.txt }
