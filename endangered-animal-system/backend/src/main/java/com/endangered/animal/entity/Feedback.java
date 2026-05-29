package com.endangered.animal.entity;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class Feedback {
    private Long feedbackId;
    private Long userId;
    private String content;
    private String status;
    private LocalDateTime createTime;
    private LocalDateTime updateTime;
}
