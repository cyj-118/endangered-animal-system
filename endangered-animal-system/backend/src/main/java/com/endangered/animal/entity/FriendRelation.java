package com.endangered.animal.entity;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class FriendRelation {
    private Long relationId;
    private Long senderId;
    private Long receiverId;
    private String status;
    private LocalDateTime createTime;
}
