package com.endangered.animal.controller;

import com.endangered.animal.common.Result;
import com.endangered.animal.entity.Admin;
import com.endangered.animal.entity.User;
import com.endangered.animal.mapper.AdminMapper;
import com.endangered.animal.mapper.UserMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin
public class AdminController {
    @Autowired
    private AdminMapper adminMapper;
    
    @Autowired
    private UserMapper userMapper;

    @PostMapping("/login")
    public Result<Admin> login(@RequestBody Admin admin) {
        Admin dbAdmin = adminMapper.findByUsername(admin.getUsername());
        if (dbAdmin == null || !dbAdmin.getPassword().equals(admin.getPassword())) {
            return Result.error("管理员账号或密码错误");
        }
        dbAdmin.setPassword(null);
        return Result.success(dbAdmin);
    }

    @GetMapping("/stats")
    public Result<Map<String, Object>> getStats() {
        Map<String, Object> stats = new HashMap<>();
        // 这里可以添加统计数据的查询
        stats.put("totalUsers", 0);
        stats.put("totalAnimals", 0);
        stats.put("totalPosts", 0);
        return Result.success(stats);
    }
}
