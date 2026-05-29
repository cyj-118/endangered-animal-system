package com.endangered.animal.controller;

import com.endangered.animal.common.Result;
import com.endangered.animal.entity.Animal;
import com.endangered.animal.mapper.FavoriteMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/favorite")
@CrossOrigin
public class FavoriteController {
    @Autowired
    private FavoriteMapper favoriteMapper;

    @PostMapping
    public Result<String> addFavorite(@RequestBody Map<String, Long> params) {
        Long userId = params.get("userId");
        Long animalId = params.get("animalId");
        
        if (favoriteMapper.exists(userId, animalId) > 0) {
            return Result.error("已经收藏过了");
        }
        
        favoriteMapper.insert(userId, animalId);
        return Result.success("收藏成功");
    }

    @DeleteMapping
    public Result<String> removeFavorite(@RequestParam Long userId, @RequestParam Long animalId) {
        favoriteMapper.delete(userId, animalId);
        return Result.success("取消收藏成功");
    }

    @GetMapping("/list/{userId}")
    public Result<List<Animal>> getFavorites(@PathVariable Long userId) {
        return Result.success(favoriteMapper.findByUserId(userId));
    }

    @GetMapping("/check")
    public Result<Boolean> checkFavorite(@RequestParam Long userId, @RequestParam Long animalId) {
        return Result.success(favoriteMapper.exists(userId, animalId) > 0);
    }
}
