@echo off
title FunctionalCare — Starting Services
color 0A

echo.
echo =====================================================
echo   FunctionalCare — Unified Platform
echo   Starting services...
echo =====================================================
echo.

REM --- Unified Frontend ---
echo [1/2] Starting Unified Frontend on http://localhost:5173 ...
start "Frontend - Port 5173" cmd /k "cd /d "%~dp0frontend" && npm run dev"

REM --- FunctionalAccess API (Backend) ---
echo [2/2] Starting API Backend on http://localhost:8000 ...
start "Backend API - Port 8000" cmd /k "cd /d "%~dp0functionalAccess\functional-access-api" && ..\.venv\Scripts\python.exe -m uvicorn main:app --reload --port 8000"

echo.
echo Waiting 5 seconds for servers to be ready...
timeout /t 5 /nobreak >nul

REM --- Open frontend ---
echo Opening http://localhost:5173 ...
start "" "http://localhost:5173"

echo.
echo =====================================================
echo   Services running:
echo   Unified Frontend : http://localhost:5173
echo   Backend API      : http://localhost:8000
echo =====================================================
echo.
echo Close each CMD window to stop its service.
pause
