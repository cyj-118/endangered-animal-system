# 濒危动物保护系统

## 📖 项目简介
濒危动物保护系统是一个集动物信息管理、社区互动、个性化推荐于一体的综合平台，旨在提高公众对濒危动物的认知和保护意识。

## ✨ 核心功能

### 👨‍💼 管理员功能
- ✅ 动物信息维护（录入特征、演化历史、同步IUCN红色名录）
- ✅ 用户行为审核（监管动态、评论、聊天内容）
- ✅ 数据管理（添加、编辑、删除动物信息）

### 👤 用户功能
- ✅ 注册/登录账号（个人信息管理）
- ✅ 查询动物信息（关键词搜索、详情查看）
- ✅ 社区互动（发送消息、添加好友、分享动态）
- ✅ 收藏动物内容（快速查阅收藏夹）
- 🔄 接收个性化推荐（基于浏览历史和兴趣）
- 🔄 提交反馈建议（功能优化、问题反馈）

> ✅ 已实现 | 🔄 待完善

## 🛠️ 技术栈
- **后端**：Spring Boot 2.7.14 + MyBatis + MySQL 8.0
- **前端**：HTML5 + CSS3 + JavaScript (原生)
- **构建工具**：Maven 3.9+
- **开发环境**：JDK 1.8+

## 🚀 快速开始

### 环境要求
- JDK 1.8 或更高版本
- Maven 3.6+
- MySQL 8.0+
- 现代浏览器（Chrome/Firefox/Edge）

### 启动步骤

1️⃣ **克隆项目**
```bash
git clone <repository-url>
cd endangered-animal-system
```

2️⃣ **配置数据库**
```sql
CREATE DATABASE endangered_animal DEFAULT CHARACTER SET utf8mb4;
```
然后执行 `backend/src/main/resources/schema.sql`

3️⃣ **修改配置**
编辑 `backend/src/main/resources/application.yml`，修改数据库密码

4️⃣ **启动后端**
```bash
# 方式1：使用启动脚本
双击 启动后端.bat

# 方式2：使用Maven
cd backend
mvn spring-boot:run
```

5️⃣ **启动前端**
```bash
# 方式1：使用启动脚本
双击 启动前端.bat

# 方式2：直接打开
用浏览器打开 frontend/index.html
```

6️⃣ **访问系统**
- 统一登录页：http://localhost:8000/login.html
- 用户注册页：http://localhost:8000/register.html
- 用户主页：http://localhost:8000/index.html
- 管理后台：http://localhost:8000/admin.html

> 💡 提示：新版本已整合登录页面，用户和管理员可在同一页面通过选项卡切换登录

详细说明请查看 [快速开始.md](快速开始.md)

## 📁 项目结构
```
endangered-animal-system/
├── backend/                          # 后端项目
│   ├── src/main/java/
│   │   └── com/endangered/animal/
│   │       ├── controller/           # 控制器层
│   │       ├── entity/               # 实体类
│   │       ├── mapper/               # 数据访问层
│   │       └── common/               # 公共类
│   ├── src/main/resources/
│   │   ├── application.yml           # 配置文件
│   │   └── schema.sql                # 数据库脚本
│   └── pom.xml                       # Maven配置
├── frontend/                         # 前端项目
│   ├── login.html                    # 统一登录页面
│   ├── register.html                 # 用户注册页面
│   ├── index.html                    # 用户端主页
│   ├── admin.html                    # 管理员页面
│   ├── admin-login.html              # 管理员登录（已废弃）
│   ├── css/style.css                 # 样式文件
│   └── js/                           # JavaScript文件
├── docs/                             # 文档目录
│   ├── 系统设计文档.md
│   ├── ER图说明.md
│   ├── API接口文档.md
│   └── 部署说明.md
├── 快速开始.md                       # 快速开始指南
├── 启动后端.bat                      # 后端启动脚本
├── 启动前端.bat                      # 前端启动脚本
└── 启动系统.bat                      # 一键启动脚本（新）
```

## 📊 数据库设计

系统包含9张核心数据表：
- `user` - 用户表
- `admin` - 管理员表
- `animal` - 动物信息表
- `friend_relation` - 好友关系表
- `chat_record` - 聊天记录表
- `post` - 动态表
- `comment` - 评论表
- `favorite` - 收藏表
- `feedback` - 反馈表

详细ER图说明请查看 [docs/ER图说明.md](docs/ER图说明.md)

## 🔌 API接口

系统提供RESTful API接口：
- `/api/user/*` - 用户管理
- `/api/animal/*` - 动物信息
- `/api/post/*` - 社区动态
- `/api/friend/*` - 好友管理

详细接口文档请查看 [docs/API接口文档.md](docs/API接口文档.md)

## 📚 文档说明

- [系统设计文档](docs/系统设计文档.md) - 系统架构和功能设计
- [ER图说明](docs/ER图说明.md) - 数据库设计详解
- [API接口文档](docs/API接口文档.md) - 接口使用说明
- [部署说明](docs/部署说明.md) - 生产环境部署指南
- [功能测试清单](docs/功能测试清单.md) - 测试用例清单

## 🎯 功能演示

### 用户端流程
1. **注册登录** → 访问 login.html → 选择"用户登录"选项卡 → 点击"立即注册" → 填写信息 → 登录系统
2. **动物信息查询** → 搜索关键词 → 查看详情 → 收藏动物
3. **社区互动** → 发布动态 → 点赞评论
4. **好友管理** → 搜索用户 → 添加好友 → 聊天互动

### 管理员端流程
1. **管理员登录** → 访问 login.html → 选择"管理员登录"选项卡 → 输入管理员账号密码
2. **动物管理** → 添加动物 → 编辑信息 → 删除动物
3. **内容审核** → 查看用户动态 → 审核评论

## ⚠️ 注意事项

1. 首次运行需要先创建数据库并执行SQL脚本
2. 确保MySQL服务已启动
3. 后端默认端口8080，前端默认端口8000
4. 生产环境建议使用HTTPS和密码加密

## 🔧 开发计划

- [ ] 实现实时聊天功能（WebSocket）
- [ ] 完善个性化推荐算法
- [ ] 添加图片上传功能
- [ ] 实现评论功能
- [ ] 添加数据统计分析
- [ ] 移动端适配

## 📄 许可证

本项目仅供学习交流使用

## 👥 贡献

欢迎提交Issue和Pull Request

---

**编译状态**: ✅ 编译成功  
**最后更新**: 2024-12-04
