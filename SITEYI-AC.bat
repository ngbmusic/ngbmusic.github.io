@echo off
title NGB Music Sitesi
cd /d "%~dp0"
echo NGB Music sitesi baslatiliyor: http://127.0.0.1:8765
echo Kapatmak icin bu pencereyi kapatin.
ping 127.0.0.1 -n 2 >nul
start "" http://127.0.0.1:8765
where python >nul 2>&1
if %ERRORLEVEL%==0 (
  python -m http.server 8765 --bind 127.0.0.1
) else (
  py -m http.server 8765 --bind 127.0.0.1
)
pause
