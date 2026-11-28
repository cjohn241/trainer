@echo off
rem tv-test.bat - a 90-second test for the live strength workout.
rem The TV should play Mara's voice every 12 seconds and loop a real goblet squat demo.
rem Upload tv-test.html to GitHub first, then wait a minute before running this.
cd /d "%~dp0"
python cast_mara.py tvtest
pause
