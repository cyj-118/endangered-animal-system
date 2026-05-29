package com.endangered.animal.controller;

import com.endangered.animal.common.Result;
import com.endangered.animal.entity.Animal;
import com.endangered.animal.mapper.AnimalMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/animal")
@CrossOrigin
public class AnimalController {
    @Autowired
    private AnimalMapper animalMapper;

    @PostMapping
    public Result<Animal> add(@RequestBody Animal animal) {
        animalMapper.insert(animal);
        return Result.success(animal);
    }

    @GetMapping
    public Result<List<Animal>> list() {
        return Result.success(animalMapper.findAll());
    }

    @GetMapping("/{animalId}")
    public Result<Animal> get(@PathVariable Long animalId) {
        return Result.success(animalMapper.findById(animalId));
    }

    @GetMapping("/search")
    public Result<List<Animal>> search(@RequestParam String keyword) {
        return Result.success(animalMapper.search(keyword));
    }

    @PutMapping
    public Result<String> update(@RequestBody Animal animal) {
        animalMapper.update(animal);
        return Result.success("更新成功");
    }

    @DeleteMapping("/{animalId}")
    public Result<String> delete(@PathVariable Long animalId) {
        animalMapper.delete(animalId);
        return Result.success("删除成功");
    }
}
