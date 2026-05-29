package com.endangered.animal.mapper;

import com.endangered.animal.entity.Animal;
import org.apache.ibatis.annotations.*;
import java.util.List;

@Mapper
public interface FavoriteMapper {
    @Insert("INSERT INTO favorite(user_id, animal_id) VALUES(#{userId}, #{animalId})")
    int insert(@Param("userId") Long userId, @Param("animalId") Long animalId);

    @Delete("DELETE FROM favorite WHERE user_id = #{userId} AND animal_id = #{animalId}")
    int delete(@Param("userId") Long userId, @Param("animalId") Long animalId);

    @Select("SELECT a.* FROM animal a INNER JOIN favorite f ON a.animal_id = f.animal_id WHERE f.user_id = #{userId}")
    List<Animal> findByUserId(Long userId);

    @Select("SELECT COUNT(*) FROM favorite WHERE user_id = #{userId} AND animal_id = #{animalId}")
    int exists(@Param("userId") Long userId, @Param("animalId") Long animalId);
}
