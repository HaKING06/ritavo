@echo off
cd /d "%~dp0"
for /f "tokens=*" %%i in ('"%ProgramFiles(x86)%\Microsoft Visual Studio\Installer\vswhere.exe" -latest -property installationPath') do set VS=%%i
if not defined VS set VS=%ProgramFiles%\Microsoft Visual Studio\2022\Community
call "%VS%\Common7\Tools\VsDevCmd.bat" -arch=x64 >nul || exit /b 1
rc /nologo app.rc || exit /b 1
set "EXTRA="
if /I "%~1"=="test" set "EXTRA=/DRITAVO_TEST"
cl %EXTRA% /nologo /utf-8 /std:c++20 /EHsc /O2 /MT /guard:cf /sdl /DUNICODE /D_UNICODE main.cpp app.res /link /GUARD:CF /DYNAMICBASE /NXCOMPAT /HIGHENTROPYVA /CETCOMPAT /SUBSYSTEM:WINDOWS /OUT:Ritavo.exe user32.lib gdiplus.lib gdi32.lib shell32.lib comdlg32.lib dwmapi.lib ole32.lib
