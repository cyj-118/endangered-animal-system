package com.endangered.animal.mapper;

import com.endangered.animal.entity.FriendRelation;
import com.endangered.animal.entity.User;
import org.apache.ibatis.annotations.*;
import java.util.List;

@Mapper
public interface FriendMapper {
    @Insert("INSERT INTO friend_relation(sender_id, receiver_id, status) VALUES(#{senderId}, #{receiverId}, 'PENDING')")
    int sendRequest(FriendRelation relation);

    @Update("UPDATE friend_relation SET status = #{status} WHERE relation_id = #{relationId}")
    int updateStatus(@Param("relationId") Long relationId, @Param("status") String status);

    @Select("SELECT u.* FROM user u INNER JOIN friend_relation f ON " +
            "(f.sender_id = #{userId} AND f.receiver_id = u.user_id AND f.status = 'ACCEPTED') OR " +
            "(f.receiver_id = #{userId} AND f.sender_id = u.user_id AND f.status = 'ACCEPTED')")
    List<User> findFriends(Long userId);

    @Select("SELECT * FROM friend_relation WHERE receiver_id = #{userId} AND status = 'PENDING'")
    List<FriendRelation> findPendingRequests(Long userId);
}
