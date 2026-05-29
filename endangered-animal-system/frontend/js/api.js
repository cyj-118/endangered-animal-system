const API_BASE = 'http://localhost:8080/api';

const api = {
    // 用户相关
    register: (data) => fetch(`${API_BASE}/user/register`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
    }).then(r => r.json()),

    login: (data) => fetch(`${API_BASE}/user/login`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
    }).then(r => r.json()),

    // 管理员相关
    adminLogin: (data) => fetch(`${API_BASE}/admin/login`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
    }).then(r => r.json()),

    getStats: () => fetch(`${API_BASE}/admin/stats`).then(r => r.json()),

    // 动物相关
    getAnimals: () => fetch(`${API_BASE}/animal`).then(r => r.json()),
    
    searchAnimals: (keyword) => fetch(`${API_BASE}/animal/search?keyword=${keyword}`).then(r => r.json()),
    
    getAnimal: (id) => fetch(`${API_BASE}/animal/${id}`).then(r => r.json()),

    // 动态相关
    getPosts: () => fetch(`${API_BASE}/post`).then(r => r.json()),
    
    publishPost: (data) => fetch(`${API_BASE}/post`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
    }).then(r => r.json()),

    likePost: (postId) => fetch(`${API_BASE}/post/${postId}/like`, {
        method: 'POST'
    }).then(r => r.json()),

    // 好友相关
    getFriends: (userId) => fetch(`${API_BASE}/friend/list/${userId}`).then(r => r.json()),
    
    sendFriendRequest: (data) => fetch(`${API_BASE}/friend/request`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
    }).then(r => r.json()),

    // 收藏相关
    addFavorite: (data) => fetch(`${API_BASE}/favorite`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
    }).then(r => r.json()),

    removeFavorite: (userId, animalId) => fetch(`${API_BASE}/favorite?userId=${userId}&animalId=${animalId}`, {
        method: 'DELETE'
    }).then(r => r.json()),

    getFavorites: (userId) => fetch(`${API_BASE}/favorite/list/${userId}`).then(r => r.json()),

    checkFavorite: (userId, animalId) => fetch(`${API_BASE}/favorite/check?userId=${userId}&animalId=${animalId}`).then(r => r.json()),

    // 反馈相关
    submitFeedback: (data) => fetch(`${API_BASE}/feedback`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
    }).then(r => r.json()),

    getUserFeedback: (userId) => fetch(`${API_BASE}/feedback/user/${userId}`).then(r => r.json()),

    // 用户资料
    updateUser: (data) => fetch(`${API_BASE}/user`, {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
    }).then(r => r.json()),

    searchUsers: (keyword) => fetch(`${API_BASE}/user/search?keyword=${keyword}`).then(r => r.json()),

    // 好友请求
    getPendingRequests: (userId) => fetch(`${API_BASE}/friend/pending/${userId}`).then(r => r.json()),

    acceptFriend: (relationId) => fetch(`${API_BASE}/friend/accept/${relationId}`, {
        method: 'PUT'
    }).then(r => r.json()),

    rejectFriend: (relationId) => fetch(`${API_BASE}/friend/reject/${relationId}`, {
        method: 'PUT'
    }).then(r => r.json()),

    // 聊天
    sendChatMessage: (data) => fetch(`${API_BASE}/chat`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
    }).then(r => r.json()),

    getChatHistory: (userId1, userId2) => fetch(`${API_BASE}/chat/history?userId1=${userId1}&userId2=${userId2}`).then(r => r.json()),

    // 评论
    addComment: (data) => fetch(`${API_BASE}/comment`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
    }).then(r => r.json()),

    getComments: (postId) => fetch(`${API_BASE}/comment/post/${postId}`).then(r => r.json())
};
