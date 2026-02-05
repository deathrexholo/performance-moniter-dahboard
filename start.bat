@echo off
echo Starting Performance Dashboard...
echo.

REM Check if node_modules exists
if not exist "node_modules\" (
    echo Installing dashboard dependencies...
    call npm install
)

if not exist "server\node_modules\" (
    echo Installing server dependencies...
    cd server
    call npm install
    cd ..
)

echo.
echo Dependencies installed!
echo.
echo Starting services...
echo.

REM Start server
start "Metrics Server" cmd /k "cd server && npm start"

REM Wait a bit
timeout /t 2 /nobreak >nul

REM Start dashboard
start "Dashboard" cmd /k "npm run dev"

REM Wait a bit
timeout /t 2 /nobreak >nul

REM Start mock data
start "Mock Data" cmd /k "cd server && node mock-data.js"

echo.
echo All services started!
echo.
echo Dashboard: http://localhost:3001
echo Server: http://localhost:3000
echo.
echo Close the terminal windows to stop services
echo.
pause
