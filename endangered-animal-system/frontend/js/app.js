let currentUser = null;

// 退�?
function logout() {
    localStorage.removeItem('currentUser');
    currentUser = null;
    window.location.href = 'login.html';
}

// 切换内容�?
function showSection(sectionName) {
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById(sectionName + 'Section').classList.add('active');

    if (sectionName === 'animals') loadAnimals();
    if (sectionName === 'community') loadPosts();
    if (sectionName === 'friends') {
        loadFriends();
        loadFriendRequests();
    }
    if (sectionName === 'favorites') loadFavorites();
    if (sectionName === 'recommend') loadRecommendations();
    if (sectionName === 'feedback') loadFeedback();
    if (sectionName === 'profile') loadProfile();
}

// 加载动物列表
async function loadAnimals() {
    const result = await api.getAnimals();
    if (result.code === 200) {
        renderAnimals(result.data);
    }
}

// 搜索动物
async function searchAnimals() {
    const keyword = document.getElementById('searchKeyword').value;
    if (!keyword) {
        loadAnimals();
        return;
    }
    
    const result = await api.searchAnimals(keyword);
    if (result.code === 200) {
        renderAnimals(result.data);
    }
}

// 渲染动物列表
function renderAnimals(animals) {
    const container = document.getElementById('animalList');
    if (!animals || animals.length === 0) {
        container.innerHTML = '<p style="text-align:center;color:#999;">暂无数据</p>';
        return;
    }
    container.innerHTML = animals.map(animal => `
        <div class="animal-card" onclick="showAnimalDetail(${animal.animalId})" style="cursor:pointer;">
            ${animal.imageUrl 
                ? `<div style="width:100%;height:200px;overflow:hidden;border-radius:8px 8px 0 0;margin:-15px -15px 15px -15px;">
                    <img src="${animal.imageUrl}" alt="${animal.name}" 
                         style="width:100%;height:100%;object-fit:cover;" 
                         onerror="this.onerror=null;this.parentElement.innerHTML='<div style=\\'width:100%;height:100%;background:linear-gradient(135deg,#8B4513 0%,#5D3A1A 100%);display:flex;align-items:center;justify-content:center;font-size:64px;\\'>🐾</div>'">
                   </div>`
                : '<div style="width:100%;height:200px;background:linear-gradient(135deg,#8B4513 0%,#5D3A1A 100%);display:flex;align-items:center;justify-content:center;font-size:64px;border-radius:8px 8px 0 0;margin:-15px -15px 15px -15px;">🐾</div>'
            }
            <div style="position:relative;">
                <h3 style="margin:0 0 8px 0;">${animal.name}</h3>
                ${getEndangeredBadge(animal.endangeredLevel)}
            </div>
            <p style="font-style:italic;color:#666;margin:8px 0;"><strong>学名:</strong> ${animal.scientificName || '未知'}</p>
            <p style="margin:8px 0;"><strong>栖息�?</strong> ${animal.habitat || '未知'}</p>
            <p style="color:#666;font-size:14px;line-height:1.6;margin:10px 0;">${animal.characteristics ? animal.characteristics.substring(0, 100) + '...' : '暂无描述'}</p>
            <button onclick="event.stopPropagation();toggleFavorite(${animal.animalId})" class="favorite-btn">�?收藏</button>
        </div>
    `).join('');
}

// 获取濒危等级徽章
function getEndangeredBadge(level) {
    const badges = {
        '灭绝': '<span style="background:#000;color:white;padding:3px 8px;border-radius:3px;font-size:11px;font-weight:bold;position:absolute;top:0;right:0;">灭绝 EX</span>',
        '野外灭绝': '<span style="background:#4a0e0e;color:white;padding:3px 8px;border-radius:3px;font-size:11px;font-weight:bold;position:absolute;top:0;right:0;">野外灭绝 EW</span>',
        '极危': '<span style="background:#dc3545;color:white;padding:3px 8px;border-radius:3px;font-size:11px;font-weight:bold;position:absolute;top:0;right:0;">极危 CR</span>',
        '濒危': '<span style="background:#fd7e14;color:white;padding:3px 8px;border-radius:3px;font-size:11px;font-weight:bold;position:absolute;top:0;right:0;">濒危 EN</span>',
        '易危': '<span style="background:#ffc107;color:#333;padding:3px 8px;border-radius:3px;font-size:11px;font-weight:bold;position:absolute;top:0;right:0;">易危 VU</span>',
        '近危': '<span style="background:#28a745;color:white;padding:3px 8px;border-radius:3px;font-size:11px;font-weight:bold;position:absolute;top:0;right:0;">近危 NT</span>',
        '无危': '<span style="background:#17a2b8;color:white;padding:3px 8px;border-radius:3px;font-size:11px;font-weight:bold;position:absolute;top:0;right:0;">无危 LC</span>'
    };
    return badges[level] || '';
}

// 加载动�?
async function loadPosts() {
    const result = await api.getPosts();
    if (result.code === 200) {
        renderPosts(result.data);
    }
}

// 发布动�?
async function publishPost() {
    const content = document.getElementById('postContent').value;
    if (!content) {
        alert('请输入动态内�?);
        return;
    }

    const result = await api.publishPost({
        userId: currentUser.userId,
        content: content
    });

    if (result.code === 200) {
        document.getElementById('postContent').value = '';
        loadPosts();
    }
}

// 渲染动态列�?
function renderPosts(posts) {
    const container = document.getElementById('postList');
    if (!posts || posts.length === 0) {
        container.innerHTML = '<p style="text-align:center;color:#999;">暂无动�?/p>';
        return;
    }
    container.innerHTML = posts.map(post => `
        <div class="post-card">
            <div class="post-header">
                <span class="post-author">${post.nickname || '匿名用户'}</span>
                <span class="post-time">${new Date(post.createTime).toLocaleString()}</span>
            </div>
            <div class="post-content">${post.content}</div>
            <div class="post-actions">
                <button onclick="likePost(${post.postId})">👍 点赞 (${post.likes || 0})</button>
                <button onclick="toggleComments(${post.postId})">💬 评论</button>
            </div>
            <div id="comments-${post.postId}" style="display:none;margin-top:15px;padding-top:15px;border-top:1px solid #eee;">
                <div style="margin-bottom:10px;">
                    <textarea id="commentInput-${post.postId}" placeholder="写下你的评论..." style="width:100%;padding:8px;border:1px solid #ddd;border-radius:5px;resize:none;"></textarea>
                    <button onclick="submitComment(${post.postId})" style="margin-top:5px;padding:6px 15px;background:#8B4513;color:white;border:none;border-radius:4px;cursor:pointer;">发表评论</button>
                </div>
                <div id="commentList-${post.postId}"></div>
            </div>
        </div>
    `).join('');
}

// 切换评论显示
async function toggleComments(postId) {
    const commentsDiv = document.getElementById(`comments-${postId}`);
    if (commentsDiv.style.display === 'none') {
        commentsDiv.style.display = 'block';
        await loadComments(postId);
    } else {
        commentsDiv.style.display = 'none';
    }
}

// 加载评论
async function loadComments(postId) {
    const result = await api.getComments(postId);
    if (result.code === 200) {
        renderComments(postId, result.data);
    }
}

// 渲染评论
function renderComments(postId, comments) {
    const container = document.getElementById(`commentList-${postId}`);
    if (!comments || comments.length === 0) {
        container.innerHTML = '<p style="color:#999;font-size:14px;">暂无评论</p>';
        return;
    }
    
    container.innerHTML = comments.map(comment => `
        <div style="background:#f9f9f9;padding:10px;margin:8px 0;border-radius:5px;">
            <div style="display:flex;justify-content:space-between;margin-bottom:5px;">
                <strong style="font-size:14px;">${comment.nickname || comment.username}</strong>
                <span style="font-size:12px;color:#999;">${new Date(comment.createTime).toLocaleString()}</span>
            </div>
            <p style="margin:0;font-size:14px;">${comment.content}</p>
        </div>
    `).join('');
}

// 提交评论
async function submitComment(postId) {
    if (!currentUser) {
        alert('请先登录');
        return;
    }
    
    const content = document.getElementById(`commentInput-${postId}`).value;
    if (!content) {
        alert('请输入评论内�?);
        return;
    }
    
    const result = await api.addComment({
        postId: postId,
        userId: currentUser.userId,
        content: content
    });
    
    if (result.code === 200) {
        document.getElementById(`commentInput-${postId}`).value = '';
        await loadComments(postId);
    } else {
        alert(result.message);
    }
}

// 点赞
async function likePost(postId) {
    await api.likePost(postId);
    loadPosts();
}

// 加载好友列表
async function loadFriends() {
    if (!currentUser) return;
    const result = await api.getFriends(currentUser.userId);
    if (result.code === 200) {
        renderFriends(result.data);
    }
}

// 渲染好友列表
function renderFriends(friends) {
    const container = document.getElementById('friendList');
    if (!friends || friends.length === 0) {
        container.innerHTML = '<p style="text-align:center;color:#999;">还没有好�?/p>';
        return;
    }
    container.innerHTML = friends.map(friend => `
        <div class="friend-card" style="background:#f9f9f9;padding:15px;margin:10px 0;border-radius:8px;display:flex;justify-content:space-between;align-items:center;">
            <div>
                <h4 style="margin:0 0 5px 0;">${friend.nickname || friend.username}</h4>
                <p style="margin:0;color:#666;font-size:14px;">${friend.interests || '暂无兴趣标签'}</p>
            </div>
            <button onclick="openChat(${friend.userId}, '${friend.nickname || friend.username}')" style="padding:8px 15px;background:#8B4513;color:white;border:none;border-radius:5px;cursor:pointer;">💬 聊天</button>
        </div>
    `).join('');
}

// 搜索用户
async function searchUser() {
    const keyword = document.getElementById('friendUsername').value;
    if (!keyword) {
        alert('请输入用户名或昵�?);
        return;
    }

    const result = await api.searchUsers(keyword);
    if (result.code === 200) {
        renderSearchResults(result.data);
    } else {
        alert(result.message);
    }
}

// 渲染搜索结果
function renderSearchResults(users) {
    const container = document.getElementById('searchResults');
    if (!users || users.length === 0) {
        container.innerHTML = '<p style="color:#999;">未找到用�?/p>';
        return;
    }
    
    container.innerHTML = users.filter(u => u.userId !== currentUser.userId).map(user => `
        <div style="background:white;padding:12px;margin:8px 0;border-radius:5px;display:flex;justify-content:space-between;align-items:center;">
            <div>
                <strong>${user.nickname || user.username}</strong>
                <p style="margin:5px 0 0 0;color:#666;font-size:13px;">${user.interests || '暂无兴趣标签'}</p>
            </div>
            <button onclick="sendFriendRequest(${user.userId})" style="padding:6px 12px;background:#28a745;color:white;border:none;border-radius:4px;cursor:pointer;">�?添加</button>
        </div>
    `).join('');
}

// 发送好友请�?
async function sendFriendRequest(receiverId) {
    if (!currentUser) return;
    
    const result = await api.sendFriendRequest({
        senderId: currentUser.userId,
        receiverId: receiverId
    });
    
    alert(result.message);
}

// 加载好友请求
async function loadFriendRequests() {
    if (!currentUser) return;
    
    const result = await api.getPendingRequests(currentUser.userId);
    if (result.code === 200) {
        renderFriendRequests(result.data);
    }
}

// 渲染好友请求
function renderFriendRequests(requests) {
    const container = document.getElementById('friendRequests');
    if (!requests || requests.length === 0) {
        container.innerHTML = '<p style="color:#999;">暂无好友请求</p>';
        return;
    }
    
    container.innerHTML = requests.map(req => `
        <div style="background:white;padding:12px;margin:8px 0;border-radius:5px;display:flex;justify-content:space-between;align-items:center;">
            <span>用户ID: ${req.senderId} 请求添加您为好友</span>
            <div>
                <button onclick="acceptFriendRequest(${req.relationId})" style="padding:6px 12px;background:#28a745;color:white;border:none;border-radius:4px;cursor:pointer;margin-right:5px;">接受</button>
                <button onclick="rejectFriendRequest(${req.relationId})" style="padding:6px 12px;background:#dc3545;color:white;border:none;border-radius:4px;cursor:pointer;">拒绝</button>
            </div>
        </div>
    `).join('');
}

// 接受好友请求
async function acceptFriendRequest(relationId) {
    const result = await api.acceptFriend(relationId);
    alert(result.message);
    loadFriendRequests();
    loadFriends();
}

// 拒绝好友请求
async function rejectFriendRequest(relationId) {
    const result = await api.rejectFriend(relationId);
    alert(result.message);
    loadFriendRequests();
}

// 聊天相关
let currentChatUser = null;

function openChat(userId, username) {
    currentChatUser = userId;
    document.getElementById('chatWithUser').textContent = username;
    document.getElementById('chatWindow').style.display = 'block';
    
    // 先显示加载状�?
    const container = document.getElementById('chatMessages');
    container.innerHTML = '<div style="text-align:center;padding:20px;color:#999;">加载�?..</div>';
    
    // 加载聊天历史
    loadChatHistory(userId);
}

function closeChat() {
    document.getElementById('chatWindow').style.display = 'none';
    currentChatUser = null;
}

async function loadChatHistory(friendId) {
    if (!currentUser) return;
    
    try {
        const result = await api.getChatHistory(currentUser.userId, friendId);
        console.log('聊天历史:', result); // 调试信息
        if (result.code === 200) {
            renderChatMessages(result.data);
        } else {
            console.error('加载聊天历史失败:', result.message);
            renderChatMessages([]);
        }
    } catch (error) {
        console.error('加载聊天历史出错:', error);
        renderChatMessages([]);
    }
}

function renderChatMessages(messages) {
    const container = document.getElementById('chatMessages');
    
    if (!container) {
        console.error('聊天消息容器未找�?);
        return;
    }
    
    if (!messages || messages.length === 0) {
        container.innerHTML = `
            <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;color:#999;">
                <div style="font-size:48px;margin-bottom:10px;">💬</div>
                <p style="margin:0;">暂无聊天记录</p>
                <p style="margin:5px 0 0 0;font-size:12px;">发送第一条消息开始聊天吧�?/p>
            </div>
        `;
        return;
    }
    
    console.log('渲染消息数量:', messages.length); // 调试信息
    
    container.innerHTML = messages.map(msg => {
        const isMe = msg.senderId === currentUser.userId;
        return `
            <div style="margin:10px 0;text-align:${isMe ? 'right' : 'left'};">
                <div style="display:inline-block;max-width:70%;padding:10px;border-radius:10px;background:${isMe ? '#8B4513' : '#e9ecef'};color:${isMe ? 'white' : '#333'};word-wrap:break-word;">
                    ${msg.content}
                </div>
                <div style="font-size:11px;color:#999;margin-top:3px;">${new Date(msg.createTime).toLocaleTimeString()}</div>
            </div>
        `;
    }).join('');
    
    // 滚动到底�?
    setTimeout(() => {
        container.scrollTop = container.scrollHeight;
    }, 100);
}

async function sendMessage() {
    if (!currentUser || !currentChatUser) {
        alert('请先登录并选择聊天对象');
        return;
    }
    
    const inputElement = document.getElementById('chatInput');
    const content = inputElement.value.trim();
    
    if (!content) {
        alert('请输入消息内�?);
        return;
    }
    
    try {
        const result = await api.sendChatMessage({
            senderId: currentUser.userId,
            receiverId: currentChatUser,
            content: content
        });
        
        console.log('发送消息结�?', result); // 调试信息
        
        if (result.code === 200) {
            inputElement.value = '';
            
            // 立即添加消息到界面（乐观更新�?
            const container = document.getElementById('chatMessages');
            
            // 如果是空状态，先清空提�?
            if (container.innerHTML.includes('暂无聊天记录')) {
                container.innerHTML = '';
            }
            
            const newMessage = `
                <div style="margin:10px 0;text-align:right;">
                    <div style="display:inline-block;max-width:70%;padding:10px;border-radius:10px;background:#8B4513;color:white;word-wrap:break-word;">
                        ${content}
                    </div>
                    <div style="font-size:11px;color:#999;margin-top:3px;">${new Date().toLocaleTimeString()}</div>
                </div>
            `;
            container.innerHTML += newMessage;
            container.scrollTop = container.scrollHeight;
            
            // 不要重新加载历史，保持当前显�?
            // setTimeout(() => loadChatHistory(currentChatUser), 500);
        } else {
            alert('发送失败：' + result.message);
        }
    } catch (error) {
        console.error('发送消息出�?', error);
        alert('发送失败：' + error.message);
    }
}

// 收藏功能
async function toggleFavorite(animalId) {
    if (!currentUser) {
        alert('请先登录');
        return;
    }

    const checkResult = await api.checkFavorite(currentUser.userId, animalId);
    if (checkResult.data) {
        const result = await api.removeFavorite(currentUser.userId, animalId);
        alert(result.message);
    } else {
        const result = await api.addFavorite({userId: currentUser.userId, animalId: animalId});
        alert(result.message);
    }
}

// 加载收藏列表
async function loadFavorites() {
    if (!currentUser) return;
    const result = await api.getFavorites(currentUser.userId);
    if (result.code === 200) {
        renderFavorites(result.data);
    }
}

// 渲染收藏列表
function renderFavorites(animals) {
    const container = document.getElementById('favoriteList');
    if (!animals || animals.length === 0) {
        container.innerHTML = '<p style="text-align:center;color:#999;">还没有收藏任何动�?/p>';
        return;
    }
    container.innerHTML = animals.map(animal => `
        <div class="animal-card" onclick="showAnimalDetail(${animal.animalId})" style="cursor:pointer;">
            ${animal.imageUrl 
                ? `<div style="width:100%;height:200px;overflow:hidden;border-radius:8px 8px 0 0;margin:-15px -15px 15px -15px;">
                    <img src="${animal.imageUrl}" alt="${animal.name}" 
                         style="width:100%;height:100%;object-fit:cover;" 
                         onerror="this.onerror=null;this.parentElement.innerHTML='<div style=\\'width:100%;height:100%;background:linear-gradient(135deg,#8B4513 0%,#5D3A1A 100%);display:flex;align-items:center;justify-content:center;font-size:64px;\\'>🐾</div>'">
                   </div>`
                : '<div style="width:100%;height:200px;background:linear-gradient(135deg,#8B4513 0%,#5D3A1A 100%);display:flex;align-items:center;justify-content:center;font-size:64px;border-radius:8px 8px 0 0;margin:-15px -15px 15px -15px;">🐾</div>'
            }
            <div style="position:relative;">
                <h3 style="margin:0 0 8px 0;">${animal.name}</h3>
                ${getEndangeredBadge(animal.endangeredLevel)}
            </div>
            <p style="font-style:italic;color:#666;margin:8px 0;"><strong>学名:</strong> ${animal.scientificName || '未知'}</p>
            <p style="margin:8px 0;"><strong>栖息�?</strong> ${animal.habitat || '未知'}</p>
            <p style="color:#666;font-size:14px;line-height:1.6;margin:10px 0;">${animal.characteristics ? animal.characteristics.substring(0, 100) + '...' : '暂无描述'}</p>
            <button onclick="event.stopPropagation();toggleFavorite(${animal.animalId})" class="favorite-btn" style="background:#f44336;">�?取消收藏</button>
        </div>
    `).join('');
}

// 加载个性化推荐
async function loadRecommendations() {
    if (!currentUser) return;
    // 基于用户兴趣标签推荐
    const interests = currentUser.interests || '';
    if (interests) {
        const keywords = interests.split(',')[0];
        const result = await api.searchAnimals(keywords);
        if (result.code === 200) {
            renderRecommendations(result.data);
        }
    } else {
        const result = await api.getAnimals();
        if (result.code === 200) {
            renderRecommendations(result.data.slice(0, 5));
        }
    }
}

// 渲染推荐列表
function renderRecommendations(animals) {
    const container = document.getElementById('recommendList');
    if (!animals || animals.length === 0) {
        container.innerHTML = '<p style="text-align:center;color:#999;">暂无推荐内容</p>';
        return;
    }
    container.innerHTML = animals.map(animal => `
        <div class="animal-card" onclick="showAnimalDetail(${animal.animalId})" style="cursor:pointer;">
            ${animal.imageUrl 
                ? `<div style="width:100%;height:200px;overflow:hidden;border-radius:8px 8px 0 0;margin:-15px -15px 15px -15px;">
                    <img src="${animal.imageUrl}" alt="${animal.name}" 
                         style="width:100%;height:100%;object-fit:cover;" 
                         onerror="this.onerror=null;this.parentElement.innerHTML='<div style=\\'width:100%;height:100%;background:linear-gradient(135deg,#8B4513 0%,#5D3A1A 100%);display:flex;align-items:center;justify-content:center;font-size:64px;\\'>🐾</div>'">
                   </div>`
                : '<div style="width:100%;height:200px;background:linear-gradient(135deg,#8B4513 0%,#5D3A1A 100%);display:flex;align-items:center;justify-content:center;font-size:64px;border-radius:8px 8px 0 0;margin:-15px -15px 15px -15px;">🐾</div>'
            }
            <div style="position:relative;">
                <h3 style="margin:0 0 8px 0;">${animal.name}</h3>
                ${getEndangeredBadge(animal.endangeredLevel)}
            </div>
            <p style="font-style:italic;color:#666;margin:8px 0;"><strong>学名:</strong> ${animal.scientificName || '未知'}</p>
            <p style="margin:8px 0;"><strong>栖息�?</strong> ${animal.habitat || '未知'}</p>
            <p style="color:#666;font-size:14px;line-height:1.6;margin:10px 0;">${animal.characteristics ? animal.characteristics.substring(0, 100) + '...' : '暂无描述'}</p>
            <button onclick="event.stopPropagation();toggleFavorite(${animal.animalId})" class="favorite-btn">�?收藏</button>
        </div>
    `).join('');
}

// 提交反馈
async function submitFeedback() {
    if (!currentUser) {
        alert('请先登录');
        return;
    }

    const content = document.getElementById('feedbackContent').value;
    if (!content) {
        alert('请输入反馈内�?);
        return;
    }

    const result = await api.submitFeedback({
        userId: currentUser.userId,
        content: content
    });

    if (result.code === 200) {
        alert(result.message);
        document.getElementById('feedbackContent').value = '';
        loadFeedback();
    } else {
        alert(result.message);
    }
}

// 加载反馈记录
async function loadFeedback() {
    if (!currentUser) return;
    const result = await api.getUserFeedback(currentUser.userId);
    if (result.code === 200) {
        renderFeedback(result.data);
    }
}

// 渲染反馈列表
function renderFeedback(feedbacks) {
    const container = document.getElementById('feedbackList');
    if (!feedbacks || feedbacks.length === 0) {
        container.innerHTML = '<p style="text-align:center;color:#999;">暂无反馈记录</p>';
        return;
    }
    container.innerHTML = feedbacks.map(feedback => `
        <div class="feedback-card" style="background:#f9f9f9;padding:15px;margin:10px 0;border-radius:8px;">
            <p style="margin:5px 0;"><strong>反馈内容�?/strong>${feedback.content}</p>
            <p style="margin:5px 0;color:#666;"><strong>状态：</strong>${getStatusText(feedback.status)}</p>
            <p style="margin:5px 0;color:#999;font-size:12px;">${new Date(feedback.createTime).toLocaleString()}</p>
        </div>
    `).join('');
}

function getStatusText(status) {
    const statusMap = {
        'PENDING': '待处�?,
        'PROCESSING': '处理�?,
        'COMPLETED': '已完�?,
        'REJECTED': '已拒�?
    };
    return statusMap[status] || status;
}

// 加载个人资料
function loadProfile() {
    if (!currentUser) return;
    document.getElementById('profileUsername').value = currentUser.username;
    document.getElementById('profileNickname').value = currentUser.nickname || '';
    document.getElementById('profileAvatar').value = currentUser.avatar || '';
    document.getElementById('profileInterests').value = currentUser.interests || '';
}

// 更新个人资料
async function updateProfile() {
    if (!currentUser) return;

    const data = {
        userId: currentUser.userId,
        nickname: document.getElementById('profileNickname').value,
        avatar: document.getElementById('profileAvatar').value,
        interests: document.getElementById('profileInterests').value
    };

    const result = await api.updateUser(data);
    if (result.code === 200) {
        alert('资料更新成功');
        // 更新本地用户信息
        currentUser.nickname = data.nickname;
        currentUser.avatar = data.avatar;
        currentUser.interests = data.interests;
        document.getElementById('userInfo').textContent = `欢迎�?{currentUser.nickname || currentUser.username}`;
    } else {
        alert(result.message);
    }
}

// 初始�?- 检查登录状�?
(function init() {
    const userStr = localStorage.getItem('currentUser');
    if (!userStr) {
        // 未登录，跳转到登录页�?
        window.location.href = 'login.html';
        return;
    }
    
    try {
        currentUser = JSON.parse(userStr);
        document.getElementById('userInfo').textContent = `欢迎�?{currentUser.nickname || currentUser.username}`;
        loadAnimals();
    } catch (error) {
        console.error('解析用户信息失败:', error);
        window.location.href = 'login.html';
    }
})();


// 显示动物详情
async function showAnimalDetail(animalId) {
    const modal = document.getElementById('animalDetailModal');
    const content = document.getElementById('animalDetailContent');
    
    // 显示模态框和加载状�?
    modal.style.display = 'block';
    content.innerHTML = '<div class="detail-loading">加载�?..</div>';
    
    try {
        // 获取动物详情
        const result = await api.getAnimal(animalId);
        
        if (result.code === 200 && result.data) {
            const animal = result.data;
            
            // 检查是否已收藏
            let isFavorited = false;
            if (currentUser) {
                const favoriteResult = await api.checkFavorite(currentUser.userId, animalId);
                isFavorited = favoriteResult.data;
            }
            
            // 渲染详情内容
            content.innerHTML = `
                <div class="animal-detail">
                    <div class="animal-detail-header">
                        <div class="animal-detail-image">
                            ${animal.imageUrl 
                                ? `<img src="${animal.imageUrl}" alt="${animal.name}" 
                                       onerror="this.onerror=null;this.parentElement.innerHTML='<div style=\\'width:100%;height:100%;background:linear-gradient(135deg,#8B4513 0%,#5D3A1A 100%);display:flex;align-items:center;justify-content:center;font-size:96px;\\'>🐾</div>'">`
                                : '<div style="width:100%;height:100%;background:linear-gradient(135deg,#8B4513 0%,#5D3A1A 100%);display:flex;align-items:center;justify-content:center;font-size:96px;">🐾</div>'
                            }
                        </div>
                        <div class="animal-detail-info">
                            <div class="animal-detail-title">
                                <span>${animal.name}</span>
                                ${getDetailBadge(animal.endangeredLevel)}
                            </div>
                            <div class="animal-detail-meta">
                                <div class="animal-detail-meta-item">
                                    <span class="animal-detail-meta-label">学名�?/span>
                                    <span class="animal-detail-meta-value">${animal.scientificName || '未知'}</span>
                                </div>
                                <div class="animal-detail-meta-item">
                                    <span class="animal-detail-meta-label">濒危等级�?/span>
                                    <span class="animal-detail-meta-value">${animal.endangeredLevel || '未知'}</span>
                                </div>
                                <div class="animal-detail-meta-item">
                                    <span class="animal-detail-meta-label">栖息地：</span>
                                    <span class="animal-detail-meta-value">${animal.habitat || '未知'}</span>
                                </div>
                            </div>
                            <div class="animal-detail-actions">
                                ${currentUser ? `
                                    <button class="btn-favorite" onclick="toggleFavoriteInDetail(${animal.animalId})">
                                        ${isFavorited ? '�?取消收藏' : '�?收藏动物'}
                                    </button>
                                ` : ''}
                                <button class="btn-close" onclick="closeAnimalDetail()">关闭</button>
                            </div>
                        </div>
                    </div>
                    
                    ${animal.characteristics ? `
                        <div class="animal-detail-section">
                            <h3 class="animal-detail-section-title">🔍 特征描述</h3>
                            <div class="animal-detail-section-content">${animal.characteristics}</div>
                        </div>
                    ` : ''}
                    
                    ${animal.evolutionHistory ? `
                        <div class="animal-detail-section">
                            <h3 class="animal-detail-section-title">📜 演化历史</h3>
                            <div class="animal-detail-section-content">${animal.evolutionHistory}</div>
                        </div>
                    ` : ''}
                </div>
            `;
        } else {
            content.innerHTML = '<div class="detail-loading">加载失败，请重试</div>';
        }
    } catch (error) {
        console.error('加载动物详情失败:', error);
        content.innerHTML = '<div class="detail-loading">加载失败，请重试</div>';
    }
}

// 关闭动物详情
function closeAnimalDetail() {
    document.getElementById('animalDetailModal').style.display = 'none';
}

// 在详情页切换收藏状�?
async function toggleFavoriteInDetail(animalId) {
    if (!currentUser) {
        alert('请先登录');
        return;
    }

    const checkResult = await api.checkFavorite(currentUser.userId, animalId);
    if (checkResult.data) {
        const result = await api.removeFavorite(currentUser.userId, animalId);
        alert(result.message);
    } else {
        const result = await api.addFavorite({userId: currentUser.userId, animalId: animalId});
        alert(result.message);
    }
    
    // 重新加载详情以更新收藏状�?
    showAnimalDetail(animalId);
}

// 获取详情页濒危等级徽�?
function getDetailBadge(level) {
    const badges = {
        '灭绝': '<span class="animal-detail-badge" style="background:#000;">灭绝 EX</span>',
        '野外灭绝': '<span class="animal-detail-badge" style="background:#4a0e0e;">野外灭绝 EW</span>',
        '极危': '<span class="animal-detail-badge" style="background:#dc3545;">极危 CR</span>',
        '濒危': '<span class="animal-detail-badge" style="background:#fd7e14;">濒危 EN</span>',
        '易危': '<span class="animal-detail-badge" style="background:#ffc107;color:#333;">易危 VU</span>',
        '近危': '<span class="animal-detail-badge" style="background:#28a745;">近危 NT</span>',
        '无危': '<span class="animal-detail-badge" style="background:#17a2b8;">无危 LC</span>'
    };
    return badges[level] || '';
}

// 点击模态框外部关闭
window.onclick = function(event) {
    const modal = document.getElementById('animalDetailModal');
    if (event.target === modal) {
        closeAnimalDetail();
    }
}
