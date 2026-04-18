// ===== 消息提醒中心 =====
// 与各模块真实交互的消息通知系统

// ---- 消息数据 ----
let notificationData = [
  // 采购订单类
  { id:'N001', type:'order', icon:'📦', iconBg:'notif-type-order', title:'新采购订单待审核', desc:'城关小学提交采购订单 CG20260415003，蔬菜类 3 项，预估金额 ¥2,860', time:'2026-04-15 14:32', read:false, page:'order', action:'去审核' },
  { id:'N002', type:'order', icon:'💰', iconBg:'notif-type-order', title:'供应商已报价', desc:'农丰配送对订单 CG20260415001 提交报价，白菜 ¥4.50/斤，土豆 ¥2.80/斤', time:'2026-04-15 13:15', read:false, page:'order', action:'查看报价' },
  { id:'N003', type:'order', icon:'✅', iconBg:'notif-type-order', title:'订单审核通过', desc:'大河坎小学订单 CG20260415002 已通过审核，已推送至供应商康福肉业', time:'2026-04-15 11:40', read:true, page:'order', action:'查看详情' },
  { id:'N004', type:'order', icon:'🚚', iconBg:'notif-type-order', title:'食材配送完成', desc:'协税镇中心小学订单 CG20260414008 全部食材已送达入库，操作人：李阿姨', time:'2026-04-15 09:20', read:true, page:'inventory', action:'查看出库' },

  // 风控预警类
  { id:'N005', type:'risk', icon:'⚠️', iconBg:'notif-type-risk', title:'限价预警 — 报价超限', desc:'农丰配送对 CG20260415001 报价白菜 ¥4.50/斤，超过限价 ¥4.00/斤 12.5%，需人工审核', time:'2026-04-15 13:15', read:false, page:'order', action:'去处理' },
  { id:'N006', type:'risk', icon:'🚫', iconBg:'notif-type-risk', title:'订单自动驳回', desc:'红寺坝镇中学 CG20260414012 猪肉报价 ¥28/斤超限价 40%，系统已自动驳回', time:'2026-04-14 16:30', read:false, page:'order', action:'查看原因' },
  { id:'N007', type:'risk', icon:'💸', iconBg:'notif-type-risk', title:'预算执行预警', desc:'城关小学 2026-04 月食材采购预算执行率已达 87.5%，剩余额度 ¥5,000', time:'2026-04-14 10:00', read:false, page:'report', action:'查看预算' },
  { id:'N008', type:'risk', icon:'⏰', iconBg:'notif-type-risk', title:'供应商合同即将到期', desc:'汉中顺康肉食品公司合同将于 2026-05-01 到期，请及时续约', time:'2026-04-13 09:00', read:true, page:'supplier', action:'去续约' },

  // 食安合规类
  { id:'N009', type:'safety', icon:'🛡️', iconBg:'notif-type-safety', title:'健康证即将过期', desc:'城关小学食堂 张大姐（切配岗）健康证将于 2026-05-10 到期，剩余 25 天', time:'2026-04-15 08:00', read:false, page:'safety', action:'去提醒' },
  { id:'N010', type:'safety', icon:'📋', iconBg:'notif-type-safety', title:'留样缺失提醒', desc:'红寺坝镇中学 2026-04-13 早餐未进行留样登记，请及时补录', time:'2026-04-14 07:30', read:false, page:'safety', action:'去补录' },
  { id:'N011', type:'safety', icon:'📸', iconBg:'notif-type-safety', title:'留样拍照未完成', desc:'红寺坝镇中学 2026-04-12 早餐留样未拍照留档，合规风险', time:'2026-04-13 08:00', read:true, page:'safety', action:'去补拍' },
  { id:'N012', type:'safety', icon:'✅', iconBg:'notif-type-safety', title:'晨检记录已提交', desc:'城关小学 2026-04-15 晨检记录已提交，全员正常，无异常', time:'2026-04-15 06:30', read:true, page:'safety', action:'查看记录' },

  // 系统类
  { id:'N013', type:'system', icon:'🔧', iconBg:'notif-type-system', title:'系统维护通知', desc:'平台将于 2026-04-16 02:00-04:00 进行系统升级维护，届时暂停服务', time:'2026-04-15 12:00', read:false, page:'system', action:'查看详情' },
  { id:'N014', type:'system', icon:'👤', iconBg:'notif-type-system', title:'新用户注册', desc:'供应商「鑫源粮油」已完成注册审核，分配账号 supplier_xy，可正常使用', time:'2026-04-14 15:00', read:true, page:'system', action:'查看用户' },
  { id:'N015', type:'system', icon:'📊', iconBg:'notif-type-system', title:'月度数据报表已生成', desc:'2026 年 3 月全区学校食堂运营月报已自动生成，可在数据分析报表中查看', time:'2026-04-01 00:05', read:true, page:'report', action:'查看报表' },

  // 财务类（归入 order 分类中显示）
  { id:'N016', type:'order', icon:'🧾', iconBg:'notif-type-finance', title:'周期对账单待确认', desc:'城关小学 2026 年 4 月第 2 周对账单已生成，应付 ¥12,680.00，请学校确认', time:'2026-04-15 10:00', read:false, page:'meal', action:'去对账' },
];

let currentNotifTab = 'all';
let notificationPanelOpen = false;

// ---- 通知配置 ----
const notificationSettings = {
  // 各消息类型开关
  types: {
    order:  { label: '采购订单', icon: '📦', enabled: true, desc: '新订单、报价、配送、对账等' },
    risk:   { label: '风控预警', icon: '⚠️', enabled: true, desc: '限价预警、自动驳回、预算预警、合同到期' },
    safety: { label: '食安合规', icon: '🛡️', enabled: true, desc: '健康证过期、留样缺失、晨检记录' },
    system: { label: '系统通知', icon: '🔧', enabled: true, desc: '系统维护、新用户、月报生成' },
  },
  // 全局通知方式
  methods: {
    sound:     { label: '消息提示音', desc: '收到新消息时播放提示音', enabled: true },
    badge:     { label: '铃铛角标', desc: '在铃铛图标上显示未读数量', enabled: true },
    desktop:   { label: '桌面推送', desc: '通过浏览器推送通知（需授权）', enabled: false },
    autoRead:  { label: '点击自动已读', desc: '点击消息后自动标记为已读', enabled: true },
  },
  // 免打扰
  quietHours: {
    enabled: false,
    start: '22:00',
    end: '08:00',
  },
  // 消息保留
  retentionDays: 30,
};

// ---- 面板开关 ----
function toggleNotificationPanel() {
  notificationPanelOpen = !notificationPanelOpen;
  const panel = document.getElementById('notificationPanel');
  const overlay = document.getElementById('notificationOverlay');
  if (notificationPanelOpen) {
    panel.classList.add('open');
    overlay.classList.add('open');
    renderNotificationList();
  } else {
    panel.classList.remove('open');
    overlay.classList.remove('open');
  }
}

// ---- 渲染消息列表 ----
function renderNotificationList() {
  const list = document.getElementById('notificationList');
  let filtered = notificationData;
  if (currentNotifTab !== 'all') {
    filtered = notificationData.filter(n => n.type === currentNotifTab);
  }

  // 未读排前面
  filtered.sort((a, b) => {
    if (a.read !== b.read) return a.read ? 1 : -1;
    return b.time.localeCompare(a.time);
  });

  if (filtered.length === 0) {
    list.innerHTML = `
      <div class="notif-empty">
        <div class="notif-empty-icon">📭</div>
        <div style="font-size:14px;font-weight:600">暂无消息</div>
        <div style="font-size:12px;margin-top:4px">当前分类没有新消息</div>
      </div>`;
    return;
  }

  list.innerHTML = filtered.map(n => `
    <div class="notification-item ${n.read ? '' : 'unread'}" onclick="handleNotificationClick('${n.id}')">
      <div class="notif-icon ${n.iconBg}">${n.icon}</div>
      <div class="notif-body">
        <div class="notif-title">${n.title}</div>
        <div class="notif-desc">${n.desc}</div>
        <div class="notif-meta">
          <span class="notif-time">${formatNotifTime(n.time)}</span>
          <span class="notif-action">${n.action}</span>
        </div>
      </div>
    </div>
  `).join('');

  updateNotificationBadge();
}

// ---- 格式化时间 ----
function formatNotifTime(timeStr) {
  const now = new Date();
  const t = new Date(timeStr);
  const diffMs = now - t;
  const diffMin = Math.floor(diffMs / 60000);
  const diffH = Math.floor(diffMs / 3600000);

  if (diffMin < 5) return '刚刚';
  if (diffMin < 60) return diffMin + ' 分钟前';
  if (diffH < 24) return diffH + ' 小时前';
  return timeStr.slice(5, 16); // MM-DD HH:mm
}

// ---- 点击消息 ----
function handleNotificationClick(id) {
  const n = notificationData.find(x => x.id === id);
  if (!n) return;

  // 标记已读
  n.read = true;
  renderNotificationList();

  // 关闭面板并跳转
  toggleNotificationPanel();
  if (n.page && typeof switchPage === 'function') {
    setTimeout(() => switchPage(n.page), 200);
  }
}

// ---- 全部已读 ----
function markAllNotificationsRead() {
  notificationData.forEach(n => n.read = true);
  renderNotificationList();
  showToast('已全部标记为已读', 'success');
}

// ---- 切换分类Tab ----
function switchNotificationTab(tab, el) {
  currentNotifTab = tab;
  document.querySelectorAll('.notification-tab').forEach(t => t.classList.remove('active'));
  if (el) el.classList.add('active');
  if (tab === 'settings') {
    renderNotificationSettings();
  } else {
    renderNotificationList();
  }
}

// ---- 通知设置渲染 ----
function renderNotificationSettings() {
  const list = document.getElementById('notificationList');
  const s = notificationSettings;

  list.innerHTML = `
    <div class="notif-settings">
      <!-- 消息类型开关 -->
      <div class="notif-settings-section">
        <div class="notif-settings-title">消息类型</div>
        <div class="notif-settings-desc">选择需要接收的消息类型，关闭后该类消息将不再推送</div>
        ${Object.entries(s.types).map(([key, cfg]) => `
          <div class="notif-setting-row">
            <div class="notif-setting-info">
              <span class="notif-setting-icon">${cfg.icon}</span>
              <div>
                <div class="notif-setting-label">${cfg.label}</div>
                <div class="notif-setting-desc">${cfg.desc}</div>
              </div>
            </div>
            <label class="notif-switch">
              <input type="checkbox" ${cfg.enabled ? 'checked' : ''} onchange="toggleNotifType('${key}', this.checked)">
              <span class="notif-slider"></span>
            </label>
          </div>
        `).join('')}
      </div>

      <!-- 通知方式 -->
      <div class="notif-settings-section">
        <div class="notif-settings-title">通知方式</div>
        <div class="notif-settings-desc">自定义消息提醒的展示方式</div>
        ${Object.entries(s.methods).map(([key, cfg]) => `
          <div class="notif-setting-row">
            <div class="notif-setting-info">
              <div>
                <div class="notif-setting-label">${cfg.label}</div>
                <div class="notif-setting-desc">${cfg.desc}</div>
              </div>
            </div>
            <label class="notif-switch">
              <input type="checkbox" ${cfg.enabled ? 'checked' : ''} onchange="toggleNotifMethod('${key}', this.checked)">
              <span class="notif-slider"></span>
            </label>
          </div>
        `).join('')}
      </div>

      <!-- 免打扰 -->
      <div class="notif-settings-section">
        <div class="notif-settings-title">免打扰</div>
        <div class="notif-settings-desc">在设定时间段内静默所有消息提醒</div>
        <div class="notif-setting-row">
          <div class="notif-setting-info">
            <div>
              <div class="notif-setting-label">开启免打扰</div>
              <div class="notif-setting-desc">免打扰期间不会播放声音和桌面推送</div>
            </div>
          </div>
          <label class="notif-switch">
            <input type="checkbox" ${s.quietHours.enabled ? 'checked' : ''} onchange="toggleQuietHours(this.checked)">
            <span class="notif-slider"></span>
          </label>
        </div>
        <div class="notif-setting-row" style="padding-left:20px;${s.quietHours.enabled ? '' : 'opacity:0.4;pointer-events:none'}" id="quietHoursTimeRow">
          <div class="notif-setting-info">
            <div>
              <div class="notif-setting-label">免打扰时段</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px">
            <input type="time" value="${s.quietHours.start}" class="notif-time-input" onchange="updateQuietTime('start', this.value)">
            <span style="color:#86909C;font-size:12px">至</span>
            <input type="time" value="${s.quietHours.end}" class="notif-time-input" onchange="updateQuietTime('end', this.value)">
          </div>
        </div>
      </div>

      <!-- 消息保留 -->
      <div class="notif-settings-section">
        <div class="notif-settings-title">消息管理</div>
        <div class="notif-settings-desc">管理已读消息的自动清理规则</div>
        <div class="notif-setting-row">
          <div class="notif-setting-info">
            <div>
              <div class="notif-setting-label">自动清理已读消息</div>
              <div class="notif-setting-desc">超过保留天数的已读消息将被自动清除</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px">
            <select class="notif-select" onchange="updateRetentionDays(this.value)">
              <option value="7" ${s.retentionDays===7?'selected':''}>7 天</option>
              <option value="14" ${s.retentionDays===14?'selected':''}>14 天</option>
              <option value="30" ${s.retentionDays===30?'selected':''}>30 天</option>
              <option value="60" ${s.retentionDays===60?'selected':''}>60 天</option>
              <option value="90" ${s.retentionDays===90?'selected':''}>90 天</option>
            </select>
          </div>
        </div>
        <div class="notif-setting-row">
          <div class="notif-setting-info">
            <div>
              <div class="notif-setting-label">手动清除</div>
              <div class="notif-setting-desc">清除所有已读消息（不可恢复）</div>
            </div>
          </div>
          <button class="notif-clear-btn" onclick="clearReadNotifications()">清除已读消息</button>
        </div>
      </div>
    </div>
  `;
}

// ---- 通知设置交互 ----
function toggleNotifType(type, enabled) {
  notificationSettings.types[type].enabled = enabled;
  showToast((enabled ? '已开启' : '已关闭') + '「' + notificationSettings.types[type].label + '」消息', enabled ? 'success' : 'warning');
  // 如果面板在消息列表模式下，立即刷新
  if (currentNotifTab !== 'settings' && notificationPanelOpen) {
    renderNotificationList();
  }
}

function toggleNotifMethod(method, enabled) {
  notificationSettings.methods[method].enabled = enabled;
  showToast((enabled ? '已开启' : '已关闭') + '「' + notificationSettings.methods[method].label + '」', enabled ? 'success' : 'warning');
}

function toggleQuietHours(enabled) {
  notificationSettings.quietHours.enabled = enabled;
  const row = document.getElementById('quietHoursTimeRow');
  if (row) {
    row.style.opacity = enabled ? '1' : '0.4';
    row.style.pointerEvents = enabled ? 'auto' : 'none';
  }
  showToast(enabled ? '免打扰已开启' : '免打扰已关闭', enabled ? 'success' : 'warning');
}

function updateQuietTime(which, value) {
  notificationSettings.quietHours[which] = value;
  showToast('免打扰时段已更新为 ' + notificationSettings.quietHours.start + ' - ' + notificationSettings.quietHours.end, 'success');
}

function updateRetentionDays(days) {
  notificationSettings.retentionDays = parseInt(days);
  showToast('已读消息保留天数已设为 ' + days + ' 天', 'success');
}

function clearReadNotifications() {
  const readCount = notificationData.filter(n => n.read).length;
  if (readCount === 0) {
    showToast('没有已读消息需要清除', 'warning');
    return;
  }
  showModal('清除已读消息', `
    <div style="text-align:center;padding:10px 0">
      <div style="font-size:36px;margin-bottom:12px">🗑️</div>
      <div style="font-size:14px;font-weight:600">确定清除所有已读消息吗？</div>
      <div style="font-size:12px;color:#F53F3F;margin-top:8px">将清除 ${readCount} 条已读消息，此操作不可恢复</div>
    </div>
  `, '确认清除', () => {
    notificationData = notificationData.filter(n => !n.read);
    updateNotificationBadge();
    renderNotificationSettings();
    showToast('已清除 ' + readCount + ' 条已读消息', 'success');
    closeModal();
  });
}

// ---- 更新角标 ----
function updateNotificationBadge() {
  // 只统计已开启类型的未读消息
  const unread = notificationData.filter(n => {
    if (n.read) return false;
    if (notificationSettings.types[n.type] && !notificationSettings.types[n.type].enabled) return false;
    return true;
  }).length;
  const badge = document.getElementById('notificationBadge');
  if (badge) {
    badge.textContent = unread > 99 ? '99+' : unread;
    badge.dataset.count = unread;
    if (unread === 0) badge.style.display = 'none';
    else badge.style.display = 'flex';
  }
  const countEl = document.getElementById('notificationCount');
  if (countEl) countEl.textContent = unread + ' 条未读';
}

// ---- 推送新消息（供各模块调用） ----
function pushNotification(options) {
  // options: { type, icon, iconBg, title, desc, page, action }

  // 检查该消息类型是否已关闭
  if (notificationSettings.types[options.type] && !notificationSettings.types[options.type].enabled) {
    return; // 类型已关闭，不推送
  }

  // 检查免打扰时段
  if (notificationSettings.quietHours.enabled) {
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    const [sh, sm] = notificationSettings.quietHours.start.split(':').map(Number);
    const [eh, em] = notificationSettings.quietHours.end.split(':').map(Number);
    const startMinutes = sh * 60 + sm;
    const endMinutes = eh * 60 + em;

    let inQuiet = false;
    if (startMinutes <= endMinutes) {
      inQuiet = currentMinutes >= startMinutes && currentMinutes < endMinutes;
    } else {
      // 跨午夜，如 22:00-08:00
      inQuiet = currentMinutes >= startMinutes || currentMinutes < endMinutes;
    }
    if (inQuiet) {
      // 免打扰期间：消息仍入库，但角标不更新，不播放声音/桌面推送
      const id = 'N' + String(notificationData.length + 1).padStart(3, '0');
      const timeStr = new Date().toISOString().slice(0, 16).replace('T', ' ');
      notificationData.unshift({
        id, type: options.type || 'system', icon: options.icon || '🔔',
        iconBg: options.iconBg || 'notif-type-system', title: options.title,
        desc: options.desc, time: timeStr, read: false,
        page: options.page || '', action: options.action || '查看',
      });
      return;
    }
  }

  const id = 'N' + String(notificationData.length + 1).padStart(3, '0');
  const now = new Date();
  const timeStr = now.getFullYear() + '-' +
    String(now.getMonth() + 1).padStart(2, '0') + '-' +
    String(now.getDate()).padStart(2, '0') + ' ' +
    String(now.getHours()).padStart(2, '0') + ':' +
    String(now.getMinutes()).padStart(2, '0');

  const msg = {
    id: id,
    type: options.type || 'system',
    icon: options.icon || '🔔',
    iconBg: options.iconBg || 'notif-type-system',
    title: options.title,
    desc: options.desc,
    time: timeStr,
    read: false,
    page: options.page || '',
    action: options.action || '查看',
  };

  notificationData.unshift(msg);

  // 更新角标（如果开启）
  if (notificationSettings.methods.badge.enabled) {
    updateNotificationBadge();
  }

  // 如果面板打开则刷新
  if (notificationPanelOpen) renderNotificationList();

  // Toast 提示（非免打扰时）
  showToast('📩 ' + options.title, 'success');

  // 桌面推送（如果开启且已授权）
  if (notificationSettings.methods.desktop.enabled && 'Notification' in window && Notification.permission === 'granted') {
    try {
      new Notification(options.title, { body: options.desc, icon: '🔔' });
    } catch(e) {}
  }
}

// ---- 初始化 ----
function initNotificationSystem() {
  updateNotificationBadge();
}

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(initNotificationSystem, 100);
});
