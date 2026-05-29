package com.endangered.animal.entity;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class Comment {
    private Long commentId;
    private Long postId;
    private Long userId;
    private String content;
    private LocalDateTime createTime;
    
    // 扩展字段
    private String nickname;
    private String username;
}
