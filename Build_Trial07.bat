@echo off
setlocal
cd /d "%~dp0"
echo 1.28.0 - V132 - versionCode 132
call scripts\env.bat || goto fail
if not exist android\gradlew.bat goto fail
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "scripts\check-original132.ps1" || goto fail
if not exist node_modules\esbuild\package.json goto deps
if not exist node_modules\@capacitor\cli\package.json goto deps
if not exist node_modules\@capacitor\android\package.json goto deps
if not exist node_modules\@capacitor-community\bluetooth-le\package.json goto deps
goto test
:deps
call npm.cmd ci || goto fail
:test
if not exist output\trial07 mkdir output\trial07
node scripts\sync-native-java.mjs || goto fail
call npm.cmd run build || goto fail
call npx.cmd --no-install cap sync android || goto fail
node scripts\sync-native-java.mjs || goto fail
node scripts\verify-build-88.mjs stamp "output\trial07\BUILD_INPUTS_V132.json" || goto fail
call npm.cmd test || goto fail
call npm.cmd run build || goto fail
node scripts\verify-build-88.mjs seal "output\trial07\BUILD_INPUTS_V132.json" || goto fail
call npx.cmd --no-install cap sync android || goto fail
pushd android
call gradlew.bat assembleDebug -PmjVaultLab=false -PmjVaultAuthLab=false
set "BUILD_RESULT=%ERRORLEVEL%"
popd
if not "%BUILD_RESULT%"=="0" goto fail
set "APK=android\app\build\outputs\apk\debug\app-debug.apk"
if not exist "%APK%" goto fail
set "BT=%ANDROID_HOME%\build-tools\36.0.0"
call "%BT%\apksigner.bat" verify --verbose --print-certs "%APK%" > "%TEMP%\mj_trial07_v132_signer.txt" || goto fail
findstr /I /C:"d74868f7242a1fdb915eb672bd4fc196bbf9f73cd49ad73fdbfdeb57d90c6023" "%TEMP%\mj_trial07_v132_signer.txt" >nul || goto fail
"%BT%\aapt2.exe" dump badging "%APK%" > "%TEMP%\mj_trial07_v132_badging.txt" || goto fail
findstr /C:"versionCode='132'" "%TEMP%\mj_trial07_v132_badging.txt" >nul || goto fail
findstr /C:"name='com.qneruck.momentjournal'" "%TEMP%\mj_trial07_v132_badging.txt" >nul || goto fail
findstr /C:"versionName='1.28.0'" "%TEMP%\mj_trial07_v132_badging.txt" >nul || goto fail
node scripts\release-policy.mjs "%TEMP%\mj_trial07_v132_badging.txt" "%TEMP%\mj_trial07_v132_signer.txt" || goto fail
node scripts\verify-build-88.mjs verify "output\trial07\BUILD_INPUTS_V132.json" "%APK%" "output\trial07\BUILD_GATE_V132.json" || goto fail
if not exist output\trial07 mkdir output\trial07
copy /y "%APK%" "output\trial07\MomentJournal-1.28.0-V132.apk" >nul || goto fail
copy /y "%TEMP%\mj_trial07_v132_badging.txt" "output\trial07\APK_INFO_V132.txt" >nul || goto fail
certutil -hashfile "output\trial07\MomentJournal-1.28.0-V132.apk" SHA256
 echo.
echo APK: %CD%\output\trial07\MomentJournal-1.28.0-V132.apk
echo No device has been modified. Back up your data before installing.
pause
exit /b 0
:fail
echo Build or verification failed. Do not install an older existing APK by mistake.
echo Copy the first error message for review.
pause
exit /b 1
