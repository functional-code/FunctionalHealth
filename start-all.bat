@echo off
title FunctionalWealth — Starting All Services
color 0A

echo.
echo =====================================================
echo   FunctionalWealth — AI Accessibility Hub
echo   Starting all services...
echo =====================================================
echo.

REM --- Login + Dashboard static server (port 3000) ---
echo [0/3] Starting Login page server on http://localhost:3000 ...
start "Login Dashboard - Port 3000" cmd /k "cd /d "%~dp0Loginpage and dashboard" && npx -y serve -l 3000 ."

REM --- Service 01: FunctionalAccess (port 5173) ---
echo [1/3] Starting FunctionalAccess on http://localhost:5173 ...
start "FunctionalAccess - Port 5173" cmd /k "cd /d "%~dp0functionalAccess\functional-access-web" && npm run dev"

REM --- Service 02: Aurora AI Chatbot (port 5174) ---
echo [2/3] Starting Aurora (AI Chatbot) on http://localhost:5174 ...
start "Aurora AI Chatbot - Port 5174" cmd /k "cd /d "%~dp0AI chatbot" && npm run dev"

REM --- Service 03: FunctionalDetect (port 5175) ---
echo [3/4] Starting FunctionalDetect on http://localhost:5175 ...
start "FunctionalDetect - Port 5175" cmd /k "cd /d "%~dp0FunctionalDetect" && npm run dev"

REM --- Service 04: FunctionalAccess API (port 8000) ---
echo [4/4] Starting FunctionalAccess API on http://localhost:8000 ...
start "FunctionalAccess API - Port 8000" cmd /k "cd /d "%~dp0functionalAccess\functional-access-api" && .\venv\Scripts\python.exe -m uvicorn main:app --reload --port 8000"

echo.
echo Waiting 5 seconds for all servers to be ready...
timeout /t 5 /nobreak >nul

REM --- Open login page on localhost ---
echo Opening login page at http://localhost:3000 ...
start "" "http://localhost:3000"

echo.
echo =====================================================
echo   Services running:
echo   Login + Dashboard    : http://localhost:3000
echo   FunctionalAccess     : http://localhost:5173
echo   Aurora Chatbot       : http://localhost:5174
echo   FunctionalDetect     : http://localhost:5175
echo =====================================================
echo.
echo Close each CMD window to stop its service.
pause
