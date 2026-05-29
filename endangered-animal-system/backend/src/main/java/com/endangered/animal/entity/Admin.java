package com.endangered.animal.entity;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class Admin {
    private Long adminId;
    private String username;
    private String password;
    private String role;
    private LocalDateTime createTime;
    private LocalDateTime updateTime;
}
