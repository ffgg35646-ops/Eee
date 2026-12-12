@echo off
setlocal
set "ARCH=ia32"
if /i "%PROCESSOR_ARCHITECTURE%"=="AMD64" set "ARCH=x64"
if defined PROCESSOR_ARCHITEW6432 set "ARCH=x64"
if exist "%~dp0EEE-Clothing-Portable-1.0.0-%ARCH%.exe" (
  start "" "%~dp0EEE-Clothing-Portable-1.0.0-%ARCH%.exe"
  exit /b 0
)
start "" "%~dp0index.html"
exit /b 0
