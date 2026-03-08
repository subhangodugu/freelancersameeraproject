@echo off
set "PY=C:\Users\subhan godugu\AppData\Local\Programs\Python\Python313\python.exe"

echo Initializing project...
"%PY%" -m django startproject config .

echo Creating apps...
"%PY%" manage.py startapp users
"%PY%" manage.py startapp freelancer
"%PY%" manage.py startapp recruiter
"%PY%" manage.py startapp jobs
"%PY%" manage.py startapp applications
"%PY%" manage.py startapp notifications

if not exist apps mkdir apps
move users apps\
move freelancer apps\
move recruiter apps\
move jobs apps\
move applications apps\
move notifications apps\

if not exist core mkdir core
type nul > core\permissions.py
type nul > core\utils.py
type nul > core\constants.py
type nul > .env
type nul > requirements.txt
