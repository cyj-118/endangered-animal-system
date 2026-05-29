package com.endangered.animal.controller;

import com.endangered.animal.common.Result;
import com.endangered.animal.entity.FriendRelation;
import com.endangered.animal.entity.User;
import com.endangered.animal.mapper.FriendMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/friend")
@CrossOrigin
public class FriendController {
    @Autowired
    private FriendMapper friendMapper;

    @PostMapping("/request")
    public Result<String> sendRequest(@RequestBody FriendRelation relation) {
        friendMapper.sendRequest(relation);
        return Result.success("好友请求已发送");
    }

    @PutMapping("/accept/{relationId}")
    public Result<String> accept(@PathVariable Long relationId) {
        friendMapper.updateStatus(relationId, "ACCEPTED");
        return Result.success("已接受好友请求");
    }

    @PutMapping("/reject/{relationId}")
    public Result<String> reject(@PathVariable Long relationId) {
        friendMapper.updateStatus(relationId, "REJECTED");
        return Result.success("已拒绝好友请求");
    }

    @GetMapping("/list/{userId}")
    public Result<List<User>> listFriends(@PathVariable Long userId) {
        return Result.success(friendMapper.findFriends(userId));
    }

    @GetMapping("/pending/{userId}")
    public Result<List<FriendRelation>> pendingRequests(@PathVariable Long userId) {
        return Result.success(friendMapper.findPendingRequests(userId));
    }
}

