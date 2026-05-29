package com.endangered.animal.entity;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class Post {
    private Long postId;
    private Long userId;
    private String content;
    private String images;
    private Integer likes;
    private LocalDateTime createTime;
    private String nickname;
}
