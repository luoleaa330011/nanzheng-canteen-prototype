// ===== 陪餐记录管理 =====
// 功能：学校自主管理陪餐记录，支持二维码快捷录入和月度付款结算
// 使用角色：学校食堂管理员

// 陪餐记录数据存储（按学校隔离）
let accompanyData = [];
let accompanyPaymentData = []; // 付款申请记录
let accompanyQRCodeList = []; // 学校生成的二维码列表

// 当前登录学校（实际应从登录态获取）
let currentSchool = '城关小学';

// 二维码基础URL配置 - 请根据实际情况修改
// 部署到服务器后，请将此地址改为实际的服务器地址，例如：
// const QR_BASE_URL = 'http://192.168.1.100:8080';
// const QR_BASE_URL = 'https://your-domain.com';
// 
// 获取当前页面基础URL（自动适配本地文件和服务器环境）
function getQRBaseUrl() {
  // 如果是本地文件协议，使用本机IP作为默认
  // 手机和电脑需要在同一WiFi网络下
  if (window.location.protocol === 'file:') {
    // 使用本机IP地址，手机和电脑需在同一网络
    return 'http://192.168.3.102:8888';
  }
  // 否则使用当前 origin
  return window.location.origin;
}
const QR_BASE_URL = getQRBaseUrl();

// 初始化演示数据
function initAccompanyData() {
  const recipes = ['红烧肉/炒白菜/西红柿蛋花汤/米饭', '鱼香肉丝/清炒豆角/玉米汤/米饭', '宫保鸡丁/炒土豆丝/紫菜汤/米饭'];
  
  accompanyData = [
    { id: 'AC20260417001', school: '城关小学', location: '一楼学生食堂', person: '张校长', recipe: recipes[0], amount: 15.00, target: '三年级（2）班学生', startTime: '2026-04-17 11:30', endTime: '2026-04-17 12:00', beforePhoto: true, afterPhoto: true, feeling: '菜品口味适中，学生用餐秩序良好，食堂卫生状况优秀。', status: '已完成', createTime: '2026-04-17 12:05', source: 'manual', createBy: '食堂管理员' },
    { id: 'AC20260416002', school: '城关小学', location: '一楼学生食堂', person: '李老师', recipe: recipes[1], amount: 15.00, target: '四年级（1）班学生', startTime: '2026-04-16 11:30', endTime: '2026-04-16 12:00', beforePhoto: true, afterPhoto: true, feeling: '食材新鲜，营养搭配合理。', status: '已完成', createTime: '2026-04-16 12:10', source: 'qrcode', qrId: 'QR001', createBy: '扫码录入' },
    { id: 'AC20260415003', school: '城关小学', location: '二楼教工餐厅', person: '王主任', recipe: recipes[2], amount: 18.00, target: '五年级（3）班学生', startTime: '2026-04-15 11:45', endTime: '2026-04-15 12:15', beforePhoto: true, afterPhoto: false, feeling: '', status: '已完成', createTime: '2026-04-15 11:25', source: 'qrcode', qrId: 'QR002', createBy: '扫码录入' },
    { id: 'AC20260410004', school: '城关小学', location: '一楼学生食堂', person: '赵副校长', recipe: recipes[0], amount: 15.00, target: '一年级（1）班学生', startTime: '2026-04-10 11:30', endTime: '2026-04-10 12:00', beforePhoto: true, afterPhoto: true, feeling: '陪餐过程顺利，学生用餐文明。', status: '已完成', createTime: '2026-04-10 12:05', source: 'manual', createBy: '食堂管理员' },
    { id: 'AC20260409005', school: '城关小学', location: '一楼学生食堂', person: '钱老师', recipe: recipes[1], amount: 15.00, target: '二年级（2）班学生', startTime: '2026-04-09 11:30', endTime: '2026-04-09 12:00', beforePhoto: true, afterPhoto: true, feeling: '整体满意。', status: '已完成', createTime: '2026-04-09 12:10', source: 'qrcode', qrId: 'QR001', createBy: '扫码录入' },
  ];

  // 二维码列表
  accompanyQRCodeList = [
    { id: 'QR001', school: '城关小学', location: '一楼学生食堂', defaultAmount: 15.00, status: '启用中', createTime: '2026-04-01 09:00', scanCount: 12, url: `${QR_BASE_URL || window.location.origin}/accompany-scan.html?qr=QR001` },
    { id: 'QR002', school: '城关小学', location: '二楼教工餐厅', defaultAmount: 18.00, status: '启用中', createTime: '2026-04-01 09:00', scanCount: 5, url: `${QR_BASE_URL || window.location.origin}/accompany-scan.html?qr=QR002` },
    { id: 'QR003', school: '城关小学', location: '一楼学生食堂-家长通道', defaultAmount: 15.00, status: '已停用', createTime: '2026-03-01 10:00', scanCount: 8, url: `${QR_BASE_URL || window.location.origin}/accompany-scan.html?qr=QR003` },
  ];
  
  // 从 localStorage 加载扫码提交的记录
  loadScannedRecords();
}

// 从 localStorage 加载扫码提交的记录
function loadScannedRecords() {
  const stored = localStorage.getItem('accompanyData');
  if (stored) {
    const scannedRecords = JSON.parse(stored);
    // 合并数据，避免重复
    scannedRecords.forEach(record => {
      const exists = accompanyData.find(r => r.id === record.id);
      if (!exists) {
        accompanyData.unshift(record);
      }
    });
  }
}

// 监听 localStorage 变化，实时更新列表
window.addEventListener('storage', function(e) {
  if (e.key === 'accompanyData') {
    loadScannedRecords();
    renderAccompany();
  }
});

// 渲染陪餐管理页面
function renderAccompany() {
  const el = document.getElementById('page-accompany');
  if (!el) return;
  
  // 计算当前学校统计数据
  const currentMonth = new Date().toISOString().slice(0, 7);
  const schoolRecords = accompanyData.filter(r => r.school === currentSchool && r.createTime.startsWith(currentMonth));
  const totalRecords = schoolRecords.length;
  const totalAmount = schoolRecords.reduce((sum, r) => sum + r.amount, 0);
  
  el.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <div class="page-title">陪餐管理</div>
        <div class="page-subtitle">${currentSchool} · 陪餐记录管理</div>
      </div>
      <div class="page-actions">
        <button class="btn btn-secondary" onclick="showAccompanyQRGenerator()" style="margin-right:8px">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" style="margin-right:4px;vertical-align:middle"><path d="M3 11h8V3H3v8zm2-6h4v4H5V5zM3 21h8v-8H3v8zm2-6h4v4H5v-4zM13 3v8h8V3h-8zm6 6h-4V5h4v4zM13 13h2v2h-2zM15 15h2v2h-2zM13 17h2v2h-2zM17 13h2v2h-2zM19 15h2v2h-2zM17 17h2v2h-2zM15 19h2v2h-2zM19 19h2v2h-2z"/></svg>
          生成陪餐二维码
        </button>
        <button class="btn btn-primary" onclick="showAddAccompany()">+ 手动新增陪餐</button>
      </div>
    </div>

    <!-- 统计概览 -->
    <div class="stats-grid" style="grid-template-columns:repeat(2,1fr);margin-bottom:16px">
      <div class="stat-card" style="border-top:3px solid #165DFF">
        <div style="font-size:26px;margin-bottom:4px">🍽️</div>
        <div class="stat-card-value" style="color:#165DFF">${totalRecords}</div>
        <div class="stat-card-label">本月陪餐次数</div>
      </div>
      <div class="stat-card" style="border-top:3px solid #00B42A">
        <div style="font-size:26px;margin-bottom:4px">💰</div>
        <div class="stat-card-value" style="color:#00B42A">¥${totalAmount.toFixed(2)}</div>
        <div class="stat-card-label">本月陪餐金额</div>
      </div>
    </div>

    <div id="accompanyTabContent">${renderAccompanyRecordsTab()}</div>
  `;
}

// 陪餐记录列表 Tab
function renderAccompanyRecordsTab() {
  const currentMonth = new Date().toISOString().slice(0, 7);
  const filteredData = accompanyData.filter(r => r.school === currentSchool && r.createTime.startsWith(currentMonth));
  
  return `
    <div class="card">
      <div class="search-bar" style="flex-wrap:wrap;gap:10px">
        <select class="filter-select" id="accompanyLocationFilter" onchange="filterAccompanyTable()" style="min-width:140px">
          <option value="">全部食堂位置</option>
          <option>一楼学生食堂</option>
          <option>二楼教工餐厅</option>
        </select>
        <button class="btn btn-secondary" onclick="exportAccompanyExcel()" style="margin-left:auto">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" style="margin-right:4px;vertical-align:middle"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>
          导出Excel
        </button>
        <input type="date" class="filter-select" id="accompanyDateFilter" onchange="filterAccompanyTable()" style="padding:8px 12px;border:1.5px solid #E5E6EB;border-radius:10px;font-size:13px">
        <div class="search-input-wrap" style="flex:1;min-width:200px">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
          <input type="text" class="search-input" id="accompanySearchInput" placeholder="搜索陪餐人、食谱..." onkeyup="filterAccompanyTable()">
        </div>
      </div>
      
      <div class="table-wrap">
        <table id="accompanyTable">
          <thead>
            <tr>
              <th>记录编号</th>
              <th>食堂位置</th>
              <th>陪餐人</th>
              <th>陪餐时间</th>
              <th>陪餐对象</th>
              <th>金额</th>
              <th>拍照</th>
              <th>来源</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody id="accompanyTableBody">
            ${filteredData.map(r => renderAccompanyRow(r)).join('')}
          </tbody>
        </table>
        ${filteredData.length === 0 ? '<div style="text-align:center;padding:40px;color:#86909C">暂无陪餐记录</div>' : ''}
      </div>
    </div>
  `;
}

// 渲染单行数据
function renderAccompanyRow(r) {
  const sourceIcon = r.source === 'qrcode' ? '<span title="扫码录入">📱</span>' : '<span title="手动录入">✏️</span>';
  const photoStatus = r.beforePhoto && r.afterPhoto ? '<span style="color:#00B42A">✓</span>' :
                      r.beforePhoto || r.afterPhoto ? '<span style="color:#FF7D00">△</span>' :
                      '<span style="color:#F53F3F">✗</span>';

  return `
    <tr data-id="${r.id}">
      <td><span style="font-family:monospace;color:#165DFF;font-weight:600;font-size:12px">${r.id}</span></td>
      <td>${r.location}</td>
      <td style="font-weight:600">${r.person}</td>
      <td style="font-size:12px">
        <div>${r.startTime.split(' ')[0]}</div>
        <div style="color:#86909C">${r.startTime.split(' ')[1]} - ${r.endTime.split(' ')[1]}</div>
      </td>
      <td style="font-size:12px;max-width:120px">${r.target}</td>
      <td style="font-weight:600;color:#165DFF">¥${r.amount.toFixed(2)}</td>
      <td style="text-align:center">${photoStatus}</td>
      <td style="text-align:center">${sourceIcon}</td>
      <td>
        <button class="btn btn-sm btn-ghost" onclick="showAccompanyDetail('${r.id}')">详情</button>
        <button class="btn btn-sm btn-ghost" onclick="editAccompanyRecord('${r.id}')" style="margin-left:4px">编辑</button>
        <button class="btn btn-sm btn-ghost" onclick="deleteAccompanyRecord('${r.id}')" style="margin-left:4px;color:#F53F3F">删除</button>
      </td>
    </tr>
  `;
}



// 筛选表格
function filterAccompanyTable() {
  const location = document.getElementById('accompanyLocationFilter')?.value || '';
  const status = document.getElementById('accompanyStatusFilter')?.value || '';
  const date = document.getElementById('accompanyDateFilter')?.value || '';
  const search = document.getElementById('accompanySearchInput')?.value?.toLowerCase() || '';
  
  const currentMonth = new Date().toISOString().slice(0, 7);
  let filtered = accompanyData.filter(r => r.school === currentSchool && r.createTime.startsWith(currentMonth));
  
  if (location) filtered = filtered.filter(r => r.location === location);
  if (status) filtered = filtered.filter(r => r.status === status);
  if (date) filtered = filtered.filter(r => r.startTime.includes(date));
  if (search) filtered = filtered.filter(r => r.person.includes(search) || r.recipe.includes(search) || r.target.includes(search));
  
  const tbody = document.getElementById('accompanyTableBody');
  if (tbody) tbody.innerHTML = filtered.map(r => renderAccompanyRow(r)).join('');
}

// 显示新增陪餐弹窗
function showAddAccompany() {
  // 创建遮罩层
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'addAccompanyModalOverlay';
  overlay.onclick = () => closeAccompanyModal('addAccompanyModal');
  document.body.appendChild(overlay);

  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.id = 'addAccompanyModal';
  modal.style.background = '#FFFFFF';
  modal.innerHTML = `
    <div class="modal-header">
      <div class="modal-title">手动新增陪餐记录</div>
      <button class="modal-close" onclick="closeAccompanyModal('addAccompanyModal')">×</button>
    </div>
    <div class="modal-body" style="max-height:70vh;overflow-y:auto">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px">
          <div class="form-group">
            <label class="form-label">食堂位置 <span style="color:#F53F3F">*</span></label>
            <select class="form-control" id="accompanyLocation">
              <option value="">请选择</option>
              <option>一楼学生食堂</option>
              <option>二楼教工餐厅</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">陪餐人 <span style="color:#F53F3F">*</span></label>
            <input type="text" class="form-control" id="accompanyPerson" placeholder="请输入陪餐人姓名">
          </div>
        </div>
        
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px">
          <div class="form-group">
            <label class="form-label">陪餐开始时间 <span style="color:#F53F3F">*</span></label>
            <input type="datetime-local" class="form-control" id="accompanyStartTime">
          </div>
          <div class="form-group">
            <label class="form-label">陪餐结束时间 <span style="color:#F53F3F">*</span></label>
            <input type="datetime-local" class="form-control" id="accompanyEndTime">
          </div>
        </div>
        
        <div class="form-group" style="margin-bottom:16px">
          <label class="form-label">陪餐食谱 <span style="color:#F53F3F">*</span></label>
          <input type="text" class="form-control" id="accompanyRecipe" placeholder="例如：红烧肉/炒白菜/西红柿蛋花汤/米饭">
        </div>
        
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px">
          <div class="form-group">
            <label class="form-label">陪餐金额（元） <span style="color:#F53F3F">*</span></label>
            <input type="number" class="form-control" id="accompanyAmount" placeholder="15.00" step="0.01">
          </div>
          <div class="form-group">
            <label class="form-label">陪餐对象 <span style="color:#F53F3F">*</span></label>
            <input type="text" class="form-control" id="accompanyTarget" placeholder="例如：三年级（2）班学生">
          </div>
        </div>
        
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px">
          <div class="form-group">
            <label class="form-label">餐前拍照</label>
            <div style="border:2px dashed #E5E6EB;border-radius:10px;padding:20px;text-align:center;cursor:pointer" onclick="document.getElementById('beforePhotoInput').click()">
              <svg viewBox="0 0 24 24" width="32" height="32" fill="#86909C"><path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/></svg>
              <div style="font-size:12px;color:#86909C;margin-top:8px">点击上传餐前照片</div>
              <input type="file" id="beforePhotoInput" accept="image/*" style="display:none" onchange="previewAccompanyPhoto(this,'beforePreview')">
            </div>
            <div id="beforePreview" style="margin-top:8px"></div>
          </div>
          <div class="form-group">
            <label class="form-label">餐后拍照</label>
            <div style="border:2px dashed #E5E6EB;border-radius:10px;padding:20px;text-align:center;cursor:pointer" onclick="document.getElementById('afterPhotoInput').click()">
              <svg viewBox="0 0 24 24" width="32" height="32" fill="#86909C"><path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/></svg>
              <div style="font-size:12px;color:#86909C;margin-top:8px">点击上传餐后照片</div>
              <input type="file" id="afterPhotoInput" accept="image/*" style="display:none" onchange="previewAccompanyPhoto(this,'afterPreview')">
            </div>
            <div id="afterPreview" style="margin-top:8px"></div>
          </div>
        </div>
        
        <div class="form-group" style="margin-bottom:20px">
          <label class="form-label">陪餐感受</label>
          <textarea class="form-control" id="accompanyFeeling" rows="3" placeholder="请记录陪餐过程中的观察和感受..."></textarea>
        </div>
        
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeAccompanyModal('addAccompanyModal')">取消</button>
      <button class="btn btn-primary" onclick="saveAccompanyRecord()">保存记录</button>
    </div>
  `;
  document.body.appendChild(modal);
  setTimeout(() => {
    overlay.classList.add('show');
    modal.classList.add('show');
  }, 10);

  // 设置默认时间
  const now = new Date();
  const defaultStart = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 11, 30);
  const defaultEnd = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0);
  document.getElementById('accompanyStartTime').value = defaultStart.toISOString().slice(0, 16);
  document.getElementById('accompanyEndTime').value = defaultEnd.toISOString().slice(0, 16);
}

// 预览照片
function previewAccompanyPhoto(input, previewId) {
  if (input.files && input.files[0]) {
    const reader = new FileReader();
    reader.onload = function(e) {
      document.getElementById(previewId).innerHTML = `<img src="${e.target.result}" style="max-width:100%;max-height:100px;border-radius:8px">`;
    };
    reader.readAsDataURL(input.files[0]);
  }
}

// 保存陪餐记录
function saveAccompanyRecord() {
  const location = document.getElementById('accompanyLocation').value;
  const person = document.getElementById('accompanyPerson').value;
  const startTime = document.getElementById('accompanyStartTime').value;
  const endTime = document.getElementById('accompanyEndTime').value;
  const recipe = document.getElementById('accompanyRecipe').value;
  const amount = parseFloat(document.getElementById('accompanyAmount').value);
  const target = document.getElementById('accompanyTarget').value;
  const feeling = document.getElementById('accompanyFeeling').value;
  const beforePhoto = document.getElementById('beforePhotoInput').files.length > 0;
  const afterPhoto = document.getElementById('afterPhotoInput').files.length > 0;
  
  if (!location || !person || !startTime || !endTime || !recipe || !amount || !target) {
    showToast('请填写必填项', 'error');
    return;
  }
  
  const newRecord = {
    id: 'AC' + new Date().toISOString().slice(0, 10).replace(/-/g, '') + String(accompanyData.length + 1).padStart(3, '0'),
    school: currentSchool,
    location,
    person,
    recipe,
    amount,
    target,
    startTime: startTime.replace('T', ' '),
    endTime: endTime.replace('T', ' '),
    beforePhoto,
    afterPhoto,
    feeling,
    status: '待结算',
    createTime: new Date().toISOString().slice(0, 16).replace('T', ' '),
    source: 'manual',
    createBy: '食堂管理员'
  };
  
  accompanyData.unshift(newRecord);
  closeAccompanyModal('addAccompanyModal');
  showToast('陪餐记录已保存', 'success');
  renderAccompany();
}

// 完成进行中记录
function completeAccompany(id) {
  const record = accompanyData.find(r => r.id === id);
  if (record) {
    record.status = '待结算';
    record.endTime = new Date().toISOString().slice(0, 16).replace('T', ' ');
    showToast('陪餐记录已标记为完成，进入待结算状态', 'success');
    renderAccompany();
  }
}

// 显示详情
function showAccompanyDetail(id) {
  const r = accompanyData.find(x => x.id === id);
  if (!r) return;

  // 创建遮罩层
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'accompanyDetailModalOverlay';
  overlay.onclick = () => closeAccompanyModal('accompanyDetailModal');
  document.body.appendChild(overlay);

  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.id = 'accompanyDetailModal';
  modal.style.background = '#FFFFFF';
  modal.innerHTML = `
    <div class="modal-header">
      <div class="modal-title">陪餐记录详情</div>
      <button class="modal-close" onclick="closeAccompanyModal('accompanyDetailModal')">×</button>
    </div>
    <div class="modal-body">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;padding:16px;background:#F7F8FA;border-radius:10px">
          <div>
            <div style="font-size:12px;color:#86909C">记录编号</div>
            <div style="font-family:monospace;font-weight:600;color:#165DFF">${r.id}</div>
          </div>
          <span class="badge ${r.status === '待结算' ? 'badge-success' : r.status === '进行中' ? 'badge-warning' : 'badge-gray'} badge-dot">${r.status}</span>
        </div>
        
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:20px">
          <div>
            <div style="font-size:12px;color:#86909C;margin-bottom:4px">陪餐人</div>
            <div style="font-weight:600">${r.person}</div>
          </div>
          <div>
            <div style="font-size:12px;color:#86909C;margin-bottom:4px">食堂位置</div>
            <div>${r.location}</div>
          </div>
        </div>
        
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:20px">
          <div>
            <div style="font-size:12px;color:#86909C;margin-bottom:4px">陪餐时间</div>
            <div>${r.startTime} 至 ${r.endTime}</div>
          </div>
          <div>
            <div style="font-size:12px;color:#86909C;margin-bottom:4px">陪餐金额</div>
            <div style="font-weight:600;color:#165DFF;font-size:18px">¥${r.amount.toFixed(2)}</div>
          </div>
        </div>
        
        <div style="margin-bottom:20px">
          <div style="font-size:12px;color:#86909C;margin-bottom:4px">陪餐食谱</div>
          <div style="padding:12px;background:#F7F8FA;border-radius:8px">${r.recipe}</div>
        </div>
        
        <div style="margin-bottom:20px">
          <div style="font-size:12px;color:#86909C;margin-bottom:4px">陪餐对象</div>
          <div>${r.target}</div>
        </div>
        
        <div style="margin-bottom:20px">
          <div style="font-size:12px;color:#86909C;margin-bottom:4px">拍照记录</div>
          <div style="display:flex;gap:16px">
            <div style="flex:1;text-align:center;padding:20px;background:#F7F8FA;border-radius:8px">
              <div style="font-size:24px;margin-bottom:8px">${r.beforePhoto ? '📷' : '✗'}</div>
              <div style="font-size:12px;color:#86909C">餐前拍照</div>
            </div>
            <div style="flex:1;text-align:center;padding:20px;background:#F7F8FA;border-radius:8px">
              <div style="font-size:24px;margin-bottom:8px">${r.afterPhoto ? '📷' : '✗'}</div>
              <div style="font-size:12px;color:#86909C">餐后拍照</div>
            </div>
          </div>
        </div>
        
        ${r.feeling ? `
        <div style="margin-bottom:20px">
          <div style="font-size:12px;color:#86909C;margin-bottom:4px">陪餐感受</div>
          <div style="padding:12px;background:#F7F8FA;border-radius:8px;color:#4E5969">${r.feeling}</div>
        </div>
        ` : ''}
        
    </div>
    <div class="modal-footer" style="justify-content:space-between">
      <span style="font-size:12px;color:#86909C">录入方式：${r.source === 'qrcode' ? '扫码录入' : '手动录入'} | 录入时间：${r.createTime}</span>
      <button class="btn btn-primary" onclick="closeAccompanyModal('accompanyDetailModal')">关闭</button>
    </div>
  `;
  document.body.appendChild(modal);
  setTimeout(() => {
    overlay.classList.add('show');
    modal.classList.add('show');
  }, 10);
}

// 关闭陪餐管理弹窗
function closeAccompanyModal(id) {
  const modal = document.getElementById(id);
  const overlay = document.getElementById(id + 'Overlay');
  if (modal) {
    modal.classList.remove('show');
    setTimeout(() => modal.remove(), 300);
  }
  if (overlay) {
    overlay.classList.remove('show');
    setTimeout(() => overlay.remove(), 300);
  }
}

// 导出陪餐记录Excel
function exportAccompanyExcel() {
  const currentMonth = new Date().toISOString().slice(0, 7);
  const filteredData = accompanyData.filter(r => r.school === currentSchool && r.createTime.startsWith(currentMonth));

  if (filteredData.length === 0) {
    showToast('本月暂无陪餐记录可导出', 'warning');
    return;
  }

  // 准备表头
  const headers = ['记录编号', '食堂位置', '陪餐人', '陪餐日期', '开始时间', '结束时间', '陪餐对象', '陪餐食谱', '金额(元)', '陪餐感受', '餐前拍照', '餐后拍照', '录入方式', '录入时间'];

  // 准备数据行
  const rows = filteredData.map(r => [
    r.id,
    r.location,
    r.person,
    r.startTime.split(' ')[0],
    r.startTime.split(' ')[1],
    r.endTime.split(' ')[1],
    r.target,
    r.recipe,
    r.amount.toFixed(2),
    r.feeling || '-',
    r.beforePhoto ? '已上传' : '未上传',
    r.afterPhoto ? '已上传' : '未上传',
    r.source === 'qrcode' ? '扫码录入' : '手动录入',
    r.createTime
  ]);

  // 创建工作簿
  const wb = XLSX.utils.book_new();

  // 创建工作表数据（包含标题和表头）
  const title = `${currentSchool} ${currentMonth}月陪餐记录表`;
  const wsData = [[title], [''], headers, ...rows];

  // 创建worksheet
  const ws = XLSX.utils.aoa_to_sheet(wsData);

  // 设置列宽
  ws['!cols'] = [
    { wch: 15 }, // 记录编号
    { wch: 15 }, // 食堂位置
    { wch: 10 }, // 陪餐人
    { wch: 12 }, // 陪餐日期
    { wch: 10 }, // 开始时间
    { wch: 10 }, // 结束时间
    { wch: 15 }, // 陪餐对象
    { wch: 30 }, // 陪餐食谱
    { wch: 10 }, // 金额
    { wch: 30 }, // 陪餐感受
    { wch: 10 }, // 餐前拍照
    { wch: 10 }, // 餐后拍照
    { wch: 10 }, // 录入方式
    { wch: 16 }  // 录入时间
  ];

  // 合并标题单元格
  ws['!merges'] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: headers.length - 1 } }];

  // 添加worksheet到workbook
  XLSX.utils.book_append_sheet(wb, ws, '陪餐记录');

  // 导出文件
  const fileName = `${currentSchool}_陪餐记录_${currentMonth}.xlsx`;
  XLSX.writeFile(wb, fileName);

  showToast('Excel导出成功', 'success');
}

// 显示Toast
function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.style.cssText = `
    position:fixed;top:20px;left:50%;transform:translateX(-50%);padding:12px 24px;
    border-radius:8px;font-size:14px;z-index:10000;animation:fadeIn 0.3s;
    ${type === 'success' ? 'background:#00B42A;color:white' : type === 'error' ? 'background:#F53F3F;color:white' : type === 'warning' ? 'background:#FF7D00;color:white' : 'background:#165DFF;color:white'}
  `;
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// 编辑陪餐记录
function editAccompanyRecord(id) {
  const r = accompanyData.find(x => x.id === id);
  if (!r) return;

  // 创建遮罩层
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'editAccompanyModalOverlay';
  overlay.onclick = () => closeAccompanyModal('editAccompanyModal');
  document.body.appendChild(overlay);

  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.id = 'editAccompanyModal';
  modal.style.background = '#FFFFFF';
  modal.innerHTML = `
    <div class="modal-header">
      <div class="modal-title">编辑陪餐记录</div>
      <button class="modal-close" onclick="closeAccompanyModal('editAccompanyModal')">×</button>
    </div>
    <div class="modal-body" style="max-height:70vh;overflow-y:auto">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px">
        <div class="form-group">
          <label class="form-label">食堂位置 <span style="color:#F53F3F">*</span></label>
          <select class="form-control" id="editAccompanyLocation">
            <option value="">请选择</option>
            <option ${r.location === '一楼学生食堂' ? 'selected' : ''}>一楼学生食堂</option>
            <option ${r.location === '二楼教工餐厅' ? 'selected' : ''}>二楼教工餐厅</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">陪餐人 <span style="color:#F53F3F">*</span></label>
          <input type="text" class="form-control" id="editAccompanyPerson" value="${r.person}" placeholder="请输入陪餐人姓名">
        </div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px">
        <div class="form-group">
          <label class="form-label">陪餐开始时间 <span style="color:#F53F3F">*</span></label>
          <input type="datetime-local" class="form-control" id="editAccompanyStartTime" value="${r.startTime.replace(' ', 'T')}">
        </div>
        <div class="form-group">
          <label class="form-label">陪餐结束时间 <span style="color:#F53F3F">*</span></label>
          <input type="datetime-local" class="form-control" id="editAccompanyEndTime" value="${r.endTime.replace(' ', 'T')}">
        </div>
      </div>

      <div class="form-group" style="margin-bottom:16px">
        <label class="form-label">陪餐食谱 <span style="color:#F53F3F">*</span></label>
        <input type="text" class="form-control" id="editAccompanyRecipe" value="${r.recipe}" placeholder="例如：红烧肉/炒白菜/西红柿蛋花汤/米饭">
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px">
        <div class="form-group">
          <label class="form-label">陪餐金额（元） <span style="color:#F53F3F">*</span></label>
          <input type="number" class="form-control" id="editAccompanyAmount" value="${r.amount.toFixed(2)}" step="0.01">
        </div>
        <div class="form-group">
          <label class="form-label">陪餐对象 <span style="color:#F53F3F">*</span></label>
          <input type="text" class="form-control" id="editAccompanyTarget" value="${r.target}" placeholder="例如：三年级（2）班学生">
        </div>
      </div>

      <div class="form-group" style="margin-bottom:20px">
        <label class="form-label">陪餐感受</label>
        <textarea class="form-control" id="editAccompanyFeeling" rows="3" placeholder="请记录陪餐过程中的观察和感受...">${r.feeling || ''}</textarea>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeAccompanyModal('editAccompanyModal')">取消</button>
      <button class="btn btn-primary" onclick="saveEditAccompanyRecord('${r.id}')">保存修改</button>
    </div>
  `;
  document.body.appendChild(modal);
  setTimeout(() => {
    overlay.classList.add('show');
    modal.classList.add('show');
  }, 10);
}

// 保存编辑的陪餐记录
function saveEditAccompanyRecord(id) {
  const location = document.getElementById('editAccompanyLocation').value;
  const person = document.getElementById('editAccompanyPerson').value.trim();
  const startTime = document.getElementById('editAccompanyStartTime').value;
  const endTime = document.getElementById('editAccompanyEndTime').value;
  const recipe = document.getElementById('editAccompanyRecipe').value.trim();
  const amount = parseFloat(document.getElementById('editAccompanyAmount').value);
  const target = document.getElementById('editAccompanyTarget').value.trim();
  const feeling = document.getElementById('editAccompanyFeeling').value.trim();

  if (!location || !person || !startTime || !endTime || !recipe || !amount || !target) {
    showToast('请填写所有必填项', 'error');
    return;
  }

  const record = accompanyData.find(r => r.id === id);
  if (record) {
    record.location = location;
    record.person = person;
    record.startTime = startTime.replace('T', ' ');
    record.endTime = endTime.replace('T', ' ');
    record.recipe = recipe;
    record.amount = amount;
    record.target = target;
    record.feeling = feeling;

    closeAccompanyModal('editAccompanyModal');
    renderAccompany();
    showToast('记录已更新', 'success');
  }
}

// 删除陪餐记录
function deleteAccompanyRecord(id) {
  if (!confirm('确定要删除这条陪餐记录吗？此操作不可恢复。')) return;

  const index = accompanyData.findIndex(r => r.id === id);
  if (index > -1) {
    accompanyData.splice(index, 1);
    renderAccompany();
    showToast('记录已删除', 'success');
  }
}

// 显示二维码生成器 - 直接生成并展示二维码
function showAccompanyQRGenerator() {
  // 直接生成二维码数据
  const newQRId = 'QR' + String(accompanyQRCodeList.length + 1).padStart(3, '0');
  const newQR = {
    id: newQRId,
    school: currentSchool,
    location: '扫码填写',
    defaultAmount: 0,
    remark: '',
    status: '启用中',
    createTime: new Date().toISOString().slice(0, 16).replace('T', ' '),
    scanCount: 0,
    url: `${QR_BASE_URL || window.location.origin}/accompany-scan.html?qr=${newQRId}`
  };
  
  accompanyQRCodeList.push(newQR);
  
  // 将二维码数据同步到扫码页面可用的存储中
  syncQRCodeToScanPage(newQR);
  
  // 直接显示二维码图片弹窗
  showAccompanyQRImage(newQR);
}

// 生成二维码
function generateAccompanyQR() {
  const location = document.getElementById('qrLocation').value;
  const amount = parseFloat(document.getElementById('qrAmount').value);
  const remark = document.getElementById('qrRemark').value;
  
  if (!location || !amount) {
    showToast('请填写必填项', 'error');
    return;
  }
  
  const newQRId = 'QR' + String(accompanyQRCodeList.length + 1).padStart(3, '0');
  const newQR = {
    id: newQRId,
    school: currentSchool,
    location,
    defaultAmount: amount,
    remark,
    status: '启用中',
    createTime: new Date().toISOString().slice(0, 16).replace('T', ' '),
    scanCount: 0,
    url: `${QR_BASE_URL || window.location.origin}/accompany-scan.html?qr=${newQRId}`
  };
  
  accompanyQRCodeList.push(newQR);
  
  // 将二维码数据同步到扫码页面可用的存储中
  syncQRCodeToScanPage(newQR);
  
  // 显示二维码图片弹窗
  showAccompanyQRImage(newQR);
}

// 同步二维码数据到扫码页面（使用 localStorage 共享数据）
function syncQRCodeToScanPage(qrData) {
  // 获取现有的二维码数据库
  let qrDatabase = JSON.parse(localStorage.getItem('accompanyQRDatabase') || '{}');
  
  // 添加新二维码
  qrDatabase[qrData.id] = {
    school: qrData.school,
    location: qrData.location,
    defaultAmount: qrData.defaultAmount,
    status: qrData.status,
    remark: qrData.remark
  };
  
  // 保存回 localStorage
  localStorage.setItem('accompanyQRDatabase', JSON.stringify(qrDatabase));
}

// 显示生成的二维码图片弹窗
function showAccompanyQRImage(qr) {
  // 创建遮罩层
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'qrImageModalOverlay';
  overlay.onclick = () => closeAccompanyModal('qrImageModal');
  document.body.appendChild(overlay);

  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.id = 'qrImageModal';
  modal.style.background = '#FFFFFF';
  modal.style.maxWidth = '420px';
  modal.innerHTML = `
    <div class="modal-header">
      <div class="modal-title">陪餐二维码已生成</div>
      <button class="modal-close" onclick="closeAccompanyModal('qrImageModal')">×</button>
    </div>
    <div class="modal-body" style="text-align:center;padding:24px">
        <div style="margin-bottom:16px">
          <div style="font-size:16px;font-weight:600;color:#165DFF">${qr.school}</div>
          <div style="font-size:14px;color:#4E5969;margin-top:4px">陪餐登记专用二维码</div>
        </div>
        
        <!-- 真正的二维码图片 -->
        <div style="width:220px;height:220px;margin:0 auto 20px;padding:16px;background:white;border:2px solid #E5E6EB;border-radius:12px;display:flex;align-items:center;justify-content:center">
          <canvas id="generatedQRCode" width="200" height="200"></canvas>
        </div>
        
        <div style="background:#F7F8FA;padding:12px 16px;border-radius:8px;margin-bottom:16px">
          <div style="display:flex;justify-content:space-between">
            <span style="font-size:12px;color:#86909C">二维码编号</span>
            <span style="font-size:12px;font-family:monospace;color:#4E5969">${qr.id}</span>
          </div>
        </div>
        
        <div style="background:#E8F5E9;padding:12px 16px;border-radius:8px;margin-bottom:16px;text-align:left">
          <div style="font-size:13px;font-weight:600;color:#2E7D32;margin-bottom:8px">📱 使用说明</div>
          <div style="font-size:12px;color:#4E5969;line-height:1.8">
            <div>1. 用户使用手机微信/浏览器扫描二维码</div>
            <div>2. 扫码后进入陪餐登记页面填写信息</div>
            <div>3. 填写提交后记录将实时显示在管理页面</div>
          </div>
        </div>
        
        <div style="font-size:12px;color:#86909C;margin-bottom:8px">扫码链接</div>
        <div style="background:#F0F7FF;padding:10px 12px;border-radius:6px;margin-bottom:20px;word-break:break-all;font-size:11px;color:#165DFF;border:1px solid #D6E9FF">${qr.url}</div>
    </div>
    <div class="modal-footer" style="justify-content:center;gap:12px;flex-wrap:wrap">
      <button class="btn btn-secondary" onclick="regenerateQRCode('${qr.id}')">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" style="margin-right:4px;vertical-align:middle"><path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/></svg>
        更新二维码
      </button>
      <button class="btn btn-secondary" onclick="downloadQRCodeImage('${qr.id}')">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" style="margin-right:4px;vertical-align:middle"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>
        下载图片
      </button>
      <button class="btn btn-primary" onclick="printQRCodeImage('${qr.id}')">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" style="margin-right:4px;vertical-align:middle"><path d="M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3zm-3 11H8v-5h8v5zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-1-9H6v4h12V3z"/></svg>
        打印
      </button>
    </div>
  `;
  document.body.appendChild(modal);
  
  // 显示弹窗动画
  setTimeout(() => {
    overlay.classList.add('show');
    modal.classList.add('show');
  }, 10);
  
  // 生成真正的二维码 - 使用延迟确保 DOM 和库都准备好
  setTimeout(() => {
    generateRealQRCode(qr.url);
  }, 200);
}

// 生成真正的二维码（带重试机制）
function generateRealQRCode(url, retryCount = 0) {
  const canvas = document.getElementById('generatedQRCode');
  
  if (!canvas) {
    console.error('Canvas 元素未找到');
    return;
  }
  
  // 检查 QRCode 库是否加载
  if (typeof QRCode === 'undefined') {
    if (retryCount < 5) {
      console.log(`QRCode 库未加载，第 ${retryCount + 1} 次重试...`);
      setTimeout(() => generateRealQRCode(url, retryCount + 1), 300);
    } else {
      console.error('QRCode 库加载失败');
      showQRCodeError(canvas, '二维码库加载失败，请刷新页面重试');
    }
    return;
  }
  
  try {
    // 清除画布
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // 生成二维码
    QRCode.toCanvas(canvas, url, {
      width: 200,
      height: 200,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#FFFFFF'
      },
      errorCorrectionLevel: 'M'
    }, function(error) {
      if (error) {
        console.error('二维码生成失败:', error);
        showQRCodeError(canvas, '二维码生成失败');
      } else {
        console.log('二维码生成成功:', url);
      }
    });
  } catch (e) {
    console.error('二维码生成异常:', e);
    showQRCodeError(canvas, '二维码生成异常');
  }
}

// 显示二维码错误信息
function showQRCodeError(canvas, message) {
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = 'white';
  ctx.fillRect(0, 0, 200, 200);
  ctx.fillStyle = '#F53F3F';
  ctx.font = '14px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(message, 100, 90);
  ctx.fillStyle = '#86909C';
  ctx.font = '12px sans-serif';
  ctx.fillText('请刷新页面重试', 100, 110);
}

// 更新二维码（重新生成）
function regenerateQRCode(oldQrId) {
  // 关闭当前弹窗
  closeAccompanyModal('qrImageModal');
  
  // 找到旧二维码
  const oldQRIndex = accompanyQRCodeList.findIndex(q => q.id === oldQrId);
  if (oldQRIndex > -1) {
    // 将旧二维码标记为已停用
    accompanyQRCodeList[oldQRIndex].status = '已停用';
    
    // 更新 localStorage 中的状态
    let qrDatabase = JSON.parse(localStorage.getItem('accompanyQRDatabase') || '{}');
    if (qrDatabase[oldQrId]) {
      qrDatabase[oldQrId].status = '已停用';
      localStorage.setItem('accompanyQRDatabase', JSON.stringify(qrDatabase));
    }
  }
  
  // 生成新的二维码
  setTimeout(() => {
    showAccompanyQRGenerator();
    showToast('已生成新二维码，旧二维码已失效', 'success');
  }, 300);
}

// 下载二维码图片
function downloadQRCodeImage(qrId) {
  const canvas = document.getElementById('generatedQRCode');
  if (!canvas) return;
  
  const link = document.createElement('a');
  link.download = `陪餐二维码_${qrId}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
  showToast('二维码已下载', 'success');
}

// 打印二维码
function printQRCodeImage(qrId) {
  const canvas = document.getElementById('generatedQRCode');
  if (!canvas) return;
  
  const dataUrl = canvas.toDataURL('image/png');
  const printWindow = window.open('', '_blank');
  printWindow.document.write(`
    <html>
      <head>
        <title>打印二维码</title>
        <style>
          body { display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; flex-direction: column; }
          .qr-container { text-align: center; }
          .qr-info { margin-top: 20px; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="qr-container">
          <img src="${dataUrl}" width="300" height="300"/>
          <div class="qr-info">${currentSchool} - 陪餐二维码</div>
        </div>
        <script>window.onload = function() { window.print(); }<\/script>
      </body>
    </html>
  `);
  printWindow.document.close();
}

// 显示二维码详情
function showAccompanyQRDetail(qrId) {
  const q = accompanyQRCodeList.find(x => x.id === qrId);
  if (!q) return;

  // 创建遮罩层
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'qrDetailModalOverlay';
  overlay.onclick = () => closeAccompanyModal('qrDetailModal');
  document.body.appendChild(overlay);

  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.id = 'qrDetailModal';
  modal.style.background = '#FFFFFF';
  modal.innerHTML = `
    <div class="modal-header">
      <div class="modal-title">陪餐二维码</div>
      <button class="modal-close" onclick="closeAccompanyModal('qrDetailModal')">×</button>
    </div>
    <div class="modal-body" style="text-align:center">
        <div style="margin-bottom:16px">
          <div style="font-size:16px;font-weight:600;color:#165DFF">${currentSchool}</div>
          <div style="font-size:14px;color:#4E5969">${q.location}</div>
        </div>
        
        <!-- 模拟二维码 -->
        <div style="width:200px;height:200px;margin:0 auto 16px;padding:16px;background:white;border:2px solid #E5E6EB;border-radius:10px;display:flex;align-items:center;justify-content:center">
          <svg viewBox="0 0 200 200" width="180" height="180">
            <rect width="200" height="200" fill="white"/>
            <!-- 简化的二维码图案 -->
            <rect x="10" y="10" width="50" height="50" fill="black"/>
            <rect x="15" y="15" width="40" height="40" fill="white"/>
            <rect x="20" y="20" width="30" height="30" fill="black"/>
            
            <rect x="140" y="10" width="50" height="50" fill="black"/>
            <rect x="145" y="15" width="40" height="40" fill="white"/>
            <rect x="150" y="20" width="30" height="30" fill="black"/>
            
            <rect x="10" y="140" width="50" height="50" fill="black"/>
            <rect x="15" y="145" width="40" height="40" fill="white"/>
            <rect x="20" y="150" width="30" height="30" fill="black"/>
            
            <!-- 随机数据点 -->
            ${Array.from({length:30},()=>`<rect x="${70+Math.random()*60|0}" y="${20+Math.random()*100|0}" width="6" height="6" fill="black"/>`).join('')}
            
            <!-- 中间学校标识 -->
            <rect x="80" y="80" width="40" height="40" fill="white"/>
            <text x="100" y="105" text-anchor="middle" font-size="12" fill="black">陪餐</text>
          </svg>
        </div>
        
        <div style="font-size:12px;color:#86909C;margin-bottom:8px">默认金额：¥${q.defaultAmount.toFixed(2)}</div>
        <div style="font-size:12px;color:#86909C;margin-bottom:16px">扫码次数：${q.scanCount} 次</div>
        
        <div style="background:#F7F8FA;padding:12px;border-radius:8px;margin-bottom:16px;text-align:left">
          <div style="font-size:12px;color:#86909C;margin-bottom:4px">扫码链接（供测试）</div>
          <div style="font-size:11px;word-break:break-all;color:#165DFF">${q.url}</div>
        </div>
        
    </div>
    <div class="modal-footer" style="justify-content:center">
      <button class="btn btn-secondary" onclick="downloadQRCode('${q.id}')">下载二维码</button>
      <button class="btn btn-primary" onclick="printQRCode('${q.id}')">打印</button>
    </div>
  `;
  document.body.appendChild(modal);
  setTimeout(() => {
    overlay.classList.add('show');
    modal.classList.add('show');
  }, 10);
}

// 下载二维码
function downloadQRCode(qrId) {
  showToast('二维码已下载', 'success');
}

// 打印二维码
function printQRCode(qrId) {
  showToast('打印功能已触发', 'success');
}

// ===== 月度结算 Tab =====
function renderAccompanyPaymentTab() {
  const currentMonth = new Date().toISOString().slice(0, 7);
  const monthRecords = accompanyData.filter(r => r.school === currentSchool && r.createTime.startsWith(currentMonth));
  const pendingRecords = monthRecords.filter(r => r.status === '待结算');
  const pendingAmount = pendingRecords.reduce((sum, r) => sum + r.amount, 0);
  
  const schoolPayments = accompanyPaymentData.filter(p => p.school === currentSchool);
  
  return `
    <div class="card" style="margin-bottom:16px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
        <div>
          <div style="font-size:16px;font-weight:600">${currentMonth} 月度结算</div>
          <div style="font-size:12px;color:#86909C;margin-top:4px">待结算记录：${pendingRecords.length} 条</div>
        </div>
        <div style="text-align:right">
          <div style="font-size:24px;font-weight:700;color:#FF7D00">¥${pendingAmount.toFixed(2)}</div>
          <div style="font-size:12px;color:#86909C">待结算金额</div>
        </div>
      </div>
      
      ${pendingRecords.length > 0 ? `
        <div style="background:#FFF7E8;padding:16px;border-radius:10px;margin-bottom:16px;border:1px solid #FFCF8B">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <div>
              <div style="font-weight:600;color:#FF7D00;margin-bottom:4px">有待结算的陪餐记录</div>
              <div style="font-size:12px;color:#86909C">请及时提交付款申请，以便财务统一结算</div>
            </div>
            <button class="btn btn-primary" onclick="showPaymentApply()">提交付款申请</button>
          </div>
        </div>
        
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>记录编号</th>
                <th>陪餐人</th>
                <th>陪餐时间</th>
                <th>金额</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              ${pendingRecords.map(r => `
                <tr>
                  <td><span style="font-family:monospace;font-size:12px;color:#165DFF">${r.id}</span></td>
                  <td>${r.person}</td>
                  <td style="font-size:12px">${r.startTime}</td>
                  <td style="font-weight:600;color:#165DFF">¥${r.amount.toFixed(2)}</td>
                  <td><button class="btn btn-sm btn-ghost" onclick="showAccompanyDetail('${r.id}')">查看</button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      ` : `
        <div style="text-align:center;padding:40px;color:#86909C">
          <div style="font-size:48px;margin-bottom:16px">✅</div>
          <div>本月暂无待结算记录</div>
        </div>
      `}
    </div>
    
    <!-- 历史付款记录 -->
    <div class="card">
      <div style="font-weight:600;margin-bottom:16px">历史付款记录</div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>付款单号</th>
              <th>结算周期</th>
              <th>记录数</th>
              <th>总金额</th>
              <th>状态</th>
              <th>付款时间</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            ${schoolPayments.map(p => `
              <tr>
                <td><span style="font-family:monospace;font-size:12px;color:#165DFF">${p.id}</span></td>
                <td>${p.period}</td>
                <td>${p.recordCount} 条</td>
                <td style="font-weight:600;color:#165DFF">¥${p.totalAmount.toFixed(2)}</td>
                <td><span class="badge ${p.status === '已结算' ? 'badge-success' : 'badge-warning'} badge-dot">${p.status}</span></td>
                <td style="font-size:12px;color:#86909C">${p.payTime || '-'}</td>
                <td><button class="btn btn-sm btn-ghost" onclick="showPaymentDetail('${p.id}')">详情</button></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        ${schoolPayments.length === 0 ? '<div style="text-align:center;padding:20px;color:#86909C">暂无历史付款记录</div>' : ''}
      </div>
    </div>
  `;
}

// 显示付款申请弹窗
function showPaymentApply() {
  const currentMonth = new Date().toISOString().slice(0, 7);
  const pendingRecords = accompanyData.filter(r => r.school === currentSchool && r.createTime.startsWith(currentMonth) && r.status === '待结算');
  const totalAmount = pendingRecords.reduce((sum, r) => sum + r.amount, 0);

  // 创建遮罩层
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'paymentApplyModalOverlay';
  overlay.onclick = () => closeAccompanyModal('paymentApplyModal');
  document.body.appendChild(overlay);

  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.id = 'paymentApplyModal';
  modal.style.background = '#FFFFFF';
  modal.innerHTML = `
    <div class="modal-header">
      <div class="modal-title">提交付款申请</div>
      <button class="modal-close" onclick="closeAccompanyModal('paymentApplyModal')">×</button>
    </div>
    <div class="modal-body">
        <div style="background:#F7F8FA;padding:16px;border-radius:10px;margin-bottom:20px">
          <div style="display:flex;justify-content:space-between;margin-bottom:8px">
            <span style="color:#86909C">结算月份</span>
            <span style="font-weight:600">${currentMonth}</span>
          </div>
          <div style="display:flex;justify-content:space-between;margin-bottom:8px">
            <span style="color:#86909C">记录数量</span>
            <span style="font-weight:600">${pendingRecords.length} 条</span>
          </div>
          <div style="display:flex;justify-content:space-between;padding-top:8px;border-top:1px solid #E5E6EB">
            <span style="color:#86909C">结算金额</span>
            <span style="font-weight:700;color:#FF7D00;font-size:18px">¥${totalAmount.toFixed(2)}</span>
          </div>
        </div>
        
        <div class="form-group" style="margin-bottom:16px">
          <label class="form-label">结算周期说明</label>
          <input type="text" class="form-control" id="paymentPeriod" value="${currentMonth}月1日-${new Date().getDate()}日" placeholder="例如：4月1日-4月15日">
        </div>
        
        <div class="form-group" style="margin-bottom:20px">
          <label class="form-label">备注说明</label>
          <textarea class="form-control" id="paymentRemark" rows="2" placeholder="可选：填写付款相关说明"></textarea>
        </div>
        
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeAccompanyModal('paymentApplyModal')">取消</button>
      <button class="btn btn-primary" onclick="submitPaymentApply()">提交申请</button>
    </div>
  `;
  document.body.appendChild(modal);
  setTimeout(() => {
    overlay.classList.add('show');
    modal.classList.add('show');
  }, 10);
}

// 提交付款申请
function submitPaymentApply() {
  const period = document.getElementById('paymentPeriod').value;
  const remark = document.getElementById('paymentRemark').value;
  
  const currentMonth = new Date().toISOString().slice(0, 7);
  const pendingRecords = accompanyData.filter(r => r.school === currentSchool && r.createTime.startsWith(currentMonth) && r.status === '待结算');
  const totalAmount = pendingRecords.reduce((sum, r) => sum + r.amount, 0);
  
  const newPayment = {
    id: 'PAY' + new Date().toISOString().slice(0, 10).replace(/-/g, '') + String(accompanyPaymentData.length + 1).padStart(3, '0'),
    school: currentSchool,
    month: currentMonth,
    period: period || currentMonth,
    totalAmount,
    recordCount: pendingRecords.length,
    status: '审批中',
    payTime: '',
    payer: '',
    approver: '',
    remark,
    records: pendingRecords.map(r => r.id)
  };
  
  accompanyPaymentData.push(newPayment);
  
  // 更新记录状态为已结算
  pendingRecords.forEach(r => {
    r.status = '已结算';
    r.paymentId = newPayment.id;
  });
  
  closeAccompanyModal('paymentApplyModal');
  showToast('付款申请已提交', 'success');
  renderAccompany();
}

// 显示付款详情
function showPaymentDetail(paymentId) {
  const p = accompanyPaymentData.find(x => x.id === paymentId);
  if (!p) return;

  const records = accompanyData.filter(r => r.paymentId === paymentId);

  // 创建遮罩层
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'paymentDetailModalOverlay';
  overlay.onclick = () => closeAccompanyModal('paymentDetailModal');
  document.body.appendChild(overlay);

  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.id = 'paymentDetailModal';
  modal.style.background = '#FFFFFF';
  modal.innerHTML = `
    <div class="modal-header">
      <div class="modal-title">付款详情</div>
      <button class="modal-close" onclick="closeAccompanyModal('paymentDetailModal')">×</button>
    </div>
    <div class="modal-body">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;padding:16px;background:#F7F8FA;border-radius:10px">
          <div>
            <div style="font-size:12px;color:#86909C">付款单号</div>
            <div style="font-family:monospace;font-weight:600;color:#165DFF">${p.id}</div>
          </div>
          <span class="badge ${p.status === '已结算' ? 'badge-success' : 'badge-warning'} badge-dot">${p.status}</span>
        </div>
        
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:20px">
          <div>
            <div style="font-size:12px;color:#86909C;margin-bottom:4px">结算周期</div>
            <div>${p.period}</div>
          </div>
          <div>
            <div style="font-size:12px;color:#86909C;margin-bottom:4px">记录数量</div>
            <div>${p.recordCount} 条</div>
          </div>
        </div>
        
        <div style="margin-bottom:20px">
          <div style="font-size:12px;color:#86909C;margin-bottom:4px">结算金额</div>
          <div style="font-size:24px;font-weight:700;color:#165DFF">¥${p.totalAmount.toFixed(2)}</div>
        </div>
        
        ${p.status === '已结算' ? `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:20px">
          <div>
            <div style="font-size:12px;color:#86909C;margin-bottom:4px">付款时间</div>
            <div>${p.payTime}</div>
          </div>
          <div>
            <div style="font-size:12px;color:#86909C;margin-bottom:4px">付款人</div>
            <div>${p.payer}</div>
          </div>
        </div>
        ` : ''}
        
        ${p.remark ? `
        <div style="margin-bottom:20px">
          <div style="font-size:12px;color:#86909C;margin-bottom:4px">备注</div>
          <div style="padding:12px;background:#F7F8FA;border-radius:8px">${p.remark}</div>
        </div>
        ` : ''}
        
        <div style="font-weight:600;margin-bottom:12px">包含记录</div>
        <div class="table-wrap" style="margin-bottom:0">
          <table>
            <thead>
              <tr>
                <th>记录编号</th>
                <th>陪餐人</th>
                <th>金额</th>
              </tr>
            </thead>
            <tbody>
              ${records.map(r => `
                <tr>
                  <td><span style="font-family:monospace;font-size:12px">${r.id}</span></td>
                  <td>${r.person}</td>
                  <td style="font-weight:600">¥${r.amount.toFixed(2)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-primary" onclick="closeAccompanyModal('paymentDetailModal')">关闭</button>
    </div>
  `;
  document.body.appendChild(modal);
  setTimeout(() => {
    overlay.classList.add('show');
    modal.classList.add('show');
  }, 10);
}

// 初始化数据
initAccompanyData();
