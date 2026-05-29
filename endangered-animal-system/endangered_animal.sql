/*
 Navicat Premium Data Transfer

 Source Server         : shang-local
 Source Server Type    : MySQL
 Source Server Version : 80041
 Source Host           : localhost:3306
 Source Schema         : endangered_animal

 Target Server Type    : MySQL
 Target Server Version : 80041
 File Encoding         : 65001

 Date: 04/12/2025 20:50:43
*/

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ----------------------------
-- Table structure for admin
-- ----------------------------
DROP TABLE IF EXISTS `admin`;
CREATE TABLE `admin`  (
  `admin_id` bigint NOT NULL AUTO_INCREMENT COMMENT '管理员ID',
  `username` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '用户名',
  `password` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '密码',
  `role` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT 'ADMIN' COMMENT '角色',
  `create_time` datetime NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`admin_id`) USING BTREE,
  UNIQUE INDEX `username`(`username`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = '管理员表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of admin
-- ----------------------------
INSERT INTO `admin` VALUES (1, 'admin', 'admin123', 'ADMIN', '2025-12-04 09:50:01');

-- ----------------------------
-- Table structure for animal
-- ----------------------------
DROP TABLE IF EXISTS `animal`;
CREATE TABLE `animal`  (
  `animal_id` bigint NOT NULL AUTO_INCREMENT COMMENT '动物ID',
  `name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '物种名称',
  `scientific_name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '学名',
  `characteristics` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '特征描述',
  `evolution_history` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '演化历史',
  `endangered_level` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '濒危等级',
  `habitat` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '栖息地',
  `image_url` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '图片URL',
  `create_time` datetime NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`animal_id`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = '动物信息表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of animal
-- ----------------------------
INSERT INTO `animal` VALUES (1, '大熊猫', 'Ailuropoda melanoleuca', '体型肥硕似熊，头圆尾短，黑白相间，以竹子为主食。体重80-120公斤，善于爬树。', '大熊猫已在地球上生存了至少800万年，被誉为活化石和中国国宝。', '易危', '中国四川、陕西、甘肃的山区竹林', 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=400', '2025-12-04 09:50:21', '2025-12-04 10:45:17');
INSERT INTO `animal` VALUES (2, '华南虎', 'Panthera tigris amoyensis', '体型较小，毛色鲜艳，条纹较窄，是中国特有虎亚种。体长约2.5米，体重130-175公斤。', '华南虎是中国特有虎亚种，曾广泛分布于华南地区，现已极度濒危。', '极危', '中国南方山地森林', 'https://images.unsplash.com/photo-1615963244664-5b845b2025ee?w=400', '2025-12-04 09:50:21', '2025-12-04 10:45:17');
INSERT INTO `animal` VALUES (3, '朱鹮', 'Nipponia nippon', '羽毛白色，头部裸露红色皮肤，嘴细长向下弯曲。体长约80厘米，翼展约140厘米。', '朱鹮曾广泛分布于东亚地区，20世纪一度濒临灭绝，经保护后数量有所恢复。', '濒危', '中国陕西、河南的湿地和稻田', 'https://images.unsplash.com/photo-1444464666168-49d633b86797?w=400', '2025-12-04 09:50:21', '2025-12-04 10:45:17');
INSERT INTO `animal` VALUES (4, '扬子鳄', 'Alligator sinensis', '体型较小的鳄鱼，背部有骨质鳞片，是中国特有物种。体长1.5-2米，性情温和。', '扬子鳄是世界上最小的鳄鱼之一，已存在2亿多年，是中国特有的古老物种。', '极危', '中国长江流域的河流和湖泊', 'https://images.unsplash.com/photo-1562815582-c8e6b4f4e8b1?w=400', '2025-12-04 09:50:21', '2025-12-04 10:45:17');
INSERT INTO `animal` VALUES (5, '金丝猴', 'Rhinopithecus roxellana', '毛色金黄，鼻孔朝天，生活在高海拔森林。体长约70厘米，尾长与体长相当。', '金丝猴是中国特有的珍稀灵长类动物，适应高海拔寒冷环境。', '濒危', '中国四川、陕西、甘肃的高山森林', 'https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?w=400', '2025-12-04 09:50:21', '2025-12-04 10:45:18');
INSERT INTO `animal` VALUES (6, '藏羚羊', 'Pantholops hodgsonii', '体型优美，角细长，生活在高原。雄性有角，体重可达45公斤。', '藏羚羊是青藏高原特有物种，因其绒毛珍贵曾遭大量猎杀。', '近危', '青藏高原海拔4000-5000米的草原', 'https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?w=400', '2025-12-04 09:50:21', '2025-12-04 10:45:18');
INSERT INTO `animal` VALUES (7, '中华白海豚', 'Sousa chinensis', '体色粉红或灰白，背鳍低矮，生活在近海。体长2-3米，性情温和。', '中华白海豚是近岸海豚，因栖息地破坏和污染面临威胁。', '易危', '中国南海、东海的河口和近海', 'https://images.unsplash.com/photo-1570481662006-a3a1374699e8?w=400', '2025-12-04 09:50:21', '2025-12-04 10:45:18');
INSERT INTO `animal` VALUES (8, '雪豹', 'Panthera uncia', '毛色灰白带黑斑，尾巴粗长，适应高山环境。体重35-55公斤，独居动物。', '雪豹是高山生态系统的顶级捕食者，分布于中亚高山地区。', '易危', '青藏高原及周边高山地区', 'https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?w=400', '2025-12-04 09:50:21', '2025-12-04 10:45:18');
INSERT INTO `animal` VALUES (9, '黑颈鹤', 'Grus nigricollis', '颈部黑色，体羽灰白，是唯一生活在高原的鹤类。体高约130厘米。', '黑颈鹤是世界上唯一生活在高原的鹤类，主要分布在青藏高原。', '易危', '青藏高原的湿地和草甸', 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400', '2025-12-04 09:50:21', '2025-12-04 10:45:18');
INSERT INTO `animal` VALUES (10, '穿山甲', 'Manis pentadactyla', '全身覆盖鳞片，以蚂蚁和白蚁为食。体长40-60厘米，夜行性动物。', '穿山甲是唯一有鳞片的哺乳动物，因鳞片被用于传统医药而遭大量捕杀。', '极危', '中国南方的森林和灌丛', 'https://images.unsplash.com/photo-1535083783855-76ae62b2914e?w=400', '2025-12-04 09:50:21', '2025-12-04 10:45:18');

-- ----------------------------
-- Table structure for browse_history
-- ----------------------------
DROP TABLE IF EXISTS `browse_history`;
CREATE TABLE `browse_history`  (
  `history_id` bigint NOT NULL AUTO_INCREMENT COMMENT '历史ID',
  `user_id` bigint NOT NULL COMMENT '用户ID',
  `animal_id` bigint NOT NULL COMMENT '动物ID',
  `browse_time` datetime NULL DEFAULT CURRENT_TIMESTAMP COMMENT '浏览时间',
  PRIMARY KEY (`history_id`) USING BTREE,
  INDEX `user_id`(`user_id`) USING BTREE,
  INDEX `animal_id`(`animal_id`) USING BTREE,
  CONSTRAINT `browse_history_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `user` (`user_id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `browse_history_ibfk_2` FOREIGN KEY (`animal_id`) REFERENCES `animal` (`animal_id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = '浏览历史表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of browse_history
-- ----------------------------
INSERT INTO `browse_history` VALUES (1, 1, 1, '2025-12-04 09:51:23');
INSERT INTO `browse_history` VALUES (2, 1, 2, '2025-12-04 09:51:23');
INSERT INTO `browse_history` VALUES (3, 1, 3, '2025-12-04 09:51:23');
INSERT INTO `browse_history` VALUES (4, 2, 1, '2025-12-04 09:51:23');
INSERT INTO `browse_history` VALUES (5, 2, 4, '2025-12-04 09:51:23');
INSERT INTO `browse_history` VALUES (6, 3, 5, '2025-12-04 09:51:23');
INSERT INTO `browse_history` VALUES (7, 3, 6, '2025-12-04 09:51:23');
INSERT INTO `browse_history` VALUES (8, 4, 7, '2025-12-04 09:51:23');
INSERT INTO `browse_history` VALUES (9, 5, 8, '2025-12-04 09:51:23');
INSERT INTO `browse_history` VALUES (10, 5, 9, '2025-12-04 09:51:23');

-- ----------------------------
-- Table structure for chat_record
-- ----------------------------
DROP TABLE IF EXISTS `chat_record`;
CREATE TABLE `chat_record`  (
  `chat_id` bigint NOT NULL AUTO_INCREMENT COMMENT '聊天ID',
  `sender_id` bigint NOT NULL COMMENT '发送者ID',
  `receiver_id` bigint NOT NULL COMMENT '接收者ID',
  `content` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '聊天内容',
  `send_time` datetime NULL DEFAULT CURRENT_TIMESTAMP COMMENT '发送时间',
  PRIMARY KEY (`chat_id`) USING BTREE,
  INDEX `sender_id`(`sender_id`) USING BTREE,
  INDEX `receiver_id`(`receiver_id`) USING BTREE,
  CONSTRAINT `chat_record_ibfk_1` FOREIGN KEY (`sender_id`) REFERENCES `user` (`user_id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `chat_record_ibfk_2` FOREIGN KEY (`receiver_id`) REFERENCES `user` (`user_id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = '聊天记录表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of chat_record
-- ----------------------------
INSERT INTO `chat_record` VALUES (1, 1, 2, '你好，我对大熊猫保护很感兴趣！', '2025-12-04 09:51:51');
INSERT INTO `chat_record` VALUES (2, 2, 1, '我也是！我们可以一起参加保护活动。', '2025-12-04 09:51:51');
INSERT INTO `chat_record` VALUES (3, 1, 3, '最近有什么新的保护项目吗？', '2025-12-04 09:51:51');
INSERT INTO `chat_record` VALUES (4, 3, 1, '有的，下周有一个朱鹮观察活动。', '2025-12-04 09:51:51');
INSERT INTO `chat_record` VALUES (5, 2, 3, '我想了解更多关于华南虎的信息。', '2025-12-04 09:51:51');
INSERT INTO `chat_record` VALUES (6, 3, 2, '我可以分享一些资料给你。', '2025-12-04 09:51:51');
INSERT INTO `chat_record` VALUES (7, 4, 5, '你去过大熊猫基地吗？', '2025-12-04 09:51:51');
INSERT INTO `chat_record` VALUES (8, 5, 4, '去过，非常震撼！推荐你也去看看。', '2025-12-04 09:51:51');
INSERT INTO `chat_record` VALUES (9, 1, 5, '我们建个保护动物的讨论组吧。', '2025-12-04 09:51:51');
INSERT INTO `chat_record` VALUES (10, 5, 1, '好主意！我来组织一下。', '2025-12-04 09:51:51');
INSERT INTO `chat_record` VALUES (11, 1, 2, '你好\n', '2025-12-04 11:16:16');
INSERT INTO `chat_record` VALUES (12, 1, 2, '调查', '2025-12-04 11:16:24');
INSERT INTO `chat_record` VALUES (13, 1, 2, '在干嘛', '2025-12-04 11:21:12');
INSERT INTO `chat_record` VALUES (14, 1, 2, '在干嘛', '2025-12-04 11:21:25');
INSERT INTO `chat_record` VALUES (15, 1, 2, '在干嘛', '2025-12-04 11:21:34');
INSERT INTO `chat_record` VALUES (16, 1, 4, '在干嘛', '2025-12-04 11:24:04');
INSERT INTO `chat_record` VALUES (17, 1, 2, '你好', '2025-12-04 16:51:48');

-- ----------------------------
-- Table structure for comment
-- ----------------------------
DROP TABLE IF EXISTS `comment`;
CREATE TABLE `comment`  (
  `comment_id` bigint NOT NULL AUTO_INCREMENT COMMENT '评论ID',
  `post_id` bigint NOT NULL COMMENT '动态ID',
  `user_id` bigint NOT NULL COMMENT '用户ID',
  `content` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '评论内容',
  `create_time` datetime NULL DEFAULT CURRENT_TIMESTAMP COMMENT '评论时间',
  PRIMARY KEY (`comment_id`) USING BTREE,
  INDEX `post_id`(`post_id`) USING BTREE,
  INDEX `user_id`(`user_id`) USING BTREE,
  CONSTRAINT `comment_ibfk_1` FOREIGN KEY (`post_id`) REFERENCES `post` (`post_id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `comment_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `user` (`user_id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = '评论表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of comment
-- ----------------------------
INSERT INTO `comment` VALUES (11, 2, 1, '是的', '2025-12-04 11:15:09');
INSERT INTO `comment` VALUES (12, 3, 1, '对\n', '2025-12-04 16:51:18');

-- ----------------------------
-- Table structure for content_service
-- ----------------------------
DROP TABLE IF EXISTS `content_service`;
CREATE TABLE `content_service`  (
  `content_id` bigint NOT NULL AUTO_INCREMENT COMMENT '内容ID',
  `animal_id` bigint NULL DEFAULT NULL COMMENT '关联动物ID',
  `resource_type` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '资源类型',
  `resource_link` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '资源链接',
  `create_time` datetime NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`content_id`) USING BTREE,
  INDEX `animal_id`(`animal_id`) USING BTREE,
  CONSTRAINT `content_service_ibfk_1` FOREIGN KEY (`animal_id`) REFERENCES `animal` (`animal_id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = '内容服务表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of content_service
-- ----------------------------
INSERT INTO `content_service` VALUES (1, 1, '视频', 'https://example.com/video/panda-documentary.mp4', '2025-12-04 09:50:21');
INSERT INTO `content_service` VALUES (2, 1, '文章', 'https://example.com/article/panda-conservation', '2025-12-04 09:50:21');
INSERT INTO `content_service` VALUES (3, 2, '视频', 'https://example.com/video/tiger-habitat.mp4', '2025-12-04 09:50:21');
INSERT INTO `content_service` VALUES (4, 3, '图片集', 'https://example.com/gallery/ibis-photos', '2025-12-04 09:50:21');
INSERT INTO `content_service` VALUES (5, 4, '科普文章', 'https://example.com/article/alligator-facts', '2025-12-04 09:50:21');
INSERT INTO `content_service` VALUES (6, 5, '纪录片', 'https://example.com/video/monkey-life.mp4', '2025-12-04 09:50:21');
INSERT INTO `content_service` VALUES (7, 6, '保护报告', 'https://example.com/report/antelope-protection', '2025-12-04 09:50:21');
INSERT INTO `content_service` VALUES (8, 7, '研究论文', 'https://example.com/paper/dolphin-research', '2025-12-04 09:50:21');
INSERT INTO `content_service` VALUES (9, 8, '摄影作品', 'https://example.com/photo/snowleopard-collection', '2025-12-04 09:50:21');
INSERT INTO `content_service` VALUES (10, 9, '观察日志', 'https://example.com/blog/crane-observation', '2025-12-04 09:50:21');
INSERT INTO `content_service` VALUES (11, 1, '视频', 'https://example.com/video/panda-documentary.mp4', '2025-12-04 09:54:42');
INSERT INTO `content_service` VALUES (12, 1, '文章', 'https://example.com/article/panda-conservation', '2025-12-04 09:54:42');
INSERT INTO `content_service` VALUES (13, 2, '视频', 'https://example.com/video/tiger-habitat.mp4', '2025-12-04 09:54:42');
INSERT INTO `content_service` VALUES (14, 3, '图片集', 'https://example.com/gallery/ibis-photos', '2025-12-04 09:54:42');
INSERT INTO `content_service` VALUES (15, 4, '科普文章', 'https://example.com/article/alligator-facts', '2025-12-04 09:54:42');
INSERT INTO `content_service` VALUES (16, 5, '纪录片', 'https://example.com/video/monkey-life.mp4', '2025-12-04 09:54:42');
INSERT INTO `content_service` VALUES (17, 6, '保护报告', 'https://example.com/report/antelope-protection', '2025-12-04 09:54:42');
INSERT INTO `content_service` VALUES (18, 7, '研究论文', 'https://example.com/paper/dolphin-research', '2025-12-04 09:54:42');
INSERT INTO `content_service` VALUES (19, 8, '摄影作品', 'https://example.com/photo/snowleopard-collection', '2025-12-04 09:54:42');
INSERT INTO `content_service` VALUES (20, 9, '观察日志', 'https://example.com/blog/crane-observation', '2025-12-04 09:54:42');

-- ----------------------------
-- Table structure for favorite
-- ----------------------------
DROP TABLE IF EXISTS `favorite`;
CREATE TABLE `favorite`  (
  `favorite_id` bigint NOT NULL AUTO_INCREMENT COMMENT '收藏ID',
  `user_id` bigint NOT NULL COMMENT '用户ID',
  `animal_id` bigint NOT NULL COMMENT '动物ID',
  `create_time` datetime NULL DEFAULT CURRENT_TIMESTAMP COMMENT '收藏时间',
  PRIMARY KEY (`favorite_id`) USING BTREE,
  INDEX `user_id`(`user_id`) USING BTREE,
  INDEX `animal_id`(`animal_id`) USING BTREE,
  CONSTRAINT `favorite_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `user` (`user_id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `favorite_ibfk_2` FOREIGN KEY (`animal_id`) REFERENCES `animal` (`animal_id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = '收藏表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of favorite
-- ----------------------------
INSERT INTO `favorite` VALUES (2, 1, 3, '2025-12-04 09:55:07');
INSERT INTO `favorite` VALUES (3, 1, 5, '2025-12-04 09:55:07');
INSERT INTO `favorite` VALUES (4, 2, 2, '2025-12-04 09:55:07');
INSERT INTO `favorite` VALUES (5, 2, 4, '2025-12-04 09:55:07');
INSERT INTO `favorite` VALUES (6, 3, 1, '2025-12-04 09:55:07');
INSERT INTO `favorite` VALUES (7, 3, 6, '2025-12-04 09:55:07');
INSERT INTO `favorite` VALUES (8, 4, 7, '2025-12-04 09:55:07');
INSERT INTO `favorite` VALUES (9, 4, 8, '2025-12-04 09:55:07');
INSERT INTO `favorite` VALUES (10, 5, 9, '2025-12-04 09:55:07');

-- ----------------------------
-- Table structure for feedback
-- ----------------------------
DROP TABLE IF EXISTS `feedback`;
CREATE TABLE `feedback`  (
  `feedback_id` bigint NOT NULL AUTO_INCREMENT COMMENT '反馈ID',
  `user_id` bigint NOT NULL COMMENT '用户ID',
  `content` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '反馈内容',
  `status` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT 'PENDING' COMMENT '处理状态',
  `create_time` datetime NULL DEFAULT CURRENT_TIMESTAMP COMMENT '提交时间',
  PRIMARY KEY (`feedback_id`) USING BTREE,
  INDEX `user_id`(`user_id`) USING BTREE,
  CONSTRAINT `feedback_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `user` (`user_id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = '反馈表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of feedback
-- ----------------------------
INSERT INTO `feedback` VALUES (1, 1, '希望能增加更多动物的详细信息和保护知识。', 'PROCESSING', '2025-12-04 09:53:35');
INSERT INTO `feedback` VALUES (2, 2, '建议添加动物保护组织的联系方式，方便大家参与。', 'PENDING', '2025-12-04 09:53:35');
INSERT INTO `feedback` VALUES (3, 3, '系统很好用，但搜索功能可以再优化一下。', 'PROCESSING', '2025-12-04 09:53:35');
INSERT INTO `feedback` VALUES (4, 4, '能否增加动物分布地图功能？这样更直观。', 'PENDING', '2025-12-04 09:53:35');
INSERT INTO `feedback` VALUES (5, 5, '建议增加捐款通道，让大家能直接支持保护项目。', 'COMPLETED', '2025-12-04 09:53:35');
INSERT INTO `feedback` VALUES (6, 1, '社区互动功能很棒，希望能增加话题讨论区。', 'PENDING', '2025-12-04 09:53:35');
INSERT INTO `feedback` VALUES (7, 2, '能否添加动物保护法律法规的科普内容？', 'PROCESSING', '2025-12-04 09:53:35');
INSERT INTO `feedback` VALUES (8, 3, '建议增加儿童教育模块，从小培养保护意识。', 'PENDING', '2025-12-04 09:53:35');
INSERT INTO `feedback` VALUES (9, 4, '希望能有更多的保护活动信息发布。', 'COMPLETED', '2025-12-04 09:53:35');
INSERT INTO `feedback` VALUES (10, 5, '系统响应速度很快，用户体验很好！', 'COMPLETED', '2025-12-04 09:53:35');
INSERT INTO `feedback` VALUES (11, 1, '继续努力\n', 'REJECTED', '2025-12-04 16:52:23');

-- ----------------------------
-- Table structure for friend_relation
-- ----------------------------
DROP TABLE IF EXISTS `friend_relation`;
CREATE TABLE `friend_relation`  (
  `relation_id` bigint NOT NULL AUTO_INCREMENT COMMENT '关系ID',
  `sender_id` bigint NOT NULL COMMENT '发送者ID',
  `receiver_id` bigint NOT NULL COMMENT '接收者ID',
  `status` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT 'PENDING' COMMENT '状态：PENDING/ACCEPTED/REJECTED',
  `create_time` datetime NULL DEFAULT CURRENT_TIMESTAMP COMMENT '建立时间',
  PRIMARY KEY (`relation_id`) USING BTREE,
  INDEX `sender_id`(`sender_id`) USING BTREE,
  INDEX `receiver_id`(`receiver_id`) USING BTREE,
  CONSTRAINT `friend_relation_ibfk_1` FOREIGN KEY (`sender_id`) REFERENCES `user` (`user_id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `friend_relation_ibfk_2` FOREIGN KEY (`receiver_id`) REFERENCES `user` (`user_id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = '好友关系表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of friend_relation
-- ----------------------------
INSERT INTO `friend_relation` VALUES (11, 1, 2, 'ACCEPTED', '2025-12-04 09:52:47');
INSERT INTO `friend_relation` VALUES (12, 1, 3, 'ACCEPTED', '2025-12-04 09:52:47');
INSERT INTO `friend_relation` VALUES (13, 2, 3, 'ACCEPTED', '2025-12-04 09:52:47');
INSERT INTO `friend_relation` VALUES (14, 2, 4, 'PENDING', '2025-12-04 09:52:47');
INSERT INTO `friend_relation` VALUES (15, 3, 4, 'ACCEPTED', '2025-12-04 09:52:47');
INSERT INTO `friend_relation` VALUES (16, 3, 5, 'REJECTED', '2025-12-04 09:52:47');
INSERT INTO `friend_relation` VALUES (17, 4, 5, 'ACCEPTED', '2025-12-04 09:52:47');
INSERT INTO `friend_relation` VALUES (18, 5, 1, 'ACCEPTED', '2025-12-04 09:52:47');
INSERT INTO `friend_relation` VALUES (19, 4, 1, 'ACCEPTED', '2025-12-04 09:52:47');
INSERT INTO `friend_relation` VALUES (20, 5, 2, 'ACCEPTED', '2025-12-04 09:52:47');

-- ----------------------------
-- Table structure for post
-- ----------------------------
DROP TABLE IF EXISTS `post`;
CREATE TABLE `post`  (
  `post_id` bigint NOT NULL AUTO_INCREMENT COMMENT '动态ID',
  `user_id` bigint NOT NULL COMMENT '用户ID',
  `content` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL COMMENT '动态内容',
  `images` varchar(1000) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '图片URLs',
  `likes` int NULL DEFAULT 0 COMMENT '点赞数',
  `create_time` datetime NULL DEFAULT CURRENT_TIMESTAMP COMMENT '发布时间',
  PRIMARY KEY (`post_id`) USING BTREE,
  INDEX `user_id`(`user_id`) USING BTREE,
  CONSTRAINT `post_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `user` (`user_id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = '动态表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of post
-- ----------------------------
INSERT INTO `post` VALUES (1, 1, 'weew', NULL, 0, '2025-12-04 10:26:57');
INSERT INTO `post` VALUES (2, 1, '保护动物人人有责', NULL, 0, '2025-12-04 11:14:55');
INSERT INTO `post` VALUES (3, 1, '保护动物', NULL, 1, '2025-12-04 16:50:57');

-- ----------------------------
-- Table structure for user
-- ----------------------------
DROP TABLE IF EXISTS `user`;
CREATE TABLE `user`  (
  `user_id` bigint NOT NULL AUTO_INCREMENT COMMENT '用户ID',
  `username` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '用户名',
  `password` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '密码',
  `nickname` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '昵称',
  `avatar` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '头像',
  `interests` varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '兴趣标签',
  `create_time` datetime NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`user_id`) USING BTREE,
  UNIQUE INDEX `username`(`username`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = '用户表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of user
-- ----------------------------
INSERT INTO `user` VALUES (1, 'testuser1', '123456', '动物爱好者', NULL, '大熊猫,华南虎,野生动物保护', '2025-12-04 09:50:51', '2025-12-04 09:50:51');
INSERT INTO `user` VALUES (2, 'testuser2', '123456', '保护志愿者', NULL, '朱鹮,金丝猴,生态保护', '2025-12-04 09:50:51', '2025-12-04 09:50:51');
INSERT INTO `user` VALUES (3, 'testuser3', '123456', '自然观察员', NULL, '扬子鳄,藏羚羊,湿地保护', '2025-12-04 09:50:51', '2025-12-04 09:50:51');
INSERT INTO `user` VALUES (4, 'testuser4', '123456', '环保达人', NULL, '中华白海豚,雪豹,海洋保护', '2025-12-04 09:50:51', '2025-12-04 09:50:51');
INSERT INTO `user` VALUES (5, 'testuser5', '123456', '野生动物摄影师', NULL, '黑颈鹤,穿山甲,野生动物摄影', '2025-12-04 09:50:51', '2025-12-04 09:50:51');
INSERT INTO `user` VALUES (6, 'admin', 'admin123', '系统管理员', NULL, '濒危动物保护,系统管理', '2025-12-04 10:09:40', '2025-12-04 10:09:40');

SET FOREIGN_KEY_CHECKS = 1;
