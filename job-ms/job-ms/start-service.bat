@echo off
echo ========================================
echo Job Microservice Startup Script
echo ========================================
echo.

REM Check if Maven is installed
where mvn >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Maven is not installed or not in PATH
    echo Please install Maven and try again
    pause
    exit /b 1
)

echo [1/3] Checking MySQL connection...
echo.

REM Check if MySQL is running (optional)
netstat -an | find "3306" >nul
if %ERRORLEVEL% NEQ 0 (
    echo WARNING: MySQL might not be running on port 3306
    echo Please ensure MySQL is running and jobdb database exists
    echo.
    echo Press any key to continue anyway or Ctrl+C to cancel...
    pause >nul
)

echo [2/3] Building the application...
echo.
call mvn clean package -DskipTests
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Build failed
    pause
    exit /b 1
)

echo.
echo [3/3] Starting Job Microservice...
echo.
echo Service will start on http://localhost:8082
echo Press Ctrl+C to stop the service
echo.
echo ========================================
echo.

java -jar target\job-microservice-0.0.1-SNAPSHOT.jar

pause
