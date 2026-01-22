@echo off
cd /d %~dp0
echo Starting Manga Reader Server...
echo.
echo Access from tablet at: http://YOUR_COMPUTER_IP:5000
echo Press Ctrl+C to stop the server
echo.
poetry run python app.py
pause
