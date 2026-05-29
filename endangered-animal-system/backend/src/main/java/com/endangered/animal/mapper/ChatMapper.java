package com.endangered.animal.mapper;

import com.endangered.animal.entity.ChatRecord;
import org.apache.ibatis.annotations.*;
import java.util.List;

@Mapper
public interface ChatMapper {
    @Insert("INSERT INTO chat_record(sender_id, receiver_id, content) VALUES(#{senderId}, #{receiverId}, #{content})")
    @Options(useGeneratedKeys = true, keyProperty = "recordId")
    int insert(ChatRecord record);

    @Select("SELECT c.*, u1.username as senderName, u2.username as receiverName " +
            "FROM chat_record c " +
            "LEFT JOIN user u1 ON c.sender_id = u1.user_id " +
            "LEFT JOIN user u2 ON c.receiver_id = u2.user_id " +
            "WHERE (c.sender_id = #{userId1} AND c.receiver_id = #{userId2}) " +
            "OR (c.sender_id = #{userId2} AND c.receiver_id = #{userId1}) " +
            "ORDER BY c.create_time ASC")
    List<ChatRecord> findChatHistory(@Param("userId1") Long userId1, @Param("userId2") Long userId2);

    @Select("SELECT DISTINCT " +
            "CASE WHEN sender_id = #{userId} THEN receiver_id ELSE sender_id END as userId, " +
            "u.username, u.nickname " +
            "FROM chat_record c " +
            "LEFT JOIN user u ON (CASE WHEN sender_id = #{userId} THEN receiver_id ELSE sender_id END) = u.user_id " +
            "WHERE sender_id = #{userId} OR receiver_id = #{userId}")
    List<ChatRecord> findChatList(Long userId);
}
