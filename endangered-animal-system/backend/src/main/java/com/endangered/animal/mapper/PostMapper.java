package com.endangered.animal.mapper;

import com.endangered.animal.entity.Post;
import org.apache.ibatis.annotations.*;
import java.util.List;

@Mapper
public interface PostMapper {
    @Insert("INSERT INTO post(user_id, content, images) VALUES(#{userId}, #{content}, #{images})")
    @Options(useGeneratedKeys = true, keyProperty = "postId")
    int insert(Post post);

    @Select("SELECT p.*, u.nickname FROM post p LEFT JOIN user u ON p.user_id = u.user_id ORDER BY p.create_time DESC")
    List<Post> findAll();

    @Select("SELECT p.*, u.nickname FROM post p LEFT JOIN user u ON p.user_id = u.user_id WHERE p.user_id = #{userId} ORDER BY p.create_time DESC")
    List<Post> findByUserId(Long userId);

    @Update("UPDATE post SET likes = likes + 1 WHERE post_id = #{postId}")
    int like(Long postId);

    @Delete("DELETE FROM post WHERE post_id = #{postId}")
    int delete(Long postId);
}
