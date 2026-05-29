package com.endangered.animal.controller;

import com.endangered.animal.common.Result;
import com.endangered.animal.entity.User;
import com.endangered.animal.mapper.UserMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/user")
@CrossOrigin
public class UserController {
    @Autowired
    private UserMapper userMapper;

    @PostMapping("/register")
    public Result<User> register(@RequestBody User user) {
        User existing = userMapper.findByUsername(user.getUsername());
        if (existing != null) {
            return Result.error("用户名已存在");
        }
        userMapper.insert(user);
        return Result.success(user);
    }

    @PostMapping("/login")
    public Result<User> login(@RequestBody User user) {
        User dbUser = userMapper.findByUsername(user.getUsername());
        if (dbUser == null || !dbUser.getPassword().equals(user.getPassword())) {
            return Result.error("用户名或密码错误");
        }
        dbUser.setPassword(null);
        return Result.success(dbUser);
    }

    @GetMapping("/{userId}")
    public Result<User> getUser(@PathVariable Long userId) {
        User user = userMapper.findById(userId);
        if (user != null) {
            user.setPassword(null);
        }
        return Result.success(user);
    }

    @PutMapping
    public Result<String> update(@RequestBody User user) {
        userMapper.update(user);
        return Result.success("更新成功");
    }

    @GetMapping("/search")
    public Result<List<User>> search(@RequestParam String keyword) {
        List<User> users = userMapper.searchByKeyword(keyword);
        users.forEach(u -> u.setPassword(null));
        return Result.success(users);
    }

    @GetMapping("/all")
    public Result<List<User>> getAllUsers() {
        List<User> users = userMapper.findAll();
        users.forEach(u -> u.setPassword(null));
        return Result.success(users);
    }

    @DeleteMapping("/{userId}")
    public Result<String> deleteUser(@PathVariable Long userId) {
        userMapper.delete(userId);
        return Result.success("用户删除成功");
    }
}


