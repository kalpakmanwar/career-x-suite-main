@echo off
echo Starting CareerX Application...
echo.

echo Starting Backend Server...
start "Backend Server" cmd /k "cd backend && node backend-server.cjs"

echo Waiting for backend to start...
timeout /t 3 /nobreak > nul

echo Starting Frontend Server...
start "Frontend Server" cmd /k "npm run dev"

echo.
echo Both servers are starting...
echo Frontend will be available at: http://localhost:8080
echo Backend API will be available at: http://localhost:3001
echo.
echo Press any key to exit...
pause > nul
