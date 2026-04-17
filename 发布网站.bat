@echo off
chcp 65001 >nul 2>&1
title 一键发布网站
cd /d "%~dp0"
python build.py
echo.
pause
