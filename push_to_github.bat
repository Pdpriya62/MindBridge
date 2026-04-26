@echo off
cd /d C:\Users\PRIYADARSHINI\Desktop\Therapist

echo Configuring Git...
git config --global user.email "priyadarshingct@gmail.com"
git config --global user.name "Priyadarshini"

echo Adding files...
git add .

echo Committing...
git commit -m "MindBridge - Therapist-Patient Management System"

echo Setting remote...
git remote add origin https://github.com/Pdpriya62/MindBridge.git

echo Pushing to GitHub...
git push -u origin master

echo Done!
pause