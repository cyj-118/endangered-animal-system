@echo off
chcp 65001
echo ========================================
echo 濒危动物保护系统 - 前端服务启动
echo ========================================
echo.
echo 正在启动前端服务...
echo 前端将在 http://localhost:8000 运行
echo.
cd frontend
python -m http.server 8000
pause
