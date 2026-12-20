@echo off
if not defined JAVA_HOME set "JAVA_HOME=C:\Program Files\Eclipse Adoptium\jdk-21.0.13.10002-hotspot"
if not exist "%JAVA_HOME%\bin\java.exe" (
  for /d %%D in ("%ProgramFiles%\Eclipse Adoptium\jdk-21*") do if exist "%%~fD\bin\java.exe" set "JAVA_HOME=%%~fD"
)
if not defined ANDROID_HOME if defined ANDROID_SDK_ROOT set "ANDROID_HOME=%ANDROID_SDK_ROOT%"
if not defined ANDROID_HOME set "ANDROID_HOME=%LOCALAPPDATA%\Android\Sdk"
set "ANDROID_SDK_ROOT=%ANDROID_HOME%"
set "PATH=%JAVA_HOME%\bin;%ANDROID_HOME%\platform-tools;%PATH%"
if not exist "%JAVA_HOME%\bin\java.exe" (echo JDK 21 not found. & exit /b 1)
if not exist "%ANDROID_HOME%\platforms\android-36\android.jar" (echo Android SDK 36 not found. & exit /b 1)
if not exist "%ANDROID_HOME%\build-tools\36.0.0\aapt2.exe" (echo Build tools 36.0.0 not found. & exit /b 1)
where node >nul 2>&1 || exit /b 1
where npm >nul 2>&1 || exit /b 1
exit /b 0
