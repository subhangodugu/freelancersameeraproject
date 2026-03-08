@echo off
setlocal enabledelayedexpansion
set "PYPATH="
for /d %%i in ("C:\Users\subhan*") do (
    if exist "%%i\AppData\Local\Programs\Python\Python313\python.exe" (
        set "PYPATH=%%i\AppData\Local\Programs\Python\Python313\python.exe"
    )
)

if not defined PYPATH (
    echo Python not found!
    exit /b 1
)

echo Using Python at: "!PYPATH!"

"!PYPATH!" -m django startproject config .
"!PYPATH!" manage.py startapp users
"!PYPATH!" manage.py startapp freelancer
"!PYPATH!" manage.py startapp recruiter
"!PYPATH!" manage.py startapp jobs
"!PYPATH!" manage.py startapp applications
"!PYPATH!" manage.py startapp notifications

if not exist apps mkdir apps
move users apps\
move freelancer apps\
move recruiter apps\
move jobs apps\
move applications apps\
move notifications apps\

if not exist core mkdir core
echo . > core\permissions.py
echo . > core\utils.py
echo . > core\constants.py
echo . > .env
echo . > requirements.txt
