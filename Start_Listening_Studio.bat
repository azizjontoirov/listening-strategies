@echo off
title Listening Strategies - Acoustic Lab Server
echo.
echo ============================================================
echo   Listening Strategies :: Acoustic Lab (Local Studio Server)
echo ============================================================
echo.
cd /d "%~dp0"
start "" "http://127.0.0.1:8765"
where python >nul 2>nul
if %errorlevel%==0 (
  python -m http.server 8765 --bind 127.0.0.1
) else (
  "%LOCALAPPDATA%\Python\pythoncore-3.14-64\python.exe" -m http.server 8765 --bind 127.0.0.1
)
pause
