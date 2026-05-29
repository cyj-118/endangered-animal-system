package com.endangered.animal.mapper;

import com.endangered.animal.entity.Feedback;
import org.apache.ibatis.annotations.*;
import java.util.List;

@Mapper
public interface FeedbackMapper {
    @Insert("INSERT INTO feedback(user_id, content, status) VALUES(#{userId}, #{content}, 'PENDING')")
    @Options(useGeneratedKeys = true, keyProperty = "feedbackId")
    int insert(Feedback feedback);

    @Select("SELECT * FROM feedback WHERE user_id = #{userId} ORDER BY create_time DESC")
    List<Feedback> findByUserId(Long userId);

    @Select("SELECT * FROM feedback ORDER BY create_time DESC")
    List<Feedback> findAll();

    @Update("UPDATE feedback SET status = #{status} WHERE feedback_id = #{feedbackId}")
    int updateStatus(@Param("feedbackId") Long feedbackId, @Param("status") String status);
}
