// 活动数据
const activities = [
  {
    id: 1,
    title: '“青春有你”校园歌手大赛',
    type: '文体活动',
    level: '校级',
    status: '报名中',
    college: '艺术学院',
    date: '2026-06-15',
    time: '19:00',
    location: '大学生活动中心',
    description: '为丰富校园文化生活，展现学生青春风采，特举办本次校园歌手大赛。',
    requirements: ['热爱音乐', '有舞台表演经验', '按时参加排练'],
    quota: 50,
    registered: 32,
    cover: '🎤'
  },
  {
    id: 2,
    title: '志愿服务进社区活动',
    type: '实践公益',
    level: '院级',
    status: '报名中',
    college: '人文教育学院',
    date: '2026-06-10',
    time: '08:00',
    location: '周边社区',
    description: '组织学生走进社区，开展志愿服务活动，传递爱心与温暖。',
    requirements: ['有爱心', '善于沟通', '身体素质良好'],
    quota: 30,
    registered: 18,
    cover: '🤝'
  },
  {
    id: 3,
    title: '创新创业项目路演',
    type: '创新创业',
    level: '省级',
    status: '未开始',
    college: '信息商务学院',
    date: '2026-06-20',
    time: '14:00',
    location: '创新创业中心',
    description: '展示优秀创新创业项目，角逐省级创新创业大赛名额。',
    requirements: ['有完整项目计划书', '团队成员3-5人', '准备路演PPT'],
    quota: 20,
    registered: 0,
    cover: '💡'
  },
  {
    id: 4,
    title: '春季运动会',
    type: '文体活动',
    level: '校级',
    status: '进行中',
    college: '体育学院',
    date: '2026-06-05',
    time: '08:30',
    location: '体育场',
    description: '一年一度的春季运动会，包含田赛、径赛等多种项目。',
    requirements: ['身体健康', '项目报名'],
    quota: 500,
    registered: 456,
    cover: '🏃'
  },
  {
    id: 5,
    title: '心理健康讲座',
    type: '思想成长',
    level: '校级',
    status: '报名中',
    college: '人文教育学院',
    date: '2026-06-12',
    time: '15:00',
    location: '学术报告厅',
    description: '特邀心理学专家讲解压力管理与情绪调节方法。',
    requirements: ['对此话题感兴趣', '能全程参与'],
    quota: 200,
    registered: 145,
    cover: '🧠'
  },
  {
    id: 6,
    title: '技能大赛培训',
    type: '创新创业',
    level: '国家级',
    status: '报名中',
    college: '数智科技产业学院',
    date: '2026-06-18',
    time: '09:00',
    location: '实训楼',
    description: '备战全国技能大赛，开展专业技能培训与指导。',
    requirements: ['相关专业学生', '有扎实基础', '吃苦耐劳'],
    quota: 15,
    registered: 10,
    cover: '🏆'
  },
  {
    id: 7,
    title: '班级篮球赛',
    type: '文体活动',
    level: '班级',
    status: '报名中',
    college: '体育学院',
    date: '2026-06-08',
    time: '16:00',
    location: '篮球场',
    description: '各班级篮球队激烈角逐，展现团队协作精神。',
    requirements: ['身体健康', '热爱篮球运动', '以班级为单位报名'],
    quota: 80,
    registered: 64,
    cover: '🏀'
  },
  {
    id: 8,
    title: '爱心义卖活动',
    type: '实践公益',
    level: '院级',
    status: '已结束',
    college: '学前教育学院',
    date: '2026-05-25',
    time: '10:00',
    location: '校园广场',
    description: '义卖所得全部捐给希望工程，帮助贫困地区儿童。',
    requirements: ['捐赠物品'],
    quota: 100,
    registered: 100,
    cover: '🎁'
  }
];

// 筛选状态
let currentFilters = {
  type: '全部',
  level: '全部',
  status: '全部'
};

// 筛选选项
const filterOptions = {
  type: ['全部', '文体活动', '思想成长', '实践公益', '创新创业', '荣誉获奖'],
  level: ['全部', '班级', '院级', '校级', '省级', '市级', '国家级'],
  status: ['全部', '未开始', '报名中', '签到中', '进行中', '已结束']
};

// 学院信息
const colleges = [
  { name: '人文教育学院', icon: '📚', color: '#3498db' },
  { name: '学前教育学院', icon: '👶', color: '#e74c3c' },
  { name: '信息商务学院', icon: '💼', color: '#2ecc71' },
  { name: '数智科技产业学院', icon: '🔬', color: '#9b59b6' },
  { name: '艺术学院', icon: '🎨', color: '#f39c12' },
  { name: '体育学院', icon: '⚽', color: '#1abc9c' }
];

// 报名记录数据
const signupRecords = [
  {
    id: 1,
    activityId: 8,
    signupTime: '2026-05-20 09:30',
    attendStatus: 'attended', // attended=已参加, missed=未参加
    signupStatus: 'completed' // completed=已报完
  },
  {
    id: 2,
    activityId: 4,
    signupTime: '2026-06-01 10:15',
    attendStatus: 'attended',
    signupStatus: 'completed'
  },
  {
    id: 3,
    activityId: 7,
    signupTime: '2026-06-03 14:20',
    attendStatus: 'missed',
    signupStatus: 'completed'
  },
  {
    id: 4,
    activityId: 1,
    signupTime: '2026-06-04 08:00',
    attendStatus: null, // 活动尚未开始
    signupStatus: 'completed'
  },
  {
    id: 5,
    activityId: 5,
    signupTime: '2026-06-04 08:45',
    attendStatus: null,
    signupStatus: 'completed'
  },
  {
    id: 6,
    activityId: 2,
    signupTime: '2026-06-04 09:00',
    attendStatus: null,
    signupStatus: 'completed'
  }
];

// 当前Tab
let currentSignupTab = 'all';

// 当前页面
let currentPage = 'home';

// 初始化
document.addEventListener('DOMContentLoaded', function() {
  renderColleges();
  renderFilters();
  renderActivities();
  renderSignupRecords();
  updateStats();
  setupEventListeners();
});

// 页面切换
function switchPage(pageName) {
  currentPage = pageName;
  // 切换页面显示
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const targetPage = document.getElementById(`page-${pageName}`);
  if (targetPage) targetPage.classList.add('active');
  // 切换导航高亮
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  const navLinks = document.querySelectorAll('.nav-links a');
  const pageIndex = { home: 0, 'my-signup': 1, publish: 2, profile: 3 };
  if (pageIndex[pageName] !== undefined && navLinks[pageIndex[pageName]]) {
    navLinks[pageIndex[pageName]].classList.add('active');
  }
  // 切换到我的报名时刷新数据
  if (pageName === 'my-signup') {
    renderSignupRecords();
    updateStats();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 更新统计数据
function updateStats() {
  const total = signupRecords.length;
  const attended = signupRecords.filter(r => r.attendStatus === 'attended').length;
  const missed = signupRecords.filter(r => r.attendStatus === 'missed').length;
  document.getElementById('stat-total').textContent = total;
  document.getElementById('stat-attended').textContent = attended;
  document.getElementById('stat-missed').textContent = missed;
}

// 渲染报名记录
function renderSignupRecords() {
  const container = document.getElementById('signup-records-container');
  let filtered = signupRecords;

  if (currentSignupTab === 'completed') {
    filtered = signupRecords.filter(r => r.signupStatus === 'completed');
  } else if (currentSignupTab === 'attended') {
    filtered = signupRecords.filter(r => r.attendStatus === 'attended');
  } else if (currentSignupTab === 'missed') {
    filtered = signupRecords.filter(r => r.attendStatus === 'missed');
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">📋</div>
        <div class="empty-text">暂无相关报名记录</div>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(record => {
    const activity = activities.find(a => a.id === record.activityId);
    if (!activity) return '';
    return `
      <div class="signup-record-card" onclick="showActivityDetail(${activity.id})">
        <div class="record-left">
          <div class="record-cover">${activity.cover}</div>
        </div>
        <div class="record-content">
          <div class="record-header">
            <h3 class="record-title">${activity.title}</h3>
            <span class="record-status-badge ${getRecordStatusClass(record)}">${getRecordStatusText(record)}</span>
          </div>
          <div class="record-meta">
            <span>🏛️ ${activity.college}</span>
            <span>📅 ${activity.date} ${activity.time}</span>
            <span>📍 ${activity.location}</span>
          </div>
          <div class="record-footer">
            <span class="record-signup-time">报名时间：${record.signupTime}</span>
            <span class="activity-badge ${getBadgeClass(activity.type)}">${activity.type}</span>
            <span class="activity-badge level">${activity.level}</span>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// 获取报名记录状态样式
function getRecordStatusClass(record) {
  const activity = activities.find(a => a.id === record.activityId);
  if (record.attendStatus === 'attended') return 'record-attended';
  if (record.attendStatus === 'missed') return 'record-missed';
  return 'record-waiting';
}

// 获取报名记录状态文字
function getRecordStatusText(record) {
  const activity = activities.find(a => a.id === record.activityId);
  if (record.attendStatus === 'attended') return '已参加';
  if (record.attendStatus === 'missed') return '未参加';
  if (activity && (activity.status === '已结束')) return '已报完';
  return '已报完';
}

// 渲染学院信息
function renderColleges() {
  const container = document.getElementById('colleges-container');
  container.innerHTML = colleges.map(college => `
    <div class="college-card" style="--college-color: ${college.color}">
      <div class="college-icon">${college.icon}</div>
      <div class="college-name">${college.name}</div>
    </div>
  `).join('');
}

// 渲染筛选器
function renderFilters() {
  Object.keys(filterOptions).forEach(filterType => {
    const container = document.getElementById(`${filterType}-filters`);
    container.innerHTML = filterOptions[filterType].map(option => `
      <button class="filter-btn ${currentFilters[filterType] === option ? 'active' : ''}" 
              data-filter="${filterType}" 
              data-value="${option}">
        ${option}
      </button>
    `).join('');
  });
}

// 渲染活动列表
function renderActivities() {
  const container = document.getElementById('activities-container');
  const filteredActivities = filterActivities();
  
  if (filteredActivities.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🔍</div>
        <div class="empty-text">暂无符合条件的活动</div>
      </div>
    `;
    return;
  }
  
  container.innerHTML = filteredActivities.map(activity => `
    <div class="activity-card" onclick="showActivityDetail(${activity.id})">
      <div class="activity-cover">${activity.cover}</div>
      <div class="activity-content">
        <div class="activity-header">
          <span class="activity-badge ${getBadgeClass(activity.type)}">${activity.type}</span>
          <span class="activity-badge level">${activity.level}</span>
          <span class="activity-badge status ${getStatusClass(activity.status)}">${activity.status}</span>
        </div>
        <h3 class="activity-title">${activity.title}</h3>
        <div class="activity-meta">
          <span class="meta-item">🏛️ ${activity.college}</span>
          <span class="meta-item">📅 ${activity.date}</span>
          <span class="meta-item">📍 ${activity.location}</span>
        </div>
        <div class="activity-progress">
          <div class="progress-info">
            <span>报名进度</span>
            <span>${activity.registered}/${activity.quota}</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width: ${(activity.registered/activity.quota)*100}%"></div>
          </div>
        </div>
        ${activity.status === '报名中' ? `<button class="signup-btn" onclick="event.stopPropagation(); showSignupForm(${activity.id})">立即报名</button>` : ''}
      </div>
    </div>
  `).join('');
}

// 筛选活动
function filterActivities() {
  return activities.filter(activity => {
    if (currentFilters.type !== '全部' && activity.type !== currentFilters.type) return false;
    if (currentFilters.level !== '全部' && activity.level !== currentFilters.level) return false;
    if (currentFilters.status !== '全部' && activity.status !== currentFilters.status) return false;
    return true;
  });
}

// 获取类型徽章样式
function getBadgeClass(type) {
  const classMap = {
    '文体活动': 'type-sports',
    '思想成长': 'type-growth',
    '实践公益': 'type-charity',
    '创新创业': 'type-innovation',
    '荣誉获奖': 'type-award'
  };
  return classMap[type] || '';
}

// 获取状态徽章样式
function getStatusClass(status) {
  const classMap = {
    '未开始': 'status-pending',
    '报名中': 'status-signup',
    '签到中': 'status-checkin',
    '进行中': 'status-ongoing',
    '已结束': 'status-ended'
  };
  return classMap[status] || '';
}

// 设置事件监听
function setupEventListeners() {
  document.addEventListener('click', function(e) {
    // 筛选按钮
    if (e.target.classList.contains('filter-btn')) {
      const filterType = e.target.dataset.filter;
      const value = e.target.dataset.value;
      currentFilters[filterType] = value;
      renderFilters();
      renderActivities();
    }

    // 导航切换
    if (e.target.closest('.nav-links a')) {
      e.preventDefault();
      const link = e.target.closest('.nav-links a');
      const text = link.textContent.trim();
      const pageMap = { '活动广场': 'home', '我的报名': 'my-signup', '活动发布': 'publish', '个人中心': 'profile' };
      if (pageMap[text]) switchPage(pageMap[text]);
    }

    // Tab切换
    if (e.target.classList.contains('signup-tab')) {
      currentSignupTab = e.target.dataset.tab;
      document.querySelectorAll('.signup-tab').forEach(t => t.classList.remove('active'));
      e.target.classList.add('active');
      renderSignupRecords();
    }

    // 关闭弹窗
    if (e.target.classList.contains('modal-overlay')) {
      closeModal();
    }
  });

  // 报名表单提交
  document.addEventListener('submit', function(e) {
    if (e.target.id === 'signup-form') {
      e.preventDefault();
      submitSignup(e.target);
    }
    if (e.target.id === 'publish-form') {
      e.preventDefault();
      submitPublish(e.target);
    }
  });
}

// 显示活动详情
function showActivityDetail(id) {
  const activity = activities.find(a => a.id === id);
  if (!activity) return;
  
  const modal = document.getElementById('modal');
  modal.innerHTML = `
    <div class="modal-content activity-detail">
      <button class="modal-close" onclick="closeModal()">×</button>
      <div class="detail-header">
        <div class="detail-cover">${activity.cover}</div>
        <div class="detail-title-wrap">
          <h2>${activity.title}</h2>
          <div class="detail-badges">
            <span class="activity-badge ${getBadgeClass(activity.type)}">${activity.type}</span>
            <span class="activity-badge level">${activity.level}</span>
            <span class="activity-badge status ${getStatusClass(activity.status)}">${activity.status}</span>
          </div>
        </div>
      </div>
      <div class="detail-info">
        <div class="info-item">
          <span class="info-label">主办学院</span>
          <span class="info-value">${activity.college}</span>
        </div>
        <div class="info-item">
          <span class="info-label">活动时间</span>
          <span class="info-value">${activity.date} ${activity.time}</span>
        </div>
        <div class="info-item">
          <span class="info-label">活动地点</span>
          <span class="info-value">${activity.location}</span>
        </div>
        <div class="info-item">
          <span class="info-label">报名人数</span>
          <span class="info-value">${activity.registered}/${activity.quota}人</span>
        </div>
      </div>
      <div class="detail-section">
        <h4>活动简介</h4>
        <p>${activity.description}</p>
      </div>
      <div class="detail-section">
        <h4>报名要求</h4>
        <ul class="requirements-list">
          ${activity.requirements.map(req => `<li>${req}</li>`).join('')}
        </ul>
      </div>
      <div class="detail-actions">
        ${activity.status === '报名中' ? 
          `<button class="btn-primary" onclick="closeModal(); showSignupForm(${activity.id})">立即报名</button>` : 
          `<button class="btn-disabled" disabled>${activity.status}</button>`}
        <button class="btn-secondary" onclick="closeModal()">关闭</button>
      </div>
    </div>
  `;
  modal.classList.add('active');
}

// 显示报名表单
function showSignupForm(id) {
  const activity = activities.find(a => a.id === id);
  if (!activity) return;
  
  const modal = document.getElementById('modal');
  modal.innerHTML = `
    <div class="modal-content signup-form-wrap">
      <button class="modal-close" onclick="closeModal()">×</button>
      <h2>活动报名</h2>
      <div class="signup-activity-info">
        <span class="signup-activity-icon">${activity.cover}</span>
        <span class="signup-activity-title">${activity.title}</span>
      </div>
      <form id="signup-form">
        <div class="form-group">
          <label>姓名 <span class="required">*</span></label>
          <input type="text" name="name" required placeholder="请输入您的姓名">
        </div>
        <div class="form-group">
          <label>学号 <span class="required">*</span></label>
          <input type="text" name="studentId" required placeholder="请输入您的学号">
        </div>
        <div class="form-group">
          <label>手机号 <span class="required">*</span></label>
          <input type="tel" name="phone" required placeholder="请输入您的手机号">
        </div>
        <div class="form-group">
          <label>班级 <span class="required">*</span></label>
          <input type="text" name="className" required placeholder="请输入您的班级">
        </div>
        <div class="form-group">
          <label>所属学院</label>
          <select name="college">
            ${colleges.map(c => `<option value="${c.name}">${c.name}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label>备注</label>
          <textarea name="remark" placeholder="如有特殊需求请在此说明" rows="3"></textarea>
        </div>
        <input type="hidden" name="activityId" value="${activity.id}">
        <div class="form-actions">
          <button type="submit" class="btn-primary">提交报名</button>
          <button type="button" class="btn-secondary" onclick="closeModal()">取消</button>
        </div>
      </form>
    </div>
  `;
  modal.classList.add('active');
}

// 提交报名
function submitSignup(form) {
  const formData = new FormData(form);
  const data = Object.fromEntries(formData);
  
  // 模拟提交
  alert(`报名成功！\n\n活动：${activities.find(a => a.id == data.activityId).title}\n姓名：${data.name}\n学号：${data.studentId}\n\n请准时参加活动！`);
  closeModal();
}

// 关闭弹窗
function closeModal() {
  document.getElementById('modal').classList.remove('active');
}

// 提交活动发布
function submitPublish(form) {
  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  // 收集面向群体（复选框）
  const audienceCheckboxes = form.querySelectorAll('input[name="audience"]:checked');
  const audience = Array.from(audienceCheckboxes).map(cb => cb.value);

  if (audience.length === 0) {
    alert('请至少选择一个面向群体！');
    return;
  }

  // 模拟发布成功
  alert(`活动发布成功！\n\n活动名称：${data.title}\n发布人：${data.publisher}\n学院：${data.college}\n类型：${data.type}\n级别：${data.level}\n面向群体：${audience.join('、')}\n活动学分：${data.credit || '无'}\n\n活动将在审核通过后上线展示。`);

  // 重置表单
  form.reset();
}

// 登录状态
let isLoggedIn = false;

// 显示登录弹窗
function showLoginModal() {
  const modal = document.getElementById('modal');
  modal.innerHTML = `
    <div class="modal-content signup-form-wrap">
      <button class="modal-close" onclick="closeModal()">×</button>
      <h2>用户登录</h2>
      <form id="login-form">
        <div class="form-group">
          <label>学号 <span class="required">*</span></label>
          <input type="text" name="studentId" required placeholder="请输入学号">
        </div>
        <div class="form-group">
          <label>密码 <span class="required">*</span></label>
          <input type="password" name="password" required placeholder="请输入密码">
        </div>
        <div class="form-actions">
          <button type="submit" class="btn-primary">登录</button>
          <button type="button" class="btn-secondary" onclick="closeModal()">取消</button>
        </div>
      </form>
    </div>
  `;
  modal.classList.add('active');
}

// 登录表单提交
document.addEventListener('submit', function(e) {
  if (e.target.id === 'login-form') {
    e.preventDefault();
    isLoggedIn = true;
    closeModal();
    updateProfileView();
    alert('登录成功！欢迎回来，张同学。');
  }
});

// 更新个人中心视图
function updateProfileView() {
  const loggedOutCard = document.getElementById('profile-logged-out');
  const loggedInCard = document.getElementById('profile-logged-in');
  if (loggedOutCard && loggedInCard) {
    if (isLoggedIn) {
      loggedOutCard.classList.add('hidden');
      loggedInCard.classList.remove('hidden');
    } else {
      loggedOutCard.classList.remove('hidden');
      loggedInCard.classList.add('hidden');
    }
  }
}

// 退出登录
function logout() {
  isLoggedIn = false;
  updateProfileView();
  alert('已退出登录。');
}
