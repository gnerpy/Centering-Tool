@echo off
rem Double-click to start the Centering Bench and open it in your browser.
rem Keep this window open while you use it; closing it stops the server.
rem If an older copy is already running, run.ps1 replaces it with this one.
title Centering Bench
cd /d "%~dp0"
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0run.ps1" %*
echo.
echo The Centering Bench has stopped. If that was unexpected, the reason is above.
pause
