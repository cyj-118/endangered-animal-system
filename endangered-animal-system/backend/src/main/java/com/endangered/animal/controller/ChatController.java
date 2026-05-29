package com.endangered.animal.controller;

import com.endangered.animal.common.Result;
import com.endangered.animal.entity.ChatRecord;
import com.endangered.animal.mapper.ChatMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/chat")
@CrossOrigin
public class ChatController {
    @Autowired
    private ChatMapper chatMapper;

    @PostMapping
    public Result<String> sendMessage(@RequestBody ChatRecord record) {
        chatMapper.insert(record);
        return Result.success("消息发送成功");
    }

    @GetMapping("/history")
    public Result<List<ChatRecord>> getChatHistory(@RequestParam Long userId1, @RequestParam Long userId2) {
        return Result.success(chatMapper.findChatHistory(userId1, userId2));
    }

    @GetMapping("/list/{userId}")
    public Result<List<ChatRecord>> getChatList(@PathVariable Long userId) {
        return Result.success(chatMapper.findChatList(userId));
    }
}
