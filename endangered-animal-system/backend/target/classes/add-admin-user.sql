-- 添加 admin 用户到 user 表
USE endangered_animal;

-- 插入 admin 用户
INSERT INTO user (username, password, nickname, interests) 
VALUES ('admin', 'admin123', '系统管理员', '濒危动物保护,系统管理');

SELECT '管理员用户添加成功！' AS message;
SELECT * FROM user WHERE username = 'admin';
