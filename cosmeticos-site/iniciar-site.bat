@echo off
echo ========================================
echo    Beleza & Bolso - Servidor Local
echo ========================================
echo.
echo Iniciando servidor em http://localhost:8000
echo.
echo Pressione CTRL+C para parar o servidor.
echo ========================================
echo.
cd /d "%~dp0"
start http://localhost:8000
python -m http.server 8000
