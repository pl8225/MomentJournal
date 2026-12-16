@echo off
setlocal
cd /d "%~dp0"
call Build_Trial07.bat
if errorlevel 1 exit /b 1
copy /y "output\trial07\MomentJournal-Trial07-B40-v93.apk" "output\MomentJournal_V1.26.0-alpha.7.fix.40-v93-debug.apk" >nul || exit /b 1
exit /b 0
