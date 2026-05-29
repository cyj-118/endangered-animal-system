package com.endangered.animal.controller;

import com.endangered.animal.common.Result;
import com.endangered.animal.entity.Comment;
import com.endangered.animal.mapper.CommentMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/comment")
@CrossOrigin
public class CommentController {
    @Autowired
    private CommentMapper commentMapper;

    @PostMapping
    public Result<String> addComment(@RequestBody Comment comment) {
        commentMapper.insert(comment);
        return Result.success("评论成功");
    }

    @GetMapping("/post/{postId}")
    public Result<List<Comment>> getComments(@PathVariable Long postId) {
        return Result.success(commentMapper.findByPostId(postId));
    }

    @DeleteMapping("/{commentId}")
    public Result<String> deleteComment(@PathVariable Long commentId) {
        commentMapper.delete(commentId);
        return Result.success("删除成功");
    }

    @GetMapping("/all")
    public Result<List<Comment>> getAllComments() {
        return Result.success(commentMapper.findAll());
    }
}

