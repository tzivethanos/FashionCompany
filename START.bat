@echo off
title FAShiON Website
color 0A
echo.
echo  ================================================
echo   FAShiON Lefkimmi - Starting website...
echo  ================================================
echo.

cd /d "C:\Users\tzive\Desktop\FASHION"

:: Ξεκίνα τον server στο background
start "" "C:\Program Files\nodejs\node.exe" "C:\Users\tzive\Desktop\FASHION\node_modules\next\dist\bin\next" dev

echo  Παρακαλω περιμενε 5 δευτερολεπτα...
timeout /t 5 /nobreak >nul

:: Ανοιξε τον browser αυτοματα
start "" "http://localhost:3000"

echo.
echo  Η σελιδα ανοιξε στον browser σου!
echo  Αν δεν ανοιξε, παε χειροκινητα στο: http://localhost:3000
echo.
echo  Για να σταματησεις τον server, κλεισε αυτο το παραθυρο.
echo.
pause
