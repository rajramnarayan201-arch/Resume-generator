@echo off
title ResumeCraft Server
cd /d "%~dp0"
echo Starting ResumeCraft on http://localhost:3456 ...
start "" "http://localhost:3456"
node server.js
pause
