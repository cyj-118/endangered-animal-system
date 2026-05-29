package com.endangered.animal.mapper;

import com.endangered.animal.entity.Comment;
import org.apache.ibatis.annotations.*;
import java.util.List;

@Mapper
public interface CommentMapper {
    @Insert("INSERT INTO comment(post_id, user_id, content) VALUES(#{postId}, #{userId}, #{content})")
    @Options(useGeneratedKeys = true, keyProperty = "commentId")
    int insert(Comment comment);

    @Select("SELECT c.*, u.username, u.nickname FROM comment c " +
            "LEFT JOIN user u ON c.user_id = u.user_id " +
            "WHERE c.post_id = #{postId} ORDER BY c.create_time DESC")
    List<Comment> findByPostId(Long postId);

    @Delete("DELETE FROM comment WHERE comment_id = #{commentId}")
    int delete(Long commentId);

    @Select("SELECT c.*, u.username, u.nickname FROM comment c " +
            "LEFT JOIN user u ON c.user_id = u.user_id " +
            "ORDER BY c.create_time DESC")
    List<Comment> findAll();
}

