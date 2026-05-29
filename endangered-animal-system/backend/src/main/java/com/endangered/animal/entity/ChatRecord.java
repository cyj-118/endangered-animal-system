package com.endangered.animal.entity;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class ChatRecord {
    private Long recordId;
    private Long senderId;
    private Long receiverId;
    private String content;
    private LocalDateTime createTime;
    
    // 扩展字段
    private String senderName;
    private String receiverName;
}
