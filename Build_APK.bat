@echo off
setlocal
cd /d "%~dp0"
call Build_Trial07.bat
if errorlevel 1 exit /b 1
copy /y "output\trial07\MomentJournal-1.27.0-V124.apk" "output\MomentJournal-1.27.0-V124.apk" >nul || exit /b 1
exit /b 0
