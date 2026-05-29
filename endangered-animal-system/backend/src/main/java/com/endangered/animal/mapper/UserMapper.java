package com.endangered.animal.mapper;

import com.endangered.animal.entity.User;
import org.apache.ibatis.annotations.*;
import java.util.List;

@Mapper
public interface UserMapper {
    @Insert("INSERT INTO user(username, password, nickname, avatar, interests) VALUES(#{username}, #{password}, #{nickname}, #{avatar}, #{interests})")
    @Options(useGeneratedKeys = true, keyProperty = "userId")
    int insert(User user);

    @Select("SELECT * FROM user WHERE username = #{username}")
    User findByUsername(String username);

    @Select("SELECT * FROM user WHERE user_id = #{userId}")
    User findById(Long userId);

    @Update("UPDATE user SET nickname=#{nickname}, avatar=#{avatar}, interests=#{interests} WHERE user_id=#{userId}")
    int update(User user);

    @Select("SELECT * FROM user WHERE username LIKE CONCAT('%', #{keyword}, '%') OR nickname LIKE CONCAT('%', #{keyword}, '%')")
    List<User> searchByKeyword(String keyword);

    @Select("SELECT * FROM user ORDER BY create_time DESC")
    List<User> findAll();

    @Delete("DELETE FROM user WHERE user_id = #{userId}")
    int delete(Long userId);
}


