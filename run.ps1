# Start the centering bench.  Creates the virtual environment on first run.
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

if (-not (Test-Path ".venv")) {
    Write-Host "Creating virtual environment..."
    python -m venv .venv
    & .\.venv\Scripts\python.exe -m pip install --quiet --upgrade pip
    & .\.venv\Scripts\python.exe -m pip install --quiet -r requirements.txt
}

# A bench already running is still on whatever code it started with, so
# replace it rather than fail to bind the port. Only a Python server.py is
# stopped -- anything else on the port is left alone.
$port = if ($env:BENCH_PORT) { [int]$env:BENCH_PORT } else { 8787 }
$listeners = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue
foreach ($procId in ($listeners | Select-Object -ExpandProperty OwningProcess -Unique)) {
    $proc = Get-CimInstance Win32_Process -Filter "ProcessId=$procId" -ErrorAction SilentlyContinue
    if ($proc -and $proc.Name -like "python*" -and $proc.CommandLine -like "*server.py*") {
        Write-Host "Stopping the bench that was already running (process $procId)..."
        Stop-Process -Id $procId -Force
        # a venv python.exe is a launcher; its child is the real server
        if ($proc.ParentProcessId) {
            $parent = Get-CimInstance Win32_Process -Filter "ProcessId=$($proc.ParentProcessId)" -ErrorAction SilentlyContinue
            if ($parent -and $parent.Name -like "python*" -and $parent.CommandLine -like "*server.py*") {
                Stop-Process -Id $parent.ProcessId -Force -ErrorAction SilentlyContinue
            }
        }
        Start-Sleep -Milliseconds 500
    }
}

# Scans are read from the parent folder unless BENCH_SCANS says otherwise.
& .\.venv\Scripts\python.exe server.py
