// ===== 全局工具函数 =====

let currentPage = 'dashboard';
let chartsMap = {};
const renderedPages = new Set();
let currentUser = null; // 当前登录用户
let currentRole = 'admin'; // 'admin' 或 'supplier'

// ===== 账号数据库 =====
const accounts = [
  // 教体局管理员
  { username: 'admin', password: '123456', role: 'admin', name: '教体局管理员', avatar: '局' },
  // 供应商账号（教体局已开通）
  { username: 'nongfeng', password: 'nf123456', role: 'supplier', name: '张经理', avatar: '农',
    company: '南郑区农丰蔬菜合作社', categories: '蔬菜、豆制品', phone: '139****6789', status: 'active' },
  { username: 'hengda', password: 'hd123456', role: 'supplier', name: '李经理', avatar: '恒',
    company: '恒达粮油批发部', categories: '米面油、调味品', phone: '138****2345', status: 'active' },
  { username: 'xinlv', password: 'xl123456', role: 'supplier', name: '王经理', avatar: '鑫',
    company: '鑫绿肉联有限公司', categories: '肉类', phone: '137****8901', status: 'active' },
  { username: 'qingmu', password: 'qm123456', role: 'supplier', name: '陈经理', avatar: '清',
    company: '清牧乳业南郑站', categories: '奶类', phone: '136****4567', status: 'active' },
];

// ===== 登录页面逻辑 =====

function switchLoginTab(role) {
  document.querySelectorAll('#loginTabs .login-tab').forEach(t => t.classList.remove('active'));
  if (role === 'admin') {
    document.querySelector('#loginTabs .login-tab:first-child').classList.add('active');
    document.getElementById('loginFormAdmin').style.display = '';
    document.getElementById('loginFormSupplier').style.display = 'none';
  } else {
    document.querySelector('#loginTabs .login-tab:last-child').classList.add('active');
    document.getElementById('loginFormAdmin').style.display = 'none';
    document.getElementById('loginFormSupplier').style.display = '';
  }
}

function doAdminLogin() {
  const username = document.getElementById('adminUsername').value.trim();
  const password = document.getElementById('adminPassword').value;
  const acc = accounts.find(a => a.username === username && a.password === password && a.role === 'admin');
  if (!acc) {
    showToast('用户名或密码错误', 'error');
    return;
  }
  currentUser = acc;
  currentRole = 'admin';
  enterPlatform();
}

function doSupplierLogin() {
  const username = document.getElementById('supplierUsername').value.trim();
  const password = document.getElementById('supplierPassword').value;
  const acc = accounts.find(a => a.username === username && a.password === password && a.role === 'supplier');
  if (!acc) {
    showToast('账号或密码错误，请联系教体局开通账号', 'error');
    return;
  }
  if (acc.status !== 'active') {
    showToast('该账号已被停用，请联系教体局', 'error');
    return;
  }
  currentUser = acc;
  currentRole = 'supplier';
  enterPlatform();
}

function enterPlatform() {
  // 隐藏登录页，显示主界面
  document.getElementById('loginPage').style.display = 'none';
  document.getElementById('sidebar').style.display = '';
  document.getElementById('mainContent').style.display = '';
  // 配置侧边栏
  configureSidebar();
  // 清除渲染缓存并渲染首页
  renderedPages.clear();
  switchPage(currentRole === 'supplier' ? 'supplier' : 'dashboard');
}

function doLogout() {
  showModal('退出登录', `
    <div style="text-align:center;padding:12px 0">
      <div style="font-size:48px;margin-bottom:12px">👋</div>
      <div style="font-size:15px;color:#1D2129;margin-bottom:6px">确认退出登录？</div>
      <div style="font-size:13px;color:#86909C">退出后需要重新输入账号密码</div>
    </div>
  `, '确认退出', () => {
    closeModal();
    currentUser = null;
    currentRole = 'admin';
    // 隐藏主界面，显示登录页
    document.getElementById('sidebar').style.display = 'none';
    document.getElementById('mainContent').style.display = 'none';
    document.getElementById('loginPage').style.display = '';
    // 清空密码
    document.getElementById('adminPassword').value = '';
    document.getElementById('supplierPassword').value = '';
    // 清除渲染缓存
    renderedPages.clear();
  });
}

// ===== 侧边栏配置 =====

function configureSidebar() {
  const nav = document.querySelector('.sidebar-nav');
  const isSupplier = currentRole === 'supplier';

  if (isSupplier) {
    nav.innerHTML = `
      <div class="nav-section-label">供应商工作台</div>
      <div class="nav-item active" data-page="supplier" onclick="switchPage('supplier')">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg>
        <span>我的报价</span>
      </div>
      <div class="nav-item" data-page="profile" onclick="switchPage('profile')">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
        <span>个人中心</span>
      </div>
    `;
    // 更新底部用户信息
    document.getElementById('sidebarUserAvatar').textContent = currentUser.avatar || '供';
    document.getElementById('sidebarUserName').textContent = currentUser.company || currentUser.name;
    document.getElementById('sidebarUserRole').textContent = '供应商 · ' + (currentUser.name || '');
    // 更新顶部 logo
    document.querySelector('.logo-title').textContent = '供应商平台';
    document.querySelector('.logo-sub').textContent = currentUser.company || '';
  } else {
    nav.innerHTML = `
      <div class="nav-section-label">监管中心</div>
      <div class="nav-item active" data-page="dashboard" onclick="switchPage('dashboard')">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/></svg>
        <span>监管总览</span>
      </div>
      <div class="nav-item" data-page="schools" onclick="switchPage('schools')">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3L1 9l11 6 9-4.91V17h2V9L12 3z"/></svg>
        <span>学校管理</span>
      </div>

      <div class="nav-section-label">采购管理</div>
      <div class="nav-item" data-page="purchase" onclick="switchPage('purchase')">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm7 13H5v-.23c0-.62.28-1.2.76-1.58C7.47 15.82 9.64 15 12 15s4.53.82 6.24 2.19c.48.38.76.97.76 1.58V19z"/></svg>
        <span>供应商管理</span>
      </div>
      <div class="nav-item" data-page="order" onclick="switchPage('order')">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg>
        <span>采购下单</span>
      </div>
      <div class="nav-item" data-page="supplier" onclick="switchPage('supplier')">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z"/></svg>
        <span>供应商报价</span>
      </div>

      <div class="nav-section-label">食堂管理</div>
      <div class="nav-item" data-page="inventory" onclick="switchPage('inventory')">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M20 6h-2.18c.07-.44.18-.86.18-1 0-2.21-1.79-4-4-4s-4 1.79-4 4c0 .14.11.56.18 1H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-6-3c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 13l-4-4 1.41-1.41L14 13.17l6.59-6.59L22 8l-8 8z"/></svg>
        <span>出入库管理</span>
      </div>
      <div class="nav-item" data-page="recipe" onclick="switchPage('recipe')">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M18.06 22.99h1.66c.84 0 1.53-.64 1.63-1.46L23 5.05h-5V1h-1.97v4.05h-4.97l.3 2.34c1.71.47 3.31 1.32 4.27 2.26 1.44 1.42 2.43 2.89 2.43 5.29v8.05zM1 21.99V21h15.03v.99c0 .55-.45 1-1.01 1H2.01c-.56 0-1.01-.45-1.01-1zm15.03-7c0-8-15.03-8-15.03 0h15.03zM1.02 17h15v2h-15z"/></svg>
        <span>食谱管理</span>
      </div>
      <div class="nav-item" data-page="meal" onclick="switchPage('meal')">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M20 4H4c-1.11 0-2 .89-2 2v12c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"/></svg>
        <span>学生消费对账</span>
      </div>
      <div class="nav-item" data-page="accompany" onclick="switchPage('accompany')">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
        <span>陪餐管理</span>
      </div>

      <div class="nav-section-label">财务管理</div>
      <div class="nav-item" data-page="finance" onclick="switchPage('finance')">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"/></svg>
        <span>供应商采购结算</span>
      </div>

      <div class="nav-section-label">食品安全</div>
      <div class="nav-item" data-page="safety" onclick="switchPage('safety')">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/></svg>
        <span>食品安全合规</span>
      </div>
      <div class="nav-item" data-page="sunshine" onclick="switchPage('sunshine')">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0 .39-.39.39-1.03 0-1.41l-1.06-1.06zm1.06-10.96c.39-.39.39-1.03 0-1.41-.39-.39-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06zM7.05 18.36c.39-.39.39-1.03 0-1.41-.39-.39-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06z"/></svg>
        <span>阳光厨房</span>
      </div>

      <div class="nav-section-label">分析报表</div>
      <div class="nav-item" data-page="report" onclick="switchPage('report')">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/></svg>
        <span>数据分析报表</span>
      </div>

      <div class="nav-section-label" style="margin-top:12px">系统</div>
      <div class="nav-item" data-page="system" onclick="switchPage('system')">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 00.12-.61l-1.92-3.32a.488.488 0 00-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 00-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 00-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58a.49.49 0 00-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1115.6 12 3.611 3.611 0 0112 15.6z"/></svg>
        <span>系统管理</span>
      </div>
    `;
    // 更新底部用户信息
    document.getElementById('sidebarUserAvatar').textContent = currentUser.avatar || '局';
    document.getElementById('sidebarUserName').textContent = currentUser.name || '教体局管理员';
    document.getElementById('sidebarUserRole').textContent = '超级管理员';
    // 更新顶部 logo
    document.querySelector('.logo-title').textContent = '智慧食堂';
    document.querySelector('.logo-sub').textContent = '南郑区教体局';
  }
}

// 页面渲染函数映射
const pageRenders = {
  dashboard: () => renderDashboard(),
  schools:   () => renderSchools(),
  purchase:  () => renderPurchase(),
  order:     () => renderOrder(),
  supplier:  () => renderSupplier(),
  inventory: () => renderInventory(),
  recipe:    () => renderRecipe(),
  meal:      () => renderMeal(),
  accompany: () => renderAccompany(),
  finance:   () => renderFinance(),
  safety:    () => renderSafety(),
  sunshine:  () => renderSunshine(),
  report:    () => renderReport(),
  system:    () => renderSystem(),
  profile:   () => renderProfile(),
};

function switchPage(page) {
  // 隐藏所有页面，移除导航激活态
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  // 激活目标页面与导航项
  const pageEl = document.getElementById('page-' + page);
  const navEl  = document.querySelector('[data-page="' + page + '"]');
  if (pageEl) pageEl.classList.add('active');
  if (navEl)  navEl.classList.add('active');

  currentPage = page;

  // 懒加载：首次访问时才渲染该页面
  // 部分页面数据会实时变化（订单、供应商），每次切换都重新渲染
  const alwaysRerender = ['order', 'supplier'];
  console.log(`switchPage: ${page}, rendered: ${renderedPages.has(page)}`);
  if (!renderedPages.has(page) || alwaysRerender.includes(page)) {
    if (!renderedPages.has(page)) renderedPages.add(page);
    // 用 requestAnimationFrame 确保 display:block 已生效后再渲染（图表尺寸正确）
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        try {
          console.log(`Rendering page: ${page}, renderer exists: ${!!pageRenders[page]}`);
          if (pageRenders[page]) {
            pageRenders[page]();
          } else {
            console.error(`Page renderer for '${page}' not found`);
          }
        } catch (err) {
          console.error(`Error rendering page '${page}':`, err);
        }
      });
    });
  }

  // 滚动回顶部
  const main = document.getElementById('mainContent');
  if (main) main.scrollTop = 0;
}

// showModal(title, bodyHTML, confirmText, onConfirm)
// confirmText=null 时隐藏确认按钮，cancelText=null 时隐藏取消按钮
function showModal(title, bodyHTML, confirmText, onConfirm, cancelText) {
  document.getElementById('modalTitle').innerHTML = title;
  document.getElementById('modalBody').innerHTML = bodyHTML;
  document.getElementById('modalOverlay').classList.add('show');
  document.getElementById('modal').classList.add('show');

  // 取消按钮控制
  const cancelBtn = document.getElementById('modalCancelBtn');
  if (cancelText === null || cancelText === undefined) {
    cancelBtn.style.display = 'none';
  } else {
    cancelBtn.style.display = '';
    cancelBtn.textContent = cancelText;
    cancelBtn.onclick = function(e) { if (e) e.stopPropagation(); closeModal(); };
  }

  // 确认按钮控制
  const confirmBtn = document.getElementById('modalConfirmBtn');
  if (confirmText === null || confirmText === undefined) {
    confirmBtn.style.display = 'none';
  } else {
    confirmBtn.style.display = '';
    confirmBtn.textContent = confirmText;
    confirmBtn.onclick = function(e) {
      if (e) e.stopPropagation();
      if (onConfirm) { onConfirm(); }
      else { closeModal(); }
    };
  }
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('show');
  document.getElementById('modal').classList.remove('show');
}

function showToast(msg, type) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'toast show' + (type ? ' toast-' + type : '');
  setTimeout(() => { t.className = 'toast'; }, 2800);
}

function renderChart(id, config) {
  if (typeof Chart === 'undefined') { console.warn('Chart.js 未加载，跳过图表渲染'); return; }
  if (chartsMap[id]) { chartsMap[id].destroy(); }
  const ctx = document.getElementById(id);
  if (!ctx) return;
  chartsMap[id] = new Chart(ctx, config);
}

// ===== 初始化 =====
window.onload = function() {
  // 默认显示登录页
  document.getElementById('loginPage').style.display = '';
  document.getElementById('sidebar').style.display = 'none';
  document.getElementById('mainContent').style.display = 'none';
};
