@echo off
title MindBridge Database Setup
echo ========================================
echo     Setting up MindBridge Database
echo ========================================
echo.

echo Loading schema...
mysql -u root mindbridge_db < "%~dp0database\schema.sql"
if %errorlevel% neq 0 (
    echo Creating database first...
    mysql -u root < "%~dp0database\schema.sql"
)

echo.
echo Loading seed data...
mysql -u root mindbridge_db < "%~dp0database\seed.sql"

echo.
echo ========================================
echo Database setup complete!
echo ========================================
pause