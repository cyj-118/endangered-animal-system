@echo off
echo ========================================
echo   濒危动物保护系统 - 启动脚本
echo ========================================
echo.
echo 正在启动系统...
echo.

REM 启动登录页面
start http://localhost:8080/login.html

echo 系统已启动！
echo 登录页面: http://localhost:8080/login.html
echo 用户主页: http://localhost:8080/index.html
echo 管理后台: http://localhost:8080/admin.html
echo.
echo 请在浏览器中访问登录页面
pause
