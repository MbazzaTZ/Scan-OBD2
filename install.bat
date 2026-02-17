@echo off
REM OBD2 Scanner App - Windows Installation Script

echo ========================================
echo OBD2 Scanner App - Installation Script
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo Error: Node.js is not installed
    echo Download from: https://nodejs.org/
    pause
    exit /b 1
)

echo Node.js version:
node --version
echo npm version:
npm --version
echo.

REM Check if package.json exists
if not exist package.json (
    echo Error: package.json not found
    echo Please run this script from the OBD2App directory
    pause
    exit /b 1
)

echo Installing dependencies...
call npm install

if %errorlevel% equ 0 (
    echo Dependencies installed successfully
) else (
    echo Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo ========================================
echo Installation Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Connect your Android device via USB
echo 2. Run: npm run android
echo.
echo For more information, see SETUP_GUIDE.md
echo.
pause
