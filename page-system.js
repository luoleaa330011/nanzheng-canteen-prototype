// ===== 系统管理模块 =====
// 用户管理、角色权限、操作日志、系统配置

// ===== 用户数据 =====
const systemUsers = [
  { id:'U001', username:'admin', realName:'张建国', role:'超级管理员', dept:'南郑区教体局', phone:'0916-5510001', email:'zjg@nz.edu.cn', lastLogin:'2026-04-15 09:02', status:'启用', createdAt:'2026-01-01', loginCount:328 },
  { id:'U002', username:'monitor01', realName:'李监管', role:'监管员', dept:'南郑区教体局', phone:'0916-5510002', email:'ljg@nz.edu.cn', lastLogin:'2026-04-15 08:30', status:'启用', createdAt:'2026-01-15', loginCount:156 },
  { id:'U003', username:'school_cgxx', realName:'王晓明', role:'学校管理员', dept:'城关小学', phone:'0916-5523789', email:'wxm@cgxx.edu.cn', lastLogin:'2026-04-14 16:20', status:'启用', createdAt:'2026-02-01', loginCount:89 },
  { id:'U004', username:'school_hycz', realName:'赵丽华', role:'学校管理员', dept:'城关初中', phone:'0916-5534123', email:'zlh@hycz.edu.cn', lastLogin:'2026-04-15 07:45', status:'启用', createdAt:'2026-02-01', loginCount:72 },
  { id:'U005', username:'school_hskzx', realName:'刘建军', role:'学校管理员', dept:'大河坎小学', phone:'0916-5545678', email:'ljj@hsk.edu.cn', lastLogin:'2026-04-13 11:00', status:'启用', createdAt:'2026-02-15', loginCount:45 },
  { id:'U006', username:'school_hsbzx', realName:'陈红梅', role:'学校管理员', dept:'红寺坝镇中学', phone:'0916-5556789', email:'chm@hsb.edu.cn', lastLogin:'2026-04-10 09:30', status:'启用', createdAt:'2026-02-15', loginCount:38 },
  { id:'U007', username:'chef_wang', realName:'王师傅', role:'食堂操作员', dept:'城关小学', phone:'138****5678', email:'', lastLogin:'2026-04-15 06:30', status:'启用', createdAt:'2026-03-01', loginCount:120 },
  { id:'U008', username:'chef_zhang', realName:'张师傅', role:'食堂操作员', dept:'城关小学', phone:'139****9012', email:'', lastLogin:'2026-04-14 06:45', status:'启用', createdAt:'2026-03-01', loginCount:98 },
  { id:'U009', username:'supplier_nf', realName:'农丰配送', role:'供应商', dept:'南郑绿源蔬菜配送中心', phone:'139****3456', email:'nf@lyveg.com', lastLogin:'2026-04-15 08:00', status:'启用', createdAt:'2026-03-15', loginCount:56 },
  { id:'U010', username:'supplier_kf', realName:'康福肉业', role:'供应商', dept:'汉中顺康肉食品公司', phone:'136****7890', email:'kf@skmeat.com', lastLogin:'2026-04-12 07:50', status:'启用', createdAt:'2026-03-15', loginCount:42 },
  { id:'U011', username:'test_user', realName:'测试账户', role:'监管员', dept:'南郑区教体局', phone:'', email:'', lastLogin:'2026-03-20 14:00', status:'停用', createdAt:'2026-03-20', loginCount:5 },
];

// ===== 角色权限定义 =====
const rolePermissions = [
  {
    role: '超级管理员', icon: '👑', color: '#F53F3F', userCount: 1, desc: '系统最高权限，管理所有模块和用户',
    permissions: [
      { module: '监管总览', access: true, desc: '查看全区运营数据' },
      { module: '学校管理', access: true, desc: '增删改查学校信息' },
      { module: '供应商管理', access: true, desc: '管理供应商资质与合同' },
      { module: '采购下单', access: true, desc: '审批采购订单' },
      { module: '供应商报价', access: true, desc: '查看所有报价' },
      { module: '出入库管理', access: true, desc: '查看全区出入库' },
      { module: '食谱管理', access: true, desc: '查看/审核食谱' },
      { module: '周期对账', access: true, desc: '查看全区对账' },
      { module: '食品安全合规', access: true, desc: '查看全部食安数据' },
      { module: '阳光厨房', access: true, desc: '查看全部监控' },
      { module: '数据分析报表', access: true, desc: '查看+导出全部报表' },
      { module: '系统管理', access: true, desc: '用户/角色/配置全权限' },
    ]
  },
  {
    role: '监管员', icon: '🔍', color: '#165DFF', userCount: 2, desc: '教体局监管人员，可查看全区数据，不可修改系统配置',
    permissions: [
      { module: '监管总览', access: true, desc: '查看全区运营数据' },
      { module: '学校管理', access: true, desc: '查看学校信息' },
      { module: '供应商管理', access: true, desc: '查看供应商信息' },
      { module: '采购下单', access: true, desc: '查看采购订单' },
      { module: '供应商报价', access: true, desc: '查看所有报价' },
      { module: '出入库管理', access: true, desc: '查看全区出入库' },
      { module: '食谱管理', access: true, desc: '查看食谱' },
      { module: '周期对账', access: true, desc: '查看对账' },
      { module: '食品安全合规', access: true, desc: '查看食安数据' },
      { module: '阳光厨房', access: true, desc: '查看监控' },
      { module: '数据分析报表', access: true, desc: '查看+导出报表' },
      { module: '系统管理', access: false, desc: '无权限' },
    ]
  },
  {
    role: '学校管理员', icon: '🏫', color: '#00B42A', userCount: 4, desc: '学校食堂管理员，管理本校相关业务',
    permissions: [
      { module: '监管总览', access: false, desc: '仅查看本校数据' },
      { module: '学校管理', access: true, desc: '查看本校信息' },
      { module: '供应商管理', access: false, desc: '查看本校供应商' },
      { module: '采购下单', access: true, desc: '管理本校采购' },
      { module: '供应商报价', access: true, desc: '查看本校报价' },
      { module: '出入库管理', access: true, desc: '管理本校出入库' },
      { module: '食谱管理', access: true, desc: '管理本校食谱' },
      { module: '周期对账', access: true, desc: '查看本校对账' },
      { module: '食品安全合规', access: true, desc: '管理本校食安' },
      { module: '阳光厨房', access: true, desc: '查看本校监控' },
      { module: '数据分析报表', access: false, desc: '仅查看本校报表' },
      { module: '系统管理', access: false, desc: '无权限' },
    ]
  },
  {
    role: '食堂操作员', icon: '👨‍🍳', color: '#FF7D00', userCount: 2, desc: '食堂日常操作人员，仅出入库和食谱相关',
    permissions: [
      { module: '监管总览', access: false, desc: '无权限' },
      { module: '学校管理', access: false, desc: '无权限' },
      { module: '供应商管理', access: false, desc: '无权限' },
      { module: '采购下单', access: false, desc: '无权限' },
      { module: '供应商报价', access: false, desc: '无权限' },
      { module: '出入库管理', access: true, desc: '管理出入库' },
      { module: '食谱管理', access: true, desc: '查看食谱' },
      { module: '周期对账', access: false, desc: '无权限' },
      { module: '食品安全合规', access: true, desc: '留样记录/健康证' },
      { module: '阳光厨房', access: false, desc: '无权限' },
      { module: '数据分析报表', access: false, desc: '无权限' },
      { module: '系统管理', access: false, desc: '无权限' },
    ]
  },
  {
    role: '供应商', icon: '🚚', color: '#7B2FBE', userCount: 2, desc: '供应商账号，仅报价和配送相关',
    permissions: [
      { module: '监管总览', access: false, desc: '无权限' },
      { module: '学校管理', access: false, desc: '无权限' },
      { module: '供应商管理', access: false, desc: '无权限' },
      { module: '采购下单', access: false, desc: '无权限' },
      { module: '供应商报价', access: true, desc: '管理自己的报价' },
      { module: '出入库管理', access: false, desc: '无权限' },
      { module: '食谱管理', access: false, desc: '无权限' },
      { module: '周期对账', access: false, desc: '无权限' },
      { module: '食品安全合规', access: false, desc: '无权限' },
      { module: '阳光厨房', access: false, desc: '无权限' },
      { module: '数据分析报表', access: false, desc: '无权限' },
      { module: '系统管理', access: false, desc: '无权限' },
    ]
  },
];

// ===== 操作日志数据 =====
const operationLogs = [
  { time:'2026-04-15 14:02', user:'admin', realName:'张建国', role:'超级管理员', action:'导出报表', detail:'导出【采购订单明细】Excel', ip:'192.168.1.100', module:'数据分析报表' },
  { time:'2026-04-15 13:45', user:'admin', realName:'张建国', role:'超级管理员', action:'修改配置', detail:'更新限价预警阈值：超过限价5%→8%', ip:'192.168.1.100', module:'系统管理' },
  { time:'2026-04-15 11:30', user:'school_cgxx', realName:'王晓明', role:'学校管理员', action:'提交订单', detail:'提交采购订单 CG20260415003（蔬菜·城关小学）', ip:'192.168.1.52', module:'采购下单' },
  { time:'2026-04-15 10:15', user:'supplier_nf', realName:'农丰配送', role:'供应商', action:'提交报价', detail:'订单 CG20260415001 报价 ¥4.50/斤', ip:'10.0.0.88', module:'供应商报价' },
  { time:'2026-04-15 09:50', user:'admin', realName:'张建国', role:'超级管理员', action:'审核订单', detail:'审核通过订单 CG20260413005（蛋类·城关小学）', ip:'192.168.1.100', module:'采购下单' },
  { time:'2026-04-15 09:30', user:'chef_wang', realName:'王师傅', role:'食堂操作员', action:'入库登记', detail:'大白菜 30斤 入库（采购 CG20260413001）', ip:'192.168.1.55', module:'出入库管理' },
  { time:'2026-04-15 08:30', user:'monitor01', realName:'李监管', role:'监管员', action:'查看数据', detail:'查看城关小学留样记录', ip:'192.168.1.102', module:'食品安全合规' },
  { time:'2026-04-15 08:00', user:'supplier_nf', realName:'农丰配送', role:'供应商', action:'用户登录', detail:'供应商登录成功', ip:'10.0.0.88', module:'系统' },
  { time:'2026-04-14 17:30', user:'admin', realName:'张建国', role:'超级管理员', action:'新增用户', detail:'创建用户 supplier_kf（康福肉业·供应商）', ip:'192.168.1.100', module:'系统管理' },
  { time:'2026-04-14 16:20', user:'school_cgxx', realName:'王晓明', role:'学校管理员', action:'编辑食谱', detail:'修改 2026-04-14 周一午餐食谱', ip:'192.168.1.52', module:'食谱管理' },
  { time:'2026-04-14 15:10', user:'admin', realName:'张建国', role:'超级管理员', action:'修改权限', detail:'调整角色【食堂操作员】- 新增阳光厨房查看权限', ip:'192.168.1.100', module:'系统管理' },
  { time:'2026-04-14 14:00', user:'monitor01', realName:'李监管', role:'监管员', action:'导出报表', detail:'导出【从业人员健康证汇总】Excel', ip:'192.168.1.102', module:'数据分析报表' },
];

// ===== 系统配置数据 =====
const systemConfigs = {
  basic: {
    platformName: '南郑区学校食堂智慧监管平台',
    version: 'V1.0.0',
    organization: '南郑区教育体育局',
    adminEmail: 'admin@nz.edu.cn',
    serverUrl: 'https://canteen.nz-edu.cn',
    dataBackup: '每日凌晨 02:00 自动备份',
  },
  security: {
    passwordMinLen: 8,
    passwordRequireUpper: true,
    passwordRequireNumber: true,
    passwordRequireSpecial: false,
    loginFailLock: 5,
    lockDuration: 30,
    sessionTimeout: 120,
    enableCaptcha: true,
    enableTwoFactor: false,
  },
};

// ===== 当前Tab状态 =====
let systemCurrentTab = 'users';

// ===== 主渲染函数 =====
function renderSystem() {
  const page = document.getElementById('page-system');
  page.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <div class="page-title">系统管理</div>
        <div class="page-subtitle">用户权限 · 操作日志 · 系统配置 · 平台运维</div>
      </div>
      <div class="page-actions">
        <div style="display:flex;align-items:center;gap:6px;font-size:12px;color:#86909C">
          <span style="width:8px;height:8px;border-radius:50%;background:#00B42A;display:inline-block"></span>
          系统运行正常
          <span style="margin-left:8px">当前用户：admin（超级管理员）</span>
        </div>
      </div>
    </div>

    <!-- 统计卡片 -->
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:20px">
      <div class="stat-card" style="border-top:3px solid #165DFF">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div>
            <div class="stat-card-value" style="color:#165DFF">${systemUsers.length}</div>
            <div class="stat-card-label">用户总数</div>
          </div>
          <div style="font-size:28px">👥</div>
        </div>
        <div style="font-size:11px;color:#00B42A;margin-top:8px">${systemUsers.filter(u => u.status === '启用').length} 启用 · ${systemUsers.filter(u => u.status === '停用').length} 停用</div>
      </div>
      <div class="stat-card" style="border-top:3px solid #7B2FBE">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div>
            <div class="stat-card-value" style="color:#7B2FBE">${rolePermissions.length}</div>
            <div class="stat-card-label">角色类型</div>
          </div>
          <div style="font-size:28px">🔑</div>
        </div>
        <div style="font-size:11px;color:#86909C;margin-top:8px">${rolePermissions.map(r => r.role).join(' / ')}</div>
      </div>
      <div class="stat-card" style="border-top:3px solid #FF7D00">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div>
            <div class="stat-card-value" style="color:#FF7D00">${operationLogs.length}</div>
            <div class="stat-card-label">今日操作</div>
          </div>
          <div style="font-size:28px">📝</div>
        </div>
        <div style="font-size:11px;color:#86909C;margin-top:8px">最近操作：${operationLogs[0].action}</div>
      </div>
      <div class="stat-card" style="border-top:3px solid #00B42A">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div>
            <div class="stat-card-value" style="color:#00B42A">30</div>
            <div class="stat-card-label">安全运行天数</div>
          </div>
          <div style="font-size:28px">🛡️</div>
        </div>
        <div style="font-size:11px;color:#86909C;margin-top:8px">最近备份：今日 02:00</div>
      </div>
    </div>

    <!-- Tab -->
    <div class="tabs">
      <div class="tab-item ${systemCurrentTab==='users'?'active':''}" onclick="switchSystemTab('users',this)">👥 用户管理</div>
      <div class="tab-item ${systemCurrentTab==='roles'?'active':''}" onclick="switchSystemTab('roles',this)">🔑 角色权限</div>
      <div class="tab-item ${systemCurrentTab==='logs'?'active':''}" onclick="switchSystemTab('logs',this)">📝 操作日志</div>
      <div class="tab-item ${systemCurrentTab==='config'?'active':''}" onclick="switchSystemTab('config',this)">⚙️ 系统配置</div>
    </div>
    <div id="systemTabContent"></div>
  `;
  switchSystemTab(systemCurrentTab);
}

function switchSystemTab(tab, el) {
  systemCurrentTab = tab;
  if (el) {
    document.querySelectorAll('#page-system .tab-item').forEach(t => t.classList.remove('active'));
    el.classList.add('active');
  } else {
    document.querySelectorAll('#page-system .tab-item').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('#page-system .tab-item').forEach(t => {
      if (t.textContent.includes(tab === 'users' ? '用户管理' : tab === 'roles' ? '角色权限' : tab === 'logs' ? '操作日志' : '系统配置')) t.classList.add('active');
    });
  }
  const content = document.getElementById('systemTabContent');
  const btn = document.getElementById('systemPageActions');
  if (tab === 'users') content.innerHTML = renderSystemUsers();
  else if (tab === 'roles') content.innerHTML = renderSystemRoles();
  else if (tab === 'logs') content.innerHTML = renderSystemLogs();
  else if (tab === 'config') content.innerHTML = renderSystemConfig();
}

// ===== 用户管理 =====
function renderSystemUsers() {
  return `
    <div class="card">
      <div class="search-bar">
        <input class="filter-select" type="text" placeholder="搜索用户名/姓名/学校..." style="width:260px;padding:8px 12px;border:1.5px solid #E5E6EB;border-radius:10px;font-size:13px">
        <select class="filter-select">
          <option value="">全部角色</option>
          ${rolePermissions.map(r => '<option>' + r.role + '</option>').join('')}
        </select>
        <select class="filter-select">
          <option value="">全部状态</option>
          <option>启用</option>
          <option>停用</option>
        </select>
        <button class="btn btn-primary" onclick="showAddSystemUser()">+ 新增用户</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>用户名</th><th>姓名</th><th>角色</th><th>所属单位</th><th>联系电话</th><th>最近登录</th><th>状态</th><th>操作</th>
            </tr>
          </thead>
          <tbody>
            ${systemUsers.map(u => {
              const roleDef = rolePermissions.find(r => r.role === u.role);
              const roleColor = roleDef ? roleDef.color : '#86909C';
              return `
              <tr>
                <td><code style="font-size:12px;background:#F2F3F5;padding:2px 6px;border-radius:4px">${u.username}</code></td>
                <td style="font-weight:600">${u.realName}</td>
                <td><span style="display:inline-block;padding:2px 8px;border-radius:6px;font-size:11px;font-weight:600;color:${roleColor};background:${roleColor}14">${u.role}</span></td>
                <td style="font-size:12px">${u.dept}</td>
                <td style="font-size:12px">${u.phone || '—'}</td>
                <td style="font-size:12px;color:#86909C">${u.lastLogin}</td>
                <td><span style="display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:6px;font-size:11px;font-weight:600;color:${u.status==='启用'?'#00B42A':'#F53F3F'};background:${u.status==='启用'?'#E8F8ED':'#FFECE8'}">${u.status==='启用'?'●':'○'} ${u.status}</span></td>
                <td>
                  <div style="display:flex;gap:4px">
                    <button class="btn btn-sm btn-ghost" onclick="showEditSystemUser('${u.id}')">编辑</button>
                    <button class="btn btn-sm btn-ghost" style="color:#F53F3F" onclick="toggleSystemUserStatus('${u.id}')">${u.status==='启用'?'停用':'启用'}</button>
                  </div>
                </td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function showAddSystemUser() {
  showModal('新增用户', `
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">用户名 <span class="required">*</span></label>
        <input class="form-control" id="sysNewUsername" placeholder="登录用户名">
      </div>
      <div class="form-group">
        <label class="form-label">姓名 <span class="required">*</span></label>
        <input class="form-control" id="sysNewRealname" placeholder="真实姓名">
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">角色 <span class="required">*</span></label>
        <select class="form-control" id="sysNewRole">
          ${rolePermissions.map(r => '<option>' + r.role + '</option>').join('')}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">所属单位 <span class="required">*</span></label>
        <input class="form-control" id="sysNewDept" placeholder="学校名称或部门">
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">联系电话</label>
        <input class="form-control" id="sysNewPhone" placeholder="手机号码">
      </div>
      <div class="form-group">
        <label class="form-label">邮箱</label>
        <input class="form-control" id="sysNewEmail" placeholder="邮箱地址">
      </div>
    </div>
    <div class="form-group">
      <label class="form-label">初始密码</label>
      <input class="form-control" type="password" value="Nz@2026edu" readonly style="background:#F7F8FA">
      <div style="font-size:11px;color:#86909C;margin-top:4px">默认密码：Nz@2026edu，首次登录后需修改</div>
    </div>
  `, '创建用户', () => {
    const username = document.getElementById('sysNewUsername').value;
    const realname = document.getElementById('sysNewRealname').value;
    if (!username || !realname) { showToast('请填写必填项', 'warning'); return; }
    systemUsers.push({
      id: 'U' + String(systemUsers.length + 1).padStart(3, '0'),
      username, realName: realname,
      role: document.getElementById('sysNewRole').value,
      dept: document.getElementById('sysNewDept').value,
      phone: document.getElementById('sysNewPhone').value,
      email: document.getElementById('sysNewEmail').value,
      lastLogin: '—', status: '启用',
      createdAt: new Date().toISOString().slice(0, 10),
      loginCount: 0
    });
    showToast('用户 ' + realname + ' 创建成功', 'success');
    closeModal();
    renderSystem();
  });
}

function showEditSystemUser(id) {
  const u = systemUsers.find(x => x.id === id);
  if (!u) return;
  showModal('编辑用户 - ' + u.realName, `
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">用户名</label>
        <input class="form-control" value="${u.username}" readonly style="background:#F7F8FA">
      </div>
      <div class="form-group">
        <label class="form-label">姓名</label>
        <input class="form-control" id="sysEditRealname" value="${u.realName}">
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">角色</label>
        <select class="form-control" id="sysEditRole">
          ${rolePermissions.map(r => '<option' + (r.role === u.role ? ' selected' : '') + '>' + r.role + '</option>').join('')}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">所属单位</label>
        <input class="form-control" id="sysEditDept" value="${u.dept}">
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">联系电话</label>
        <input class="form-control" id="sysEditPhone" value="${u.phone}">
      </div>
      <div class="form-group">
        <label class="form-label">邮箱</label>
        <input class="form-control" id="sysEditEmail" value="${u.email}">
      </div>
    </div>
    <div style="background:#FFF7E8;border-radius:10px;padding:12px;margin-top:8px">
      <div style="font-size:12px;color:#FF7D00;font-weight:600;margin-bottom:4px">⚠️ 安全操作</div>
      <div style="display:flex;gap:8px">
        <button class="btn btn-sm btn-ghost" onclick="showToast('密码已重置为默认密码','success')">重置密码</button>
        <button class="btn btn-sm btn-ghost" onclick="showToast('已强制该用户下线','success')">强制下线</button>
      </div>
    </div>
  `, '保存修改', () => {
    u.realName = document.getElementById('sysEditRealname').value;
    u.role = document.getElementById('sysEditRole').value;
    u.dept = document.getElementById('sysEditDept').value;
    u.phone = document.getElementById('sysEditPhone').value;
    u.email = document.getElementById('sysEditEmail').value;
    showToast('用户信息已更新', 'success');
    closeModal();
    renderSystem();
  });
}

function toggleSystemUserStatus(id) {
  const u = systemUsers.find(x => x.id === id);
  if (!u) return;
  const newStatus = u.status === '启用' ? '停用' : '启用';
  showModal(newStatus === '停用' ? '停用用户' : '启用用户', `
    <div style="text-align:center;padding:10px 0">
      <div style="font-size:36px;margin-bottom:12px">${newStatus === '停用' ? '⚠️' : '✅'}</div>
      <div style="font-size:14px;font-weight:600">确定要${newStatus}用户 <b>${u.realName}</b> 吗？</div>
      <div style="font-size:12px;color:#86909C;margin-top:6px">用户名：${u.username} · ${u.dept}</div>
      ${newStatus === '停用' ? '<div style="font-size:12px;color:#F53F3F;margin-top:8px">停用后该用户将无法登录系统</div>' : ''}
    </div>
  `, '确认' + newStatus, () => {
    u.status = newStatus;
    showToast('用户 ' + u.realName + ' 已' + newStatus, 'success');
    closeModal();
    renderSystem();
  });
}

// ===== 角色权限 =====
function renderSystemRoles() {
  return `
    <div style="display:grid;gap:16px">
      ${rolePermissions.map(role => `
        <div class="card" style="border-left:4px solid ${role.color}">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
            <div style="display:flex;align-items:center;gap:12px">
              <span style="font-size:28px">${role.icon}</span>
              <div>
                <div style="font-weight:700;font-size:15px;color:${role.color}">${role.role}</div>
                <div style="font-size:12px;color:#86909C">${role.desc}</div>
              </div>
              <span style="padding:2px 10px;background:${role.color}14;color:${role.color};border-radius:8px;font-size:11px;font-weight:600">${role.userCount} 人</span>
            </div>
            <button class="btn btn-sm btn-ghost" onclick="showToast('权限编辑功能演示','success')">编辑权限</button>
          </div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">
            ${role.permissions.map(p => `
              <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;background:${p.access ? '#F7F8FA' : '#FFF5F5'};border-radius:8px;font-size:12px">
                <span>${p.module}</span>
                <span style="font-weight:600;color:${p.access ? '#00B42A' : '#C9CDD4'}">${p.access ? '✅ 有' : '— 无'}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

// ===== 操作日志 =====
function renderSystemLogs() {
  return `
    <div class="card">
      <div class="search-bar">
        <input class="filter-select" type="text" placeholder="搜索操作内容..." style="width:260px;padding:8px 12px;border:1.5px solid #E5E6EB;border-radius:10px;font-size:13px">
        <select class="filter-select" id="logUserFilter">
          <option value="">全部用户</option>
          ${[...new Set(operationLogs.map(l => l.realName))].map(n => '<option>' + n + '</option>').join('')}
        </select>
        <select class="filter-select">
          <option value="">全部模块</option>
          ${[...new Set(operationLogs.map(l => l.module))].map(m => '<option>' + m + '</option>').join('')}
        </select>
        <select class="filter-select">
          <option value="">全部操作</option>
          ${[...new Set(operationLogs.map(l => l.action))].map(a => '<option>' + a + '</option>').join('')}
        </select>
        <button class="btn btn-ghost" onclick="showToast('日志已刷新','success')">🔄 刷新</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>时间</th><th>操作人</th><th>角色</th><th>操作类型</th><th>详细内容</th><th>模块</th><th>IP</th></tr>
          </thead>
          <tbody>
            ${operationLogs.map(l => `
              <tr>
                <td style="font-size:12px;white-space:nowrap;color:#86909C">${l.time}</td>
                <td style="font-weight:600">${l.realName}</td>
                <td><span style="font-size:11px;color:#86909C">${l.role}</span></td>
                <td><span style="display:inline-block;padding:2px 8px;border-radius:6px;font-size:11px;background:#E8F0FF;color:#165DFF;font-weight:600">${l.action}</span></td>
                <td style="font-size:12px;max-width:280px">${l.detail}</td>
                <td style="font-size:11px;color:#86909C">${l.module}</td>
                <td><code style="font-size:11px;color:#86909C;background:#F2F3F5;padding:1px 6px;border-radius:4px">${l.ip}</code></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// ===== 系统配置 =====
function renderSystemConfig() {
  const cfg = systemConfigs;
  return `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
      <!-- 基本信息 -->
      <div class="card">
        <div class="card-header"><div class="card-title">🏢 基本信息</div></div>
        <div style="display:grid;gap:14px">
          <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #F2F3F5">
            <div><div style="font-size:12px;color:#86909C">平台名称</div><div style="font-weight:600;font-size:13px">${cfg.basic.platformName}</div></div>
            <button class="btn btn-sm btn-ghost" onclick="showToast('编辑功能演示','success')">修改</button>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #F2F3F5">
            <div><div style="font-size:12px;color:#86909C">系统版本</div><div style="font-weight:600;font-size:13px">${cfg.basic.version}</div></div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #F2F3F5">
            <div><div style="font-size:12px;color:#86909C">管理单位</div><div style="font-weight:600;font-size:13px">${cfg.basic.organization}</div></div>
            <button class="btn btn-sm btn-ghost" onclick="showToast('编辑功能演示','success')">修改</button>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #F2F3F5">
            <div><div style="font-size:12px;color:#86909C">管理员邮箱</div><div style="font-weight:600;font-size:13px">${cfg.basic.adminEmail}</div></div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0">
            <div><div style="font-size:12px;color:#86909C">数据备份</div><div style="font-weight:600;font-size:13px">${cfg.basic.dataBackup}</div></div>
          </div>
        </div>
      </div>

      <!-- 安全设置 -->
      <div class="card">
        <div class="card-header"><div class="card-title">🔐 安全设置</div></div>
        <div style="display:grid;gap:14px">
          <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #F2F3F5">
            <div><div style="font-size:12px;color:#86909C">密码最小长度</div><div style="font-weight:600;font-size:13px">${cfg.security.passwordMinLen} 位</div></div>
            <button class="btn btn-sm btn-ghost" onclick="showToast('编辑功能演示','success')">修改</button>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #F2F3F5">
            <div><div style="font-size:12px;color:#86909C">登录失败锁定</div><div style="font-weight:600;font-size:13px">连续 ${cfg.security.loginFailLock} 次失败后锁定 ${cfg.security.lockDuration} 分钟</div></div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #F2F3F5">
            <div><div style="font-size:12px;color:#86909C">会话超时</div><div style="font-weight:600;font-size:13px">${cfg.security.sessionTimeout} 分钟无操作自动退出</div></div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #F2F3F5">
            <div><div style="font-size:12px;color:#86909C">登录验证码</div><div style="font-weight:600;font-size:13px;color:${cfg.security.enableCaptcha?'#00B42A':'#F53F3F'}">${cfg.security.enableCaptcha?'已开启':'已关闭'}</div></div>
            <button class="btn btn-sm btn-ghost" onclick="showToast('切换功能演示','success')">${cfg.security.enableCaptcha?'关闭':'开启'}</button>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0">
            <div><div style="font-size:12px;color:#86909C">双因素认证</div><div style="font-weight:600;font-size:13px;color:${cfg.security.enableTwoFactor?'#00B42A':'#F53F3F'}">${cfg.security.enableTwoFactor?'已开启':'已关闭'}</div></div>
            <button class="btn btn-sm btn-ghost" onclick="showToast('切换功能演示','success')">${cfg.security.enableTwoFactor?'关闭':'开启'}</button>
          </div>
        </div>
      </div>

    </div>
  `;
}
