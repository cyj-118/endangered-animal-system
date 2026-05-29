package com.endangered.animal.controller;

import com.endangered.animal.common.Result;
import com.endangered.animal.entity.Feedback;
import com.endangered.animal.mapper.FeedbackMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/feedback")
@CrossOrigin
public class FeedbackController {
    @Autowired
    private FeedbackMapper feedbackMapper;

    @PostMapping
    public Result<String> submit(@RequestBody Feedback feedback) {
        feedbackMapper.insert(feedback);
        return Result.success("反馈提交成功，感谢您的建议！");
    }

    @GetMapping("/user/{userId}")
    public Result<List<Feedback>> getUserFeedback(@PathVariable Long userId) {
        return Result.success(feedbackMapper.findByUserId(userId));
    }

    @GetMapping("/all")
    public Result<List<Feedback>> getAllFeedback() {
        return Result.success(feedbackMapper.findAll());
    }

    @PutMapping("/{feedbackId}/status")
    public Result<String> updateStatus(@PathVariable Long feedbackId, @RequestBody Feedback feedback) {
        feedbackMapper.updateStatus(feedbackId, feedback.getStatus());
        return Result.success("状态更新成功");
    }
}

