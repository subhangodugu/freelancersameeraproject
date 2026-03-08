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

"!PYPATH!" -m pip install django djangorestframework mysqlclient django-cors-headers python-dotenv
"!PYPATH!" manage.py makemigrations users jobs applications
"!PYPATH!" manage.py migrate
