// 检查管理员登录状�?
function checkAdminAuth() {
    const adminUser = localStorage.getItem('adminUser');
    if (!adminUser) {
        window.location.href = 'admin-login.html';
        return null;
    }
    const admin = JSON.parse(adminUser);
    document.getElementById('adminInfo').textContent = `管理员：${admin.username}`;
    return admin;
}

// 打开动物编辑弹窗
function openAnimalModal(animalId = null) {
    document.getElementById('animalModal').style.display = 'block';
    document.body.style.overflow = 'hidden'; // 禁止背景滚动
    
    if (animalId) {
        document.getElementById('modalTitle').textContent = '编辑动物信息';
        editAnimal(animalId);
    } else {
        document.getElementById('modalTitle').textContent = '添加动物信息';
        clearForm();
    }
}

// 关闭动物编辑弹窗
function closeAnimalModal() {
    document.getElementById('animalModal').style.display = 'none';
    document.body.style.overflow = 'auto'; // 恢复背景滚动
    clearForm();
}

// 切换内容�?
function showSection(sectionName) {
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById(sectionName + 'Section').classList.add('active');

    if (sectionName === 'animals') loadAnimals();
    if (sectionName === 'posts') loadPosts();
    if (sectionName === 'comments') loadComments();
    if (sectionName === 'users') loadAllUsers();
    if (sectionName === 'feedback') loadAllFeedback();
    if (sectionName === 'stats') loadStats();
}

// 加载动物列表
async function loadAnimals() {
    const result = await api.getAnimals();
    if (result.code === 200) {
        renderAnimalTable(result.data);
    }
}

// 视图模式
let viewMode = 'table';

function toggleViewMode(mode) {
    viewMode = mode;
    
    // 更新按钮样式
    document.getElementById('tableViewBtn').style.background = mode === 'table' ? '#8B4513' : '#6c757d';
    document.getElementById('cardViewBtn').style.background = mode === 'card' ? '#8B4513' : '#6c757d';
    
    // 切换显示
    document.getElementById('animalTable').style.display = mode === 'table' ? 'table' : 'none';
    document.getElementById('animalCards').style.display = mode === 'card' ? 'grid' : 'none';
    
    // 重新加载数据
    loadAnimals();
}

// 渲染动物表格
function renderAnimalTable(animals) {
    if (viewMode === 'table') {
        const tbody = document.querySelector('#animalTable tbody');
        tbody.innerHTML = animals.map(animal => `
            <tr>
                <td>
                    ${animal.imageUrl 
                        ? `<img src="${animal.imageUrl}" alt="${animal.name}" style="width:60px;height:60px;object-fit:cover;border-radius:5px;" onerror="this.src='https://via.placeholder.com/60?text=No+Image'">`
                        : '<div style="width:60px;height:60px;background:#e9ecef;border-radius:5px;display:flex;align-items:center;justify-content:center;font-size:12px;color:#999;">无图�?/div>'
                    }
                </td>
                <td>${animal.animalId}</td>
                <td><strong>${animal.name}</strong></td>
                <td style="font-style:italic;color:#666;">${animal.scientificName || '-'}</td>
                <td>${getEndangeredBadge(animal.endangeredLevel)}</td>
                <td>${animal.habitat || '-'}</td>
                <td>
                    <button class="action-btn edit-btn" onclick="openAnimalModal(${animal.animalId})">✏️ 编辑</button>
                    <button class="action-btn delete-btn" onclick="deleteAnimal(${animal.animalId})">🗑�?删除</button>
                </td>
            </tr>
        `).join('');
    } else {
        renderAnimalCards(animals);
    }
}

// 渲染动物卡片
function renderAnimalCards(animals) {
    const container = document.getElementById('animalCards');
    container.style.display = 'grid';
    container.style.gridTemplateColumns = 'repeat(auto-fill, minmax(300px, 1fr))';
    container.style.gap = '20px';
    
    container.innerHTML = animals.map(animal => `
        <div style="background:white;border-radius:10px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.1);transition:transform 0.2s;" onmouseover="this.style.transform='translateY(-5px)'" onmouseout="this.style.transform='translateY(0)'">
            <div style="width:100%;height:200px;background:#f0f0f0;position:relative;">
                ${animal.imageUrl 
                    ? `<img src="${animal.imageUrl}" alt="${animal.name}" style="width:100%;height:100%;object-fit:cover;" onerror="this.onerror=null;this.src='https://via.placeholder.com/300x200?text=${encodeURIComponent(animal.name)}'">`
                    : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:48px;">🐾</div>`
                }
                <div style="position:absolute;top:10px;right:10px;">
                    ${getEndangeredBadge(animal.endangeredLevel)}
                </div>
            </div>
            <div style="padding:15px;">
                <h3 style="margin:0 0 5px 0;font-size:18px;">${animal.name}</h3>
                <p style="margin:0 0 10px 0;font-style:italic;color:#666;font-size:14px;">${animal.scientificName || '学名未知'}</p>
                <p style="margin:0 0 10px 0;color:#666;font-size:13px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">
                    ${animal.characteristics ? animal.characteristics.substring(0, 80) + '...' : '暂无描述'}
                </p>
                <p style="margin:0 0 15px 0;color:#999;font-size:12px;">
                    📍 ${animal.habitat || '栖息地未�?}
                </p>
                <div style="display:flex;gap:10px;">
                    <button onclick="openAnimalModal(${animal.animalId})" style="flex:1;padding:8px;background:#4CAF50;color:white;border:none;border-radius:5px;cursor:pointer;">✏️ 编辑</button>
                    <button onclick="deleteAnimal(${animal.animalId})" style="flex:1;padding:8px;background:#f44336;color:white;border:none;border-radius:5px;cursor:pointer;">🗑�?删除</button>
                </div>
            </div>
        </div>
    `).join('');
}

// 获取濒危等级徽章
function getEndangeredBadge(level) {
    const badges = {
        '灭绝': '<span style="background:#000;color:white;padding:4px 8px;border-radius:3px;font-size:12px;font-weight:bold;">灭绝 EX</span>',
        '野外灭绝': '<span style="background:#4a0e0e;color:white;padding:4px 8px;border-radius:3px;font-size:12px;font-weight:bold;">野外灭绝 EW</span>',
        '极危': '<span style="background:#dc3545;color:white;padding:4px 8px;border-radius:3px;font-size:12px;font-weight:bold;">极危 CR</span>',
        '濒危': '<span style="background:#fd7e14;color:white;padding:4px 8px;border-radius:3px;font-size:12px;font-weight:bold;">濒危 EN</span>',
        '易危': '<span style="background:#ffc107;color:#333;padding:4px 8px;border-radius:3px;font-size:12px;font-weight:bold;">易危 VU</span>',
        '近危': '<span style="background:#28a745;color:white;padding:4px 8px;border-radius:3px;font-size:12px;font-weight:bold;">近危 NT</span>',
        '无危': '<span style="background:#17a2b8;color:white;padding:4px 8px;border-radius:3px;font-size:12px;font-weight:bold;">无危 LC</span>'
    };
    return badges[level] || `<span style="background:#6c757d;color:white;padding:4px 8px;border-radius:3px;font-size:12px;">${level || '未知'}</span>`;
}

// 保存动物
async function saveAnimal() {
    const data = {
        animalId: document.getElementById('animalId').value || null,
        name: document.getElementById('animalName').value.trim(),
        scientificName: document.getElementById('scientificName').value.trim(),
        characteristics: document.getElementById('characteristics').value.trim(),
        evolutionHistory: document.getElementById('evolutionHistory').value.trim(),
        endangeredLevel: document.getElementById('endangeredLevel').value,
        habitat: document.getElementById('habitat').value.trim(),
        imageUrl: document.getElementById('imageUrl').value.trim()
    };

    if (!data.name) {
        alert('�?请输入物种名�?);
        return;
    }

    if (!data.endangeredLevel) {
        alert('�?请选择濒危等级');
        return;
    }

    const url = data.animalId ? `${API_BASE}/animal` : `${API_BASE}/animal`;
    const method = data.animalId ? 'PUT' : 'POST';

    try {
        const result = await fetch(url, {
            method: method,
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(data)
        }).then(r => r.json());

        if (result.code === 200) {
            alert('�?保存成功');
            closeAnimalModal();
            loadAnimals();
        } else {
            alert('�?' + result.message);
        }
    } catch (error) {
        alert('�?保存失败�? + error.message);
    }
}

// 编辑动物
async function editAnimal(id) {
    const result = await api.getAnimal(id);
    if (result.code === 200) {
        const animal = result.data;
        document.getElementById('animalId').value = animal.animalId;
        document.getElementById('animalName').value = animal.name;
        document.getElementById('scientificName').value = animal.scientificName || '';
        document.getElementById('characteristics').value = animal.characteristics || '';
        document.getElementById('evolutionHistory').value = animal.evolutionHistory || '';
        
        // 设置下拉框选中�?
        const levelSelect = document.getElementById('endangeredLevel');
        for (let i = 0; i < levelSelect.options.length; i++) {
            if (levelSelect.options[i].value === animal.endangeredLevel) {
                levelSelect.selectedIndex = i;
                break;
            }
        }
        
        document.getElementById('habitat').value = animal.habitat || '';
        document.getElementById('imageUrl').value = animal.imageUrl || '';
        
        // 显示图片预览
        previewImage();
    }
}

// 删除动物
async function deleteAnimal(id) {
    if (!confirm('确定要删除这个动物信息吗�?)) return;

    const result = await fetch(`${API_BASE}/animal/${id}`, {
        method: 'DELETE'
    }).then(r => r.json());

    if (result.code === 200) {
        alert('删除成功');
        loadAnimals();
    }
}

// 图片预览
function previewImage() {
    const url = document.getElementById('imageUrl').value;
    const preview = document.getElementById('imagePreview');
    const img = document.getElementById('previewImg');
    
    if (url) {
        img.src = url;
        img.onerror = function() {
            preview.style.display = 'none';
            alert('图片加载失败，请检查URL是否正确');
        };
        img.onload = function() {
            preview.style.display = 'block';
        };
    } else {
        preview.style.display = 'none';
    }
}

// 清空表单
function clearForm() {
    document.getElementById('animalId').value = '';
    document.getElementById('animalName').value = '';
    document.getElementById('scientificName').value = '';
    document.getElementById('characteristics').value = '';
    document.getElementById('evolutionHistory').value = '';
    document.getElementById('endangeredLevel').selectedIndex = 0;
    document.getElementById('habitat').value = '';
    document.getElementById('imageUrl').value = '';
    document.getElementById('imagePreview').style.display = 'none';
}

// 加载动态列�?
async function loadPosts() {
    const result = await api.getPosts();
    if (result.code === 200) {
        renderPostTable(result.data);
    }
}

// 渲染动态表�?
function renderPostTable(posts) {
    const tbody = document.querySelector('#postTable tbody');
    tbody.innerHTML = posts.map(post => `
        <tr>
            <td>${post.postId}</td>
            <td>${post.nickname || '匿名'}</td>
            <td>${post.content.substring(0, 50)}...</td>
            <td>${new Date(post.createTime).toLocaleString()}</td>
            <td>
                <button class="action-btn delete-btn" onclick="deletePost(${post.postId})">删除</button>
            </td>
        </tr>
    `).join('');
}

// 删除动�?
async function deletePost(id) {
    if (!confirm('确定要删除这条动态吗�?)) return;

    const result = await fetch(`${API_BASE}/post/${id}`, {
        method: 'DELETE'
    }).then(r => r.json());

    if (result.code === 200) {
        alert('删除成功');
        loadPosts();
    }
}

// 加载用户列表
async function loadUsers() {
    // 暂时使用空数组，需要后端提供用户列表API
    renderUserTable([]);
}

// 渲染用户表格
function renderUserTable(users) {
    const tbody = document.querySelector('#userTable tbody');
    if (users.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;">暂无用户数据</td></tr>';
        return;
    }
    tbody.innerHTML = users.map(user => `
        <tr>
            <td>${user.userId}</td>
            <td>${user.username}</td>
            <td>${user.nickname || '-'}</td>
            <td>${user.interests || '-'}</td>
            <td>${new Date(user.createTime).toLocaleString()}</td>
            <td>
                <button class="action-btn delete-btn" onclick="deleteUser(${user.userId})">删除</button>
            </td>
        </tr>
    `).join('');
}

// 加载所有用�?
async function loadAllUsers() {
    try {
        const result = await fetch(`${API_BASE}/user/all`).then(r => r.json());
        if (result.code === 200) {
            renderUserTable(result.data);
        } else {
            renderUserTable([]);
        }
    } catch (error) {
        console.error('加载用户失败:', error);
        renderUserTable([]);
    }
}

// 搜索用户
async function searchUsers() {
    const keyword = document.getElementById('userSearchKeyword').value;
    if (!keyword) {
        alert('请输入搜索关键词');
        return;
    }
    
    try {
        const result = await fetch(`${API_BASE}/user/search?keyword=${keyword}`).then(r => r.json());
        if (result.code === 200) {
            renderUserTable(result.data);
        } else {
            alert('搜索失败�? + result.message);
        }
    } catch (error) {
        alert('搜索出错�? + error.message);
    }
}

// 删除用户
async function deleteUser(id) {
    if (!confirm('确定要删除这个用户吗？此操作不可恢复！\n\n删除用户将同时删除：\n- 用户发布的所有动态\n- 用户的所有评论\n- 用户的好友关系\n- 用户的聊天记�?)) return;
    
    try {
        const result = await fetch(`${API_BASE}/user/${id}`, {
            method: 'DELETE'
        }).then(r => r.json());
        
        if (result.code === 200) {
            alert('删除成功');
            loadAllUsers();
        } else {
            alert('删除失败�? + result.message);
        }
    } catch (error) {
        alert('删除出错�? + error.message);
    }
}

// 加载评论列表
async function loadComments() {
    try {
        const result = await fetch(`${API_BASE}/comment/all`).then(r => r.json());
        if (result.code === 200) {
            renderCommentTable(result.data);
        } else {
            renderCommentTable([]);
        }
    } catch (error) {
        console.error('加载评论失败:', error);
        renderCommentTable([]);
    }
}

// 渲染评论表格
function renderCommentTable(comments) {
    const tbody = document.querySelector('#commentTable tbody');
    if (!comments || comments.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:#999;">暂无评论数据</td></tr>';
        return;
    }
    tbody.innerHTML = comments.map(comment => `
        <tr>
            <td>${comment.commentId}</td>
            <td>${comment.postId}</td>
            <td>${comment.nickname || comment.username || '匿名'}</td>
            <td>${comment.content.substring(0, 50)}${comment.content.length > 50 ? '...' : ''}</td>
            <td>${new Date(comment.createTime).toLocaleString()}</td>
            <td>
                <button class="action-btn delete-btn" onclick="deleteComment(${comment.commentId})">删除</button>
            </td>
        </tr>
    `).join('');
}

// 删除评论
async function deleteComment(id) {
    if (!confirm('确定要删除这条评论吗�?)) return;

    const result = await fetch(`${API_BASE}/comment/${id}`, {
        method: 'DELETE'
    }).then(r => r.json());

    if (result.code === 200) {
        alert('删除成功');
        loadComments();
    }
}

// 加载所有反�?
async function loadAllFeedback() {
    const result = await fetch(`${API_BASE}/feedback/all`).then(r => r.json());
    if (result.code === 200) {
        renderFeedbackTable(result.data);
    }
}

// 按状态加载反�?
async function loadFeedbackByStatus(status) {
    const result = await fetch(`${API_BASE}/feedback/all`).then(r => r.json());
    if (result.code === 200) {
        const filtered = result.data.filter(f => f.status === status);
        renderFeedbackTable(filtered);
    }
}

// 渲染反馈表格
function renderFeedbackTable(feedbacks) {
    const tbody = document.querySelector('#feedbackTable tbody');
    if (!feedbacks || feedbacks.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:#999;">暂无反馈数据</td></tr>';
        return;
    }
    tbody.innerHTML = feedbacks.map(feedback => `
        <tr>
            <td>${feedback.feedbackId}</td>
            <td>${feedback.userId}</td>
            <td>${feedback.content.substring(0, 80)}${feedback.content.length > 80 ? '...' : ''}</td>
            <td>${getStatusBadge(feedback.status)}</td>
            <td>${new Date(feedback.createTime).toLocaleString()}</td>
            <td>
                <select onchange="updateFeedbackStatus(${feedback.feedbackId}, this.value)" style="padding:5px;border:1px solid #ddd;border-radius:3px;">
                    <option value="PENDING" ${feedback.status === 'PENDING' ? 'selected' : ''}>待处�?/option>
                    <option value="PROCESSING" ${feedback.status === 'PROCESSING' ? 'selected' : ''}>处理�?/option>
                    <option value="COMPLETED" ${feedback.status === 'COMPLETED' ? 'selected' : ''}>已完�?/option>
                    <option value="REJECTED" ${feedback.status === 'REJECTED' ? 'selected' : ''}>已拒�?/option>
                </select>
            </td>
        </tr>
    `).join('');
}

function getStatusBadge(status) {
    const badges = {
        'PENDING': '<span style="background:#ffc107;color:#333;padding:3px 8px;border-radius:3px;font-size:12px;">待处�?/span>',
        'PROCESSING': '<span style="background:#17a2b8;color:white;padding:3px 8px;border-radius:3px;font-size:12px;">处理�?/span>',
        'COMPLETED': '<span style="background:#28a745;color:white;padding:3px 8px;border-radius:3px;font-size:12px;">已完�?/span>',
        'REJECTED': '<span style="background:#dc3545;color:white;padding:3px 8px;border-radius:3px;font-size:12px;">已拒�?/span>'
    };
    return badges[status] || status;
}

// 更新反馈状�?
async function updateFeedbackStatus(feedbackId, status) {
    const result = await fetch(`${API_BASE}/feedback/${feedbackId}/status`, {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({status: status})
    }).then(r => r.json());

    if (result.code === 200) {
        alert('状态更新成�?);
        loadAllFeedback();
    } else {
        alert('更新失败�? + result.message);
    }
}

// 加载统计数据
async function loadStats() {
    // 加载各项统计数据
    loadUserCount();
    loadAnimalCount();
    loadPostCount();
    loadPendingFeedbackCount();
    
    document.getElementById('lastUpdate').textContent = new Date().toLocaleString();
}

async function loadUserCount() {
    try {
        const result = await fetch(`${API_BASE}/user/all`).then(r => r.json());
        if (result.code === 200) {
            document.getElementById('totalUsers').textContent = result.data.length;
        } else {
            document.getElementById('totalUsers').textContent = '-';
        }
    } catch (error) {
        document.getElementById('totalUsers').textContent = '-';
    }
}

async function loadAnimalCount() {
    const result = await api.getAnimals();
    if (result.code === 200) {
        document.getElementById('totalAnimals').textContent = result.data.length;
    }
}

async function loadPostCount() {
    const result = await api.getPosts();
    if (result.code === 200) {
        document.getElementById('totalPosts').textContent = result.data.length;
    }
}

async function loadPendingFeedbackCount() {
    const result = await fetch(`${API_BASE}/feedback/all`).then(r => r.json());
    if (result.code === 200) {
        const pending = result.data.filter(f => f.status === 'PENDING').length;
        document.getElementById('pendingFeedback').textContent = pending;
    }
}

function logout() {
    localStorage.removeItem('adminUser');
    window.location.href = 'admin-login.html';
}

// 初始�?
checkAdminAuth();
loadAnimals();
