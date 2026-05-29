@echo off
chcp 65001
echo ========================================
echo 濒危动物保护系统 - 后端服务启动
echo ========================================
echo.
echo 正在启动后端服务...
echo 请确保MySQL数据库已启动并创建了endangered_animal数据库
echo.
cd backend
java -jar target/animal-protection-1.0.0.jar
pause
