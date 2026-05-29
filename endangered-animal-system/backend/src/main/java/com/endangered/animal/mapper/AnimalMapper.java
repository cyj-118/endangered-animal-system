package com.endangered.animal.mapper;

import com.endangered.animal.entity.Animal;
import org.apache.ibatis.annotations.*;
import java.util.List;

@Mapper
public interface AnimalMapper {
    @Insert("INSERT INTO animal(name, scientific_name, characteristics, evolution_history, endangered_level, habitat, image_url) " +
            "VALUES(#{name}, #{scientificName}, #{characteristics}, #{evolutionHistory}, #{endangeredLevel}, #{habitat}, #{imageUrl})")
    @Options(useGeneratedKeys = true, keyProperty = "animalId")
    int insert(Animal animal);

    @Select("SELECT * FROM animal WHERE animal_id = #{animalId}")
    Animal findById(Long animalId);

    @Select("SELECT * FROM animal ORDER BY create_time DESC")
    List<Animal> findAll();

    @Select("SELECT * FROM animal WHERE name LIKE CONCAT('%', #{keyword}, '%') OR habitat LIKE CONCAT('%', #{keyword}, '%')")
    List<Animal> search(String keyword);

    @Update("UPDATE animal SET name=#{name}, scientific_name=#{scientificName}, characteristics=#{characteristics}, " +
            "evolution_history=#{evolutionHistory}, endangered_level=#{endangeredLevel}, habitat=#{habitat}, image_url=#{imageUrl} " +
            "WHERE animal_id=#{animalId}")
    int update(Animal animal);

    @Delete("DELETE FROM animal WHERE animal_id = #{animalId}")
    int delete(Long animalId);
}
