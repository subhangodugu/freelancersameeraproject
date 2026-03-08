@echo off
set "PY=C:\Users\subhan godugu\AppData\Local\Programs\Python\Python313\python.exe"

if not exist apps mkdir apps
if not exist core mkdir core

for %%i in (users freelancer recruiter jobs applications notifications) do (
    if not exist apps\%%i mkdir apps\%%i
    "%PY%" manage.py startapp %%i apps/%%i
)

echo. > core\permissions.py
echo. > core\utils.py
echo. > core\constants.py
echo. > .env
echo. > requirements.txt
