@echo off
title MindBridge Startup
echo ========================================
echo        Starting MindBridge
echo ========================================
echo.

echo Starting Backend Server (Port 3001)...
cd /d "%~dp0server"
start "MindBridge Server" cmd /k "npm install && npm run dev"

echo.
echo Starting Frontend (Port 5173)...
cd /d "%~dp0client"
start "MindBridge Client" cmd /k "npm install && npm run dev"

echo.
echo ========================================
echo Backend:  http://localhost:3001
echo Frontend: http://localhost:5173
echo ========================================
echo.
pause