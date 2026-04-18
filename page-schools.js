// ===== 学校管理（数据驱动版） =====

// 食材品类定义
const supplierCategories = ['米面油', '蔬菜', '肉类', '蛋类', '奶类'];
const catIcons = { '米面油':'🌾', '蔬菜':'🥬', '肉类':'🥩', '蛋类':'🥚', '奶类':'🥛' };
const catColors = { '米面油':'#F77234', '蔬菜':'#00B42A', '肉类':'#F53F3F', '蛋类':'#FACC15', '奶类':'#3491FA' };

const schoolsData = [
  { id:'X001', name:'南郑区第一中学', type:'高中', canteen:'承包制', students:2400, nutrition:0, score:97, status:'正常', address:'陕西省汉中市南郑区汉山街道', contact:'张明华', phone:'0916-5523789', sunKitchen:true, cameras:8, windows:6, coldStorage:30, dailyMeal:1920,
    supplierMap:{ '米面油':'汉中粮食供应有限公司', '蔬菜':'汉中绿源蔬菜配送', '肉类':'汉中顺康肉食品公司', '蛋类':'南郑区禽蛋供应商', '奶类':'蒙牛汉中区域经销商' },
    suppliers:['汉中绿源蔬菜配送','南郑粮油有限公司'] },
  { id:'X002', name:'南郑区第二中学', type:'高中', canteen:'承包制', students:1980, nutrition:0, score:93, status:'正常', address:'陕西省汉中市南郑区大河坎街道', contact:'李建国', phone:'0916-5534123', sunKitchen:true, cameras:6, windows:5, coldStorage:25, dailyMeal:1584,
    supplierMap:{ '米面油':'汉中粮食供应有限公司', '蔬菜':'南郑绿源蔬菜配送中心', '蛋类':'南郑区禽蛋供应商', '奶类':'蒙牛汉中区域经销商' },
    suppliers:['汉中绿源蔬菜配送','蒙牛汉中区域经销商'] },
  { id:'X003', name:'城关初中', type:'初中', canteen:'自营', students:1200, nutrition:1200, score:91, status:'正常', address:'陕西省汉中市南郑区城关街道', contact:'王芳', phone:'0916-5545234', sunKitchen:true, cameras:4, windows:3, coldStorage:15, dailyMeal:960,
    supplierMap:{ '蔬菜':'南郑绿源蔬菜配送中心', '肉类':'汉中顺康肉食品公司', '米面油':'汉中粮食供应有限公司' },
    suppliers:['南郑绿源蔬菜配送中心','汉中顺康肉食品公司'] },
  { id:'X004', name:'红寺坝镇中学', type:'初中', canteen:'自营', students:860, nutrition:860, score:88, status:'预警', address:'陕西省汉中市南郑区红寺坝镇', contact:'刘志强', phone:'0916-5567890', sunKitchen:true, cameras:3, windows:2, coldStorage:10, dailyMeal:688,
    supplierMap:{ '蛋类':'南郑区禽蛋供应商', '蔬菜':'南郑绿源蔬菜配送中心' },
    suppliers:['南郑区禽蛋供应商'] },
  { id:'X005', name:'城关小学', type:'小学', canteen:'自营', students:1560, nutrition:1560, score:95, status:'正常', address:'陕西省汉中市南郑区城关街道', contact:'陈丽', phone:'0916-5578901', sunKitchen:true, cameras:5, windows:4, coldStorage:20, dailyMeal:1248,
    supplierMap:{ '米面油':'汉中粮食供应有限公司', '蔬菜':'汉中绿源蔬菜配送', '蛋类':'南郑区禽蛋供应商', '奶类':'蒙牛汉中区域经销商', '肉类':'汉中顺康肉食品公司' },
    suppliers:['汉中绿源蔬菜配送','南郑粮油有限公司','蒙牛汉中区域经销商'] },
  { id:'X006', name:'大河坎小学', type:'小学', canteen:'自营', students:980, nutrition:980, score:88, status:'正常', address:'陕西省汉中市南郑区大河坎街道', contact:'赵敏', phone:'0916-5589012', sunKitchen:false, cameras:0, windows:3, coldStorage:12, dailyMeal:784,
    supplierMap:{ '蔬菜':'南郑绿源蔬菜配送中心', '米面油':'汉中粮食供应有限公司' },
    suppliers:['南郑绿源蔬菜配送中心','汉中粮食供应有限公司'] },
  { id:'X007', name:'协税镇中心小学', type:'小学', canteen:'自营', students:420, nutrition:420, score:82, status:'预警', address:'陕西省汉中市南郑区协税镇', contact:'周华', phone:'0916-5590123', sunKitchen:false, cameras:0, windows:2, coldStorage:5, dailyMeal:336,
    supplierMap:{ '蛋类':'南郑区禽蛋供应商' },
    suppliers:['南郑区禽蛋供应商'] },
  { id:'X008', name:'黄官镇中心小学', type:'小学', canteen:'自营', students:380, nutrition:380, score:90, status:'正常', address:'陕西省汉中市南郑区黄官镇', contact:'吴刚', phone:'0916-5601234', sunKitchen:true, cameras:2, windows:2, coldStorage:5, dailyMeal:304,
    supplierMap:{ '米面油':'汉中粮食供应有限公司', '蔬菜':'汉中绿源蔬菜配送' },
    suppliers:['汉中绿源蔬菜配送','汉中粮食供应有限公司'] },
];

function renderSchools() {
  const el = document.getElementById('page-schools');
  // 统计 KPI
  const totalSchools = schoolsData.length;
  const normalSchools = schoolsData.filter(s => s.status === '正常').length;
  const totalStudents = schoolsData.reduce((a, s) => a + s.students, 0);
  const totalNutrition = schoolsData.reduce((a, s) => a + s.nutrition, 0);
  const sunKitchenOn = schoolsData.filter(s => s.sunKitchen).length;
  const avgScore = Math.round(schoolsData.reduce((a, s) => a + s.score, 0) / totalSchools);

  el.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <div class="page-title">学校管理</div>
        <div class="page-subtitle">管理辖区内所有接入学校的基本信息与食堂配置</div>
      </div>
      <div class="page-actions">
        <button class="btn btn-ghost" onclick="exportSchoolSummary()" style="margin-right:6px">📊 导出汇总</button>
        <button class="btn btn-primary" onclick="showAddSchool()">+ 添加学校</button>
      </div>
    </div>

    <!-- KPI 指标卡片 -->
    <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:12px;margin-bottom:16px">
      ${[
        ['🏫', '接入学校', totalSchools + ' 所', '#165DFF'],
        ['✅', '运行正常', normalSchools + ' 所', '#00B42A'],
        ['👥', '在校生总数', totalStudents.toLocaleString() + ' 人', '#722ED1'],
        ['🍚', '营养餐覆盖', totalNutrition.toLocaleString() + ' 人', '#0FC6C2'],
        ['📹', '阳光厨房', sunKitchenOn + '/' + totalSchools, '#FF7D00'],
        ['🏅', '平均安全评分', avgScore + ' 分', avgScore >= 90 ? '#00B42A' : '#165DFF'],
      ].map(([icon, label, value, color]) => `
        <div class="stat-card" style="border-top:3px solid ${color};padding:14px">
          <div style="font-size:20px;margin-bottom:4px">${icon}</div>
          <div class="stat-card-value" style="color:${color};font-size:22px">${value}</div>
          <div class="stat-card-label">${label}</div>
        </div>
      `).join('')}
    </div>

    <div class="card">
      <div class="search-bar">
        <div class="search-input-wrap">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
          <input class="search-input" placeholder="搜索学校名称/联系人..." oninput="filterSchools(this.value)">
        </div>
        <select class="filter-select" onchange="filterSchoolType(this.value)">
          <option value="">全部类型</option>
          <option value="高中">高中</option>
          <option value="初中">初中</option>
          <option value="小学">小学</option>
        </select>
        <select class="filter-select" onchange="filterSchoolStatus(this.value)">
          <option value="">全部状态</option>
          <option value="正常">正常</option>
          <option value="预警">有预警</option>
        </select>
        <select class="filter-select" onchange="filterSunKitchen(this.value)">
          <option value="">阳光厨房</option>
          <option value="1">已开启</option>
          <option value="0">未开启</option>
        </select>
        <select class="filter-select" onchange="filterSupplierCoverage(this.value)">
          <option value="">供应商覆盖</option>
          <option value="full">品类全覆盖（5类）</option>
          <option value="partial">部分覆盖</option>
          <option value="none">未配置</option>
        </select>
      </div>
      <div class="table-wrap">
        <table id="schoolsTable">
          <thead>
            <tr>
              <th>学校名称</th><th>类型</th><th>食堂性质</th>
              <th>在校生</th><th>营养餐</th>
              <th>日均就餐</th><th>供应商覆盖</th><th>安全评分</th><th>阳光厨房</th><th>状态</th><th>操作</th>
            </tr>
          </thead>
          <tbody id="schoolsTbody">${renderSchoolRows()}</tbody>
        </table>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0 0">
        <div style="font-size:13px;color:#86909C">共 ${totalSchools} 所学校</div>
        <div class="pagination">
          <div class="page-btn active">1</div>
        </div>
      </div>
    </div>
  `;
}

function renderSchoolRows(data) {
  const list = data || schoolsData;
  return list.map(s => `
    <tr>
      <td><span style="font-weight:600">${s.name}</span></td>
      <td><span class="badge ${s.type==='高中'?'badge-primary':s.type==='初中'?'badge-warning':'badge-success'}">${s.type}</span></td>
      <td>${s.canteen}</td>
      <td>${s.students.toLocaleString()}</td>
      <td>${s.nutrition > 0 ? s.nutrition.toLocaleString() : '<span style="color:#86909C">—</span>'}</td>
      <td>${s.dailyMeal.toLocaleString()}</td>
      <td>${(function(){const m=s.supplierMap||{};const c=Object.keys(m).length;const full=c>=supplierCategories.length;const has=c>0;if(full) return '<span style="color:#00B42A;font-weight:600" title="'+Object.entries(m).map(([k,v])=>k+':'+v).join('\\n')+'">'+c+'/'+supplierCategories.length+'</span>';if(has) return '<span style="color:#FF7D00;font-weight:600" title="'+Object.entries(m).map(([k,v])=>k+':'+v).join('\\n')+'">'+c+'/'+supplierCategories.length+'</span>';return '<span style="color:#C9CDD4">'+c+'/'+supplierCategories.length+'</span>';})()}</td>
      <td>
        <div style="display:flex;align-items:center;gap:6px">
          <div class="progress-bar" style="width:72px">
            <div class="progress-fill" style="width:${s.score}%;background:${s.score>=90?'#00B42A':s.score>=80?'#165DFF':'#FF7D00'}"></div>
          </div>
          <b style="color:${s.score>=90?'#00B42A':s.score>=80?'#165DFF':'#FF7D00'}">${s.score}</b>
        </div>
      </td>
      <td>${s.sunKitchen ? '<span style="color:#00B42A;font-weight:700">✓</span>' : '<span style="color:#C9CDD4">—</span>'}</td>
      <td><span class="badge ${s.status==='正常'?'badge-success':'badge-warning'} badge-dot">${s.status}</span></td>
      <td>
        <button class="btn btn-sm btn-ghost" onclick="showSchoolDetail('${s.name}')">详情</button>
        <button class="btn btn-sm btn-primary" style="margin-left:4px" onclick="showSchoolManage('${s.name}')">管理</button>
      </td>
    </tr>
  `).join('');
}

function filterSchools(val) {
  const filtered = schoolsData.filter(s => s.name.includes(val) || s.contact.includes(val));
  document.getElementById('schoolsTbody').innerHTML = renderSchoolRows(filtered);
}

function filterSchoolType(val) {
  const filtered = val ? schoolsData.filter(s => s.type === val) : schoolsData;
  document.getElementById('schoolsTbody').innerHTML = renderSchoolRows(filtered);
}

function filterSchoolStatus(val) {
  const filtered = val ? schoolsData.filter(s => s.status === val) : schoolsData;
  document.getElementById('schoolsTbody').innerHTML = renderSchoolRows(filtered);
}

function filterSunKitchen(val) {
  const filtered = val ? schoolsData.filter(s => s.sunKitchen === (val === '1')) : schoolsData;
  document.getElementById('schoolsTbody').innerHTML = renderSchoolRows(filtered);
}
function filterSupplierCoverage(val) {
  const filtered = schoolsData.filter(s => {
    if (!val) return true;
    const map = s.supplierMap || {};
    const count = Object.keys(map).length;
    if (val === 'full') return count >= supplierCategories.length;
    if (val === 'partial') return count > 0 && count < supplierCategories.length;
    if (val === 'none') return count === 0;
    return true;
  });
  document.getElementById('schoolsTbody').innerHTML = renderSchoolRows(filtered);
}

// ===== 学校详情弹窗（数据驱动） =====
function showSchoolDetail(name) {
  const s = schoolsData.find(x => x.name === name);
  if (!s) return;

  // 从全局数据计算该校统计
  const schoolOrders = (typeof ordersData !== 'undefined' ? ordersData : []).filter(o => o.school === s.name);
  const schoolInv = (typeof invData !== 'undefined' ? invData : []).filter(i => {
    if (!i.orderId) return false;
    const order = (typeof ordersData !== 'undefined' ? ordersData : []).find(o => o.orderId === i.orderId);
    return order && order.school === s.name;
  });
  const schoolHealth = (typeof healthStaffData !== 'undefined' ? healthStaffData : []).filter(h => h.school === s.name);
  const healthExpired = schoolHealth.filter(h => getHealthStatus(h) === '已过期').length;
  const healthWarning = schoolHealth.filter(h => getHealthStatus(h) === '即将到期').length;

  const totalOrders = schoolOrders.length;
  const completedOrders = schoolOrders.filter(o => o.status === '已配送' || o.status === '配送中' || o.status === '已确认').length;
  const priceWarningOrders = schoolOrders.filter(o => o.status === '限价预警').length;
  const totalAmount = schoolInv.reduce((a, i) => {
    if (i.type !== '入库') return a;
    const q = parseFloat(i.qty.replace(/[^0-9.]/g, '')) || 0;
    const p = parseFloat((i.supplierQuote || '¥0').replace(/[^0-9.]/g, '')) || 0;
    return a + q * p;
  }, 0);

  showModal(`🏫 ${name}`, `
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px;padding-bottom:14px;border-bottom:1px solid #F0F0F0">
      <div style="width:40px;height:40px;border-radius:10px;background:#EBF0FF;display:flex;align-items:center;justify-content:center;font-size:20px">🏫</div>
      <div style="flex:1">
        <div style="font-weight:700;font-size:15px">${s.name}</div>
        <div style="font-size:12px;color:#86909C">${s.type} · ${s.canteen} · ${s.address}</div>
      </div>
      <span class="badge ${s.status==='正常'?'badge-success':'badge-warning'} badge-dot">${s.status}</span>
    </div>

    <!-- 基本信息 2x4 网格 -->
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:16px">
      ${[
        ['在校生', s.students + ' 人'],
        ['营养餐人数', s.nutrition > 0 ? s.nutrition + ' 人' : '不参与'],
        ['日均就餐', s.dailyMeal + ' 人'],
        ['安全评分', '<b style="color:'+(s.score>=90?'#00B42A':'#165DFF')+'">' + s.score + '</b> 分'],
        ['食堂负责人', s.contact],
        ['联系电话', s.phone],
        ['窗口数量', s.windows + ' 个'],
        ['冷库容量', s.coldStorage + ' m³'],
      ].map(([k,v]) => `
        <div style="background:#F7F8FA;border-radius:10px;padding:10px">
          <div style="font-size:11px;color:#86909C;margin-bottom:2px">${k}</div>
          <div style="font-size:13px;font-weight:600">${v}</div>
        </div>
      `).join('')}
    </div>

    <!-- 阳光厨房 + 供应商 -->
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px">
      <div style="background:#F7F8FA;border-radius:10px;padding:12px">
        <div style="font-size:13px;font-weight:600;margin-bottom:6px">📹 阳光厨房</div>
        <div style="font-size:13px;color:${s.sunKitchen?'#00B42A':'#FF7D00'}">
          ${s.sunKitchen ? '✓ 已开启 · '+s.cameras+' 个摄像头' : '⚠ 未开启'}
        </div>
      </div>
      <div style="background:#F7F8FA;border-radius:10px;padding:12px">
        <div style="font-size:13px;font-weight:600;margin-bottom:6px">🚚 接入供应商</div>
        <div style="font-size:13px;color:#4E5969">${s.supplierMap ? Object.entries(s.supplierMap).map(([cat, name]) => '<span style="display:inline-block;font-size:11px;color:#4E5969;background:#F2F3F5;padding:2px 6px;border-radius:4px;margin:2px 3px 2px 0">' + (catIcons[cat]||'') + ' ' + cat + '：' + name + '</span>').join('') : s.suppliers.join('、')}</div>
      </div>
    </div>

  `, '关闭', null);
  document.getElementById('modalConfirmBtn').style.display = 'none';
  document.getElementById('modal').querySelector('.modal-footer .btn-secondary').textContent = '关闭';
}

// ===== 学校管理弹窗（数据驱动） =====
function showSchoolManage(name) {
  const s = schoolsData.find(x => x.name === name);
  if (!s) return;

  const tabData = [
    { id:'info', label:'基本信息' },
    { id:'canteen', label:'食堂配置' },
    { id:'supplier', label:'供应商关联' },
  ];
  const tabNav = tabData.map((t,i) => `
    <div class="sm-tab ${i===0?'sm-tab-active':''}" onclick="smSwitchTab('${t.id}',this)" data-tab="${t.id}">${t.label}</div>
  `).join('');

  const panels = {
    info: `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:16px">
        <div class="sm-field"><div class="sm-label">学校名称</div><input class="form-control" value="${s.name}"></div>
        <div class="sm-field"><div class="sm-label">学校类型</div>
          <select class="form-control">
            <option ${s.type==='高中'?'selected':''}>高中</option>
            <option ${s.type==='初中'?'selected':''}>初中</option>
            <option ${s.type==='小学'?'selected':''}>小学</option>
          </select>
        </div>
        <div class="sm-field"><div class="sm-label">在校学生数</div><input class="form-control" type="number" value="${s.students}"></div>
        <div class="sm-field"><div class="sm-label">营养餐人数</div><input class="form-control" type="number" value="${s.nutrition||0}"></div>
        <div class="sm-field"><div class="sm-label">食堂负责人</div><input class="form-control" value="${s.contact}"></div>
        <div class="sm-field"><div class="sm-label">联系电话</div><input class="form-control" value="${s.phone}"></div>
        <div class="sm-field" style="grid-column:1/-1"><div class="sm-label">学校地址</div><input class="form-control" value="${s.address}"></div>
      </div>`,
    canteen: `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
        <div class="sm-field"><div class="sm-label">食堂性质</div>
          <select class="form-control"><option ${s.canteen==='自营'?'selected':''}>自营</option><option ${s.canteen==='承包制'?'selected':''}>承包制</option></select>
        </div>
        <div class="sm-field"><div class="sm-label">日均就餐人次</div><input class="form-control" type="number" value="${s.dailyMeal}"></div>
        <div class="sm-field"><div class="sm-label">窗口数量</div><input class="form-control" type="number" value="${s.windows}"></div>
        <div class="sm-field"><div class="sm-label">冷库容量(m³)</div><input class="form-control" type="number" value="${s.coldStorage}"></div>
        <div class="sm-field"><div class="sm-label">是否开启阳光厨房</div>
          <select class="form-control"><option ${s.sunKitchen?'selected':''}>已开启</option><option ${!s.sunKitchen?'selected':''}>未开启</option></select>
        </div>
        <div class="sm-field"><div class="sm-label">摄像头数量</div><input class="form-control" type="number" value="${s.cameras}"></div>
      </div>`,
    supplier: `
      <div style="padding:4px 0">
        <div style="background:linear-gradient(135deg,#F0F5FF,#E8EDFF);border:1px solid #C9D4FF;border-radius:10px;padding:12px 14px;margin-bottom:16px;display:flex;align-items:center;gap:10px">
          <div style="width:36px;height:36px;border-radius:8px;background:#165DFF;display:flex;align-items:center;justify-content:center;flex-shrink:0">
            <span style="font-size:18px">🏫</span>
          </div>
          <div style="flex:1">
            <div style="font-size:13px;font-weight:700;color:#165DFF">${s.name}</div>
            <div style="font-size:12px;color:#4E5969">按食材品类为该校指定供应商，采购时将自动匹配对应供应商</div>
          </div>
        </div>
        
        <div style="font-size:13px;font-weight:600;color:#1D2129;margin-bottom:12px">📋 食材品类与供应商配置</div>
        
        <div style="display:grid;grid-template-columns:repeat(${supplierCategories.length},1fr);gap:10px;margin-bottom:16px">
          ${supplierCategories.map(cat => `
            <div style="text-align:center;font-size:13px;font-weight:600;color:#4E5969;padding:8px 0;background:#F7F8FA;border-radius:8px;border:2px solid ${catColors[cat]||'#E5E6EB'};border-bottom-width:4px">
              <div style="font-size:20px;margin-bottom:4px">${catIcons[cat] || ''}</div>
              <div>${cat}</div>
            </div>
          `).join('')}
        </div>
        
        <div style="display:grid;grid-template-columns:repeat(${supplierCategories.length},1fr);gap:10px;margin-bottom:16px">
          ${supplierCategories.map(cat => {
            const current = s.supplierMap ? s.supplierMap[cat] : '';
            const options = (typeof suppliersData !== 'undefined' ? suppliersData : []).filter(sp => sp.cat === cat || (sp.supplyCategories && sp.supplyCategories.includes(cat)));
            const hasSupplier = current && current !== '';
            return '<div style="background:#FAFBFC;border-radius:8px;padding:10px;border:1px solid ' + (hasSupplier?'#00B42A':'#E5E6EB') + '">'
              + '<div style="font-size:11px;color:#86909C;margin-bottom:6px">' + (catIcons[cat]||'') + ' ' + cat + '</div>'
              + '<select class="form-control sm-supplier-select" data-cat="' + cat + '" style="font-size:13px;padding:8px 10px;width:100%;border-color:' + (hasSupplier?'#00B42A':'') + '">'
              + '<option value="">-- 未选择供应商 --</option>'
              + options.map(o => '<option value="' + o.name + '"' + (current === o.name ? ' selected' : '') + '>' + o.name + '</option>').join('')
              + '</select>'
              + (hasSupplier ? '<div style="font-size:11px;color:#00B42A;margin-top:6px;display:flex;align-items:center;gap:4px">✓ 已配置</div>' : '<div style="font-size:11px;color:#86909C;margin-top:6px">⚠ 未配置</div>')
              + '</div>';
          }).join('')}
        </div>
        
        <div style="background:#FFF7E8;border:1px solid #FFE4BA;border-radius:8px;padding:12px 14px">
          <div style="font-size:12px;font-weight:600;color:#FF7D00;margin-bottom:6px">💡 配置说明</div>
          <div style="font-size:12px;color:#4E5969;line-height:1.6">
            • 每个食材品类可以独立指定供应商<br>
            • 未配置的品类在采购时需要手动选择供应商<br>
            • 配置后，该学校采购对应品类食材时将自动匹配指定供应商
          </div>
        </div>
        
        <div style="margin-top:16px;padding:12px;background:#F7F8FA;border-radius:8px">
          <div style="font-size:12px;font-weight:600;color:#1D2129;margin-bottom:8px">📊 当前配置概览</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px">
            ${supplierCategories.map(cat => {
              const current = s.supplierMap ? s.supplierMap[cat] : '';
              if (current) {
                return '<span style="display:inline-flex;align-items:center;gap:4px;font-size:12px;color:#1D2129;background:#E8F5E9;padding:4px 10px;border-radius:4px;border:1px solid #00B42A">'
                  + '<span style="color:#00B42A">✓</span> ' + (catIcons[cat]||'') + ' ' + cat + '：' + current + '</span>';
              } else {
                return '<span style="display:inline-flex;align-items:center;gap:4px;font-size:12px;color:#86909C;background:#F2F3F5;padding:4px 10px;border-radius:4px">'
                  + '<span>○</span> ' + (catIcons[cat]||'') + ' ' + cat + '：未配置</span>';
              }
            }).join('')}
          </div>
        </div>
      </div>`,
  };

  const body = `
    <style>
      .sm-tabs{display:flex;gap:4px;border-bottom:2px solid #F0F0F0;margin-bottom:16px}
      .sm-tab{padding:8px 16px;font-size:13px;color:#86909C;cursor:pointer;border-bottom:2px solid transparent;margin-bottom:-2px;border-radius:4px 4px 0 0;transition:.2s}
      .sm-tab:hover{color:#165DFF;background:#F0F5FF}
      .sm-tab-active{color:#165DFF!important;border-bottom-color:#165DFF!important;font-weight:600}
      .sm-label{font-size:12px;color:#86909C;margin-bottom:4px}
      .sm-field{}
      .sm-panel{display:none}.sm-panel.active{display:block}
    </style>
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px">
      <div style="width:36px;height:36px;border-radius:10px;background:#EBF0FF;display:flex;align-items:center;justify-content:center;font-size:18px">🏫</div>
      <div>
        <div style="font-weight:700;font-size:15px">${s.name}</div>
        <div style="font-size:12px;color:#86909C">${s.type} · ${s.canteen} · 安全评分 <b style="color:${s.score>=90?'#00B42A':'#165DFF'}">${s.score}</b> · ${s.students}人在校</div>
      </div>
      <span class="badge ${s.status==='正常'?'badge-success':'badge-warning'} badge-dot" style="margin-left:auto">${s.status}</span>
    </div>
    <div class="sm-tabs">${tabNav}</div>
    ${tabData.map((t,i) => `<div class="sm-panel ${i===0?'active':''}" id="smpanel-${t.id}">${panels[t.id]}</div>`).join('')}
  `;

  showModal('学校管理', body, '保存修改', () => {
    // 保存供应商关联矩阵
    const selects = document.querySelectorAll('.sm-supplier-select');
    if (selects.length > 0 && school.supplierMap) {
      selects.forEach(sel => {
        const cat = sel.getAttribute('data-cat');
        const val = sel.value;
        if (val) { school.supplierMap[cat] = val; } else { delete school.supplierMap[cat]; }
      });
      // 同步旧字段
      school.suppliers = Object.values(school.supplierMap);
    }
    showToast('修改已保存', 'success');
    renderSchools();
  });
  document.getElementById('modalConfirmBtn').textContent = '保存修改';
}

function smSwitchTab(id, el) {
  document.querySelectorAll('.sm-tab').forEach(t => t.classList.remove('sm-tab-active'));
  document.querySelectorAll('.sm-panel').forEach(p => p.classList.remove('active'));
  el.classList.add('sm-tab-active');
  const panel = document.getElementById('smpanel-' + id);
  if (panel) panel.classList.add('active');
}

// ===== 添加学校 =====
function showAddSchool() {
  showModal('添加学校', `
    <div class="form-group">
      <label class="form-label">学校名称 <span class="required">*</span></label>
      <input class="form-control" placeholder="请输入学校全称">
    </div>
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">学校类型 <span class="required">*</span></label>
        <select class="form-control"><option>高中</option><option>初中</option><option>小学</option></select>
      </div>
      <div class="form-group">
        <label class="form-label">食堂性质 <span class="required">*</span></label>
        <select class="form-control"><option>自营</option><option>承包制</option></select>
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">在校学生数</label>
        <input class="form-control" type="number" placeholder="人数">
      </div>
      <div class="form-group">
        <label class="form-label">营养餐人数</label>
        <input class="form-control" type="number" placeholder="人数（高中可填 0）">
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">食堂负责人</label>
        <input class="form-control" placeholder="姓名">
      </div>
      <div class="form-group">
        <label class="form-label">联系电话</label>
        <input class="form-control" placeholder="手机号码">
      </div>
    </div>
    <div class="form-group">
      <label class="form-label">学校地址</label>
      <input class="form-control" placeholder="详细地址">
    </div>
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">窗口数量</label>
        <input class="form-control" type="number" placeholder="数量">
      </div>
      <div class="form-group">
        <label class="form-label">冷库容量(m³)</label>
        <input class="form-control" type="number" placeholder="容量">
      </div>
    </div>
    <div class="form-group">
      <label class="form-label">接入供应商</label>
      <input class="form-control" placeholder="多个供应商用顿号分隔">
    </div>
  `, '保存', () => showToast('学校已添加成功', 'success'));
}

// ===== 导出汇总 =====
function exportSchoolSummary() {
  let csv = '\uFEFF学校名称,类型,食堂性质,在校生,营养餐,日均就餐,安全评分,阳光厨房,状态,食堂负责人,联系电话,地址,窗口数,冷库容量,供应商\n';
  schoolsData.forEach(s => {
    csv += `${s.name},${s.type},${s.canteen},${s.students},${s.nutrition},${s.dailyMeal},${s.score},${s.sunKitchen?'已开启':'未开启'},${s.status},${s.contact},${s.phone},${s.address},${s.windows},${s.coldStorage},"${s.supplierMap ? Object.entries(s.supplierMap).map(([c,n])=>c+':'+n).join('、') : s.suppliers.join('、')}"\n`;
  });
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = '学校管理汇总_' + new Date().toISOString().slice(0,10) + '.csv';
  a.click();
  showToast('汇总已导出', 'success');
}

// 健康证状态计算（兼容函数）
function getHealthStatus(h) {
  if (typeof window._getHealthStatus === 'function') return window._getHealthStatus(h);
  if (!h.expiry) return '正常';
  const now = new Date();
  const exp = new Date(h.expiry);
  const diff = (exp - now) / (1000 * 60 * 60 * 24);
  if (diff < 0) return '已过期';
  if (diff < 30) return '即将到期';
  return '正常';
}
