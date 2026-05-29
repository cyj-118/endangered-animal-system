package com.endangered.animal.mapper;

import com.endangered.animal.entity.Admin;
import org.apache.ibatis.annotations.*;

@Mapper
public interface AdminMapper {
    @Select("SELECT * FROM admin WHERE username = #{username}")
    Admin findByUsername(String username);

    @Select("SELECT * FROM admin WHERE admin_id = #{adminId}")
    Admin findById(Long adminId);

    @Insert("INSERT INTO admin(username, password, role) VALUES(#{username}, #{password}, #{role})")
    @Options(useGeneratedKeys = true, keyProperty = "adminId")
    int insert(Admin admin);
}
