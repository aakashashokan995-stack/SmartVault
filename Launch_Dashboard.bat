@echo off
echo Starting Anti-Gravity AI Wealth Engine...
echo.
echo [1/2] Starting local web server on port 8000...
start /b py -m http.server 8000
timeout /t 2 >nul
echo [2/2] Opening Chrome...
start chrome "http://localhost:8000"
echo.
echo Dashboard is running at http://localhost:8000
echo Close this window to stop the server if needed (though it runs in background).
pause
