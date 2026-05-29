package com.endangered.animal.entity;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class User {
    private Long userId;
    private String username;
    private String password;
    private String nickname;
    private String avatar;
    private String interests;
    private LocalDateTime createTime;
    private LocalDateTime updateTime;
}
