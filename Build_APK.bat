@echo off
setlocal
cd /d "%~dp0"
call Build_Trial07.bat
if errorlevel 1 exit /b 1
copy /y "output\trial07\MomentJournal-Trial08-B03-v102.apk" "output\MomentJournal_V1.26.0-alpha.8.fix.3-v102-debug.apk" >nul || exit /b 1
exit /b 0
