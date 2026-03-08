@echo off
set "VENV_PYTHON=C:\Users\subhan godugu\venv\Scripts\python.exe"
if exist "%VENV_PYTHON%" (
    echo [INFO] Found venv Python at "%VENV_PYTHON%"
    "%VENV_PYTHON%" -m pip install django djangorestframework mysqlclient django-cors-headers python-dotenv
) else (
    echo [ERROR] Virtual environment Python not found at "%VENV_PYTHON%"
    exit /b 1
)
