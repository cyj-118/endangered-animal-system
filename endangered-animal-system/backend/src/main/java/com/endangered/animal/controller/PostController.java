package com.endangered.animal.controller;

import com.endangered.animal.common.Result;
import com.endangered.animal.entity.Post;
import com.endangered.animal.mapper.PostMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/post")
@CrossOrigin
public class PostController {
    @Autowired
    private PostMapper postMapper;

    @PostMapping
    public Result<Post> publish(@RequestBody Post post) {
        postMapper.insert(post);
        return Result.success(post);
    }

    @GetMapping
    public Result<List<Post>> list() {
        return Result.success(postMapper.findAll());
    }

    @GetMapping("/user/{userId}")
    public Result<List<Post>> listByUser(@PathVariable Long userId) {
        return Result.success(postMapper.findByUserId(userId));
    }

    @PostMapping("/{postId}/like")
    public Result<String> like(@PathVariable Long postId) {
        postMapper.like(postId);
        return Result.success("点赞成功");
    }

    @DeleteMapping("/{postId}")
    public Result<String> delete(@PathVariable Long postId) {
        postMapper.delete(postId);
        return Result.success("删除成功");
    }
}
