// ===== 出入库管理（电子秤 + 手动双模式） =====
function renderInventory() {
  const el = document.getElementById('page-inventory');
  el.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <div class="page-title">出入库管理</div>
        <div class="page-subtitle">电子秤智能识别 · 过秤即录入 · 支持手动补录</div>
      </div>
      <div class="page-actions" style="display:flex;gap:8px;align-items:center">
        <div style="display:flex;align-items:center;gap:6px;padding:6px 14px;background:#E8F8ED;border-radius:8px;font-size:13px;color:#00B42A;font-weight:600">
          <div style="width:8px;height:8px;border-radius:50%;background:#00B42A;animation:pulse 1.5s infinite"></div>
          电子秤在线
        </div>
        <button class="btn btn-success" onclick="showScalePanel('in')">📥 过秤入库</button>
        <button class="btn btn-warning" onclick="showScalePanel('out')">📤 过秤出库</button>
        <button class="btn btn-ghost" onclick="showStockIn()">✏️ 手动入库</button>
        <button class="btn btn-ghost" onclick="showStockOut()">✏️ 手动出库</button>
      </div>
    </div>
    <style>@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}</style>

    <!-- 库存总量概览 -->
    <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:14px;margin-bottom:16px">
      ${getInventorySummary().map(item => `
        <div class="stat-card" style="cursor:pointer;border-top:3px solid ${item.color}" onclick="showInventoryCatDetail('${item.cat}')">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
            <span style="font-weight:700;font-size:14px;color:#1D2129">${item.cat}</span>
            <span style="font-size:18px">${item.icon}</span>
          </div>
          <div style="font-size:24px;font-weight:800;color:${item.warn?'#F53F3F':item.color}">${item.total}<span style="font-size:13px;font-weight:500;color:#86909C"> ${item.unit}</span></div>
          <div style="display:flex;justify-content:space-between;margin-top:8px;font-size:11px;color:#86909C">
            <span>入库 ${item.inTotal}</span>
            <span>出库 ${item.outTotal}</span>
          </div>
          <div class="progress-bar" style="margin-top:4px">
            <div class="progress-fill" style="width:${item.pct}%;background:${item.warn?'#F53F3F':item.color}"></div>
          </div>
          <div style="font-size:11px;color:${item.warn?'#F53F3F':'#86909C'};margin-top:4px">
            ${item.warn?'⚠️ 库存不足，建议补货':'库存正常 · 点击查看明细'}
          </div>
        </div>
      `).join('')}
    </div>

    <!-- 汇总指标 -->
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:16px">
      <div style="background:#F7F8FA;border-radius:12px;padding:14px;display:flex;align-items:center;gap:12px">
        <div style="width:40px;height:40px;border-radius:10px;background:#E8F8ED;display:flex;align-items:center;justify-content:center">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="#00B42A"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/></svg>
        </div>
        <div>
          <div style="font-size:22px;font-weight:800;color:#00B42A">+1,420</div>
          <div style="font-size:12px;color:#86909C">本月入库总量</div>
        </div>
      </div>
      <div style="background:#F7F8FA;border-radius:12px;padding:14px;display:flex;align-items:center;gap:12px">
        <div style="width:40px;height:40px;border-radius:10px;background:#FFF3E8;display:flex;align-items:center;justify-content:center">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="#FF7D00"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/></svg>
        </div>
        <div>
          <div style="font-size:22px;font-weight:800;color:#FF7D00">-1,285</div>
          <div style="font-size:12px;color:#86909C">本月出库总量</div>
        </div>
      </div>
      <div style="background:#F7F8FA;border-radius:12px;padding:14px;display:flex;align-items:center;gap:12px">
        <div style="width:40px;height:40px;border-radius:10px;background:#EBF0FF;display:flex;align-items:center;justify-content:center">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="#165DFF"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2z"/></svg>
        </div>
        <div>
          <div style="font-size:22px;font-weight:800;color:#165DFF">15</div>
          <div style="font-size:12px;color:#86909C">当前库存品种</div>
        </div>
      </div>
      <div style="background:#F7F8FA;border-radius:12px;padding:14px;display:flex;align-items:center;gap:12px">
        <div style="width:40px;height:40px;border-radius:10px;background:#FFECEC;display:flex;align-items:center;justify-content:center">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="#F53F3F"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg>
        </div>
        <div>
          <div style="font-size:22px;font-weight:800;color:#F53F3F">2</div>
          <div style="font-size:12px;color:#86909C">低库存预警</div>
        </div>
      </div>
    </div>

    <div class="tabs" id="invTabs">
      <div class="tab-item active" data-filter="all" onclick="switchInvTab(this)">全部记录</div>
      <div class="tab-item" data-filter="in" onclick="switchInvTab(this)">入库记录</div>
      <div class="tab-item" data-filter="out" onclick="switchInvTab(this)">出库记录</div>
      <div class="tab-item" data-filter="scale" onclick="switchInvTab(this)">过秤记录</div>
      <div class="tab-item" data-filter="supplement" onclick="switchInvTab(this)">补录记录 <span class="badge badge-warning" style="margin-left:4px">3</span></div>
    </div>

    <div class="card">
      <div class="search-bar">
        <div class="search-input-wrap" style="max-width:280px">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
          <input class="search-input" placeholder="搜索食材名称..." oninput="filterInvRows()">
        </div>
        <input class="filter-select" type="date" id="invDateFilter" style="padding:8px 12px;border:1.5px solid #E5E6EB;border-radius:10px;font-size:13px" onchange="filterInvRows()">
        <select class="filter-select" id="invCatFilter" onchange="filterInvRows()">
          <option value="">全部品类</option><option>米面油</option><option>蔬菜</option><option>肉类</option><option>蛋类</option><option>奶类</option>
        </select>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>业务日期</th><th>食材名称</th><th>品类</th><th>类型</th><th>数量</th><th>关联订单/用途</th><th>操作人</th><th>录入时间</th><th>数据来源</th></tr>
          </thead>
          <tbody id="invTbody">${renderInvRows(invData)}</tbody>
        </table>
      </div>
      <div class="pagination">
        <div class="page-btn active">1</div>
        <div class="page-btn">2</div>
        <div class="page-btn">3</div>
        <div class="page-btn">›</div>
      </div>
    </div>
  `;
}

// ===== 电子秤称重面板 =====
function showScalePanel(mode) {
  const isIn = mode === 'in';
  const accentColor = isIn ? '#00B42A' : '#FF7D00';
  const demoWeight = (Math.random() * 30 + 5).toFixed(1);
  const recognized = [
    { name:'大白菜', cat:'蔬菜', confidence:96 },
    { name:'猪五花', cat:'肉类', confidence:92 },
    { name:'鸡蛋',   cat:'蛋类', confidence:88 },
  ][Math.floor(Math.random()*3)];

  const body = `
    <style>
      .scale-display{background:${isIn?'#0D1B0E':'#1B1400'};border-radius:16px;padding:28px;text-align:center;margin-bottom:20px;position:relative;overflow:hidden}
      .scale-display::before{content:'';position:absolute;top:-50%;left:-50%;width:200%;height:200%;background:radial-gradient(circle,${accentColor}15,transparent 70%);pointer-events:none}
      .scale-weight{font-size:56px;font-weight:900;color:${accentColor};line-height:1;font-family:'Courier New',monospace;text-shadow:0 0 20px ${accentColor}40;position:relative}
      .scale-unit{font-size:20px;color:${accentColor}99;margin-left:4px}
      .scale-stable{font-size:13px;color:#00B42A;margin-top:8px;position:relative}
      .scale-recognized{background:${isIn?'#E8F8ED':'#FFF3E8'};border:1.5px solid ${accentColor}30;border-radius:12px;padding:14px 16px;margin-bottom:16px;display:flex;align-items:center;gap:12px}
      .scale-confidence{width:40px;height:40px;border-radius:50%;border:3px solid ${accentColor};display:flex;align-items:center;justify-content:center;font-weight:800;font-size:14px;color:${accentColor};flex-shrink:0}
    </style>

    <!-- 实时重量读数 -->
    <div class="scale-display">
      <div style="font-size:12px;color:#ffffff60;margin-bottom:8px;letter-spacing:2px">${isIn?'入库称重':'出库称重'} · 实时读数</div>
      <div class="scale-weight" id="scaleReading">${demoWeight}<span class="scale-unit">kg</span></div>
      <div class="scale-stable">✓ 重量已稳定 · 等待确认</div>
    </div>

    <!-- AI 食材识别 -->
    <div class="scale-recognized">
      <div class="scale-confidence">${recognized.confidence}%</div>
      <div style="flex:1">
        <div style="font-size:12px;color:#86909C">智能识别结果</div>
        <div style="font-size:16px;font-weight:700;color:#1D2129">${recognized.name}</div>
        <div style="font-size:12px;color:#86909C">品类：<span class="badge badge-gray">${recognized.cat}</span></div>
      </div>
      <button class="btn btn-sm btn-ghost" id="switchToManualBtn" onclick="switchToManualSelect()">切换 ↻</button>
    </div>

    <!-- 手动选择区域（默认隐藏） -->
    <div id="manualSelectArea" style="display:none;margin-bottom:16px">
      <div style="background:#F7F8FA;border-radius:12px;padding:16px">
        <div style="font-size:13px;font-weight:600;color:#1D2129;margin-bottom:10px">✋ 手动选择食材</div>
        <div class="form-group" style="margin-bottom:10px">
          <label class="form-label">品类</label>
          <select class="form-control" id="manualCatSelect" onchange="updateManualFoodOptions()">
            <option value="蔬菜">蔬菜</option><option value="肉类">肉类</option><option value="蛋类">蛋类</option><option value="米面油">米面油</option><option value="奶类">奶类</option>
          </select>
        </div>
        <div class="form-group" style="margin-bottom:10px">
          <label class="form-label">食材名称</label>
          <select class="form-control" id="manualFoodSelect">
          </select>
        </div>
        <div style="text-align:right">
          <button class="btn btn-sm btn-ghost" onclick="switchToAutoRecognize()">← 返回自动识别</button>
        </div>
      </div>
    </div>

    <!-- 业务表单 -->
    ${isIn ? `
      <div class="form-group" style="margin-bottom:12px">
        <label class="form-label">供应商 <span class="required">*</span></label>
        <select class="form-control">
          <option>南郑绿源蔬菜配送中心</option>
          <option>汉中顺康肉食品公司</option>
          <option>汉中粮食供应有限公司</option>
          <option>南郑区禽蛋供应商</option>
          <option>蒙牛汉中区域经销商</option>
        </select>
      </div>
    ` : `
      <div class="form-row" style="margin-bottom:12px">
        <div class="form-group">
          <label class="form-label">餐次</label>
          <select class="form-control"><option>早餐</option><option selected>午餐</option><option>晚餐</option></select>
        </div>
        <div class="form-group">
          <label class="form-label">用途说明</label>
          <input class="form-control" placeholder="如：午餐红烧肉用料">
        </div>
      </div>
    `}
    <div class="form-group" style="margin-bottom:12px">
      <label class="form-label">操作人</label>
      <select class="form-control"><option>张师傅</option><option>李厨师</option><option>王师傅</option></select>
    </div>

    <div style="display:flex;gap:10px;margin-top:16px">
      <button class="btn" style="flex:1;padding:12px;font-size:14px;font-weight:600;background:#F2F3F5;color:#4E5969" onclick="closeModal()">去皮归零</button>
      <button class="btn btn-primary" style="flex:2;padding:12px;font-size:14px;font-weight:600;background:${accentColor};border-color:${accentColor}" onclick="confirmScaleRecord('${mode}','${recognized.name}','${recognized.cat}',${demoWeight})">
        ${isIn?'✓ 确认入库':'✓ 确认出库'}
      </button>
    </div>

    <div style="margin-top:12px;padding:10px;background:#F7F8FA;border-radius:8px;font-size:12px;color:#86909C;text-align:center">
      电子秤型号：HC-2026A · AI食材识别 v3.2 · 数据自动同步至库存台账
    </div>
  `;

  showModal(isIn ? '📥 过秤入库' : '📤 过秤出库', body, null, null);
  document.getElementById('modalConfirmBtn').style.display = 'none';
  startScaleAnim(parseFloat(demoWeight), accentColor);
}

// ===== 食材手动选择数据 =====
const manualFoodMap = {
  '蔬菜': ['大白菜','土豆','西红柿','青椒','黄瓜','茄子','豆角','生菜','洋葱','胡萝卜'],
  '肉类': ['猪五花','鸡胸肉','排骨','牛肉','羊肉','猪里脊','鸭肉','猪蹄'],
  '蛋类': ['鸡蛋','鸭蛋','鹌鹑蛋','皮蛋'],
  '米面油': ['大米（东北粳米）','面粉','食用油','挂面','小米','糯米'],
  '奶类': ['纯牛奶（250ml）','酸奶（100g）','奶酪','奶粉'],
};

function switchToManualSelect() {
  const recognized = document.querySelector('.scale-recognized');
  const manualArea = document.getElementById('manualSelectArea');
  const switchBtn = document.getElementById('switchToManualBtn');
  if (recognized) recognized.style.display = 'none';
  if (manualArea) manualArea.style.display = 'block';
  if (switchBtn) switchBtn.style.display = 'none';
  // 初始化手动选择下拉
  updateManualFoodOptions();
}

function switchToAutoRecognize() {
  const recognized = document.querySelector('.scale-recognized');
  const manualArea = document.getElementById('manualSelectArea');
  const switchBtn = document.getElementById('switchToManualBtn');
  if (recognized) recognized.style.display = 'flex';
  if (manualArea) manualArea.style.display = 'none';
  if (switchBtn) switchBtn.style.display = 'inline-flex';
}

function updateManualFoodOptions() {
  const catEl = document.getElementById('manualCatSelect');
  const foodEl = document.getElementById('manualFoodSelect');
  if (!catEl || !foodEl) return;
  const cat = catEl.value;
  const foods = manualFoodMap[cat] || [];
  foodEl.innerHTML = foods.map(f => `<option value="${f}">${f}</option>`).join('');
}

function getSelectedFoodInfo() {
  const manualArea = document.getElementById('manualSelectArea');
  if (manualArea && manualArea.style.display !== 'none') {
    const cat = document.getElementById('manualCatSelect');
    const food = document.getElementById('manualFoodSelect');
    return { name: food ? food.value : '', cat: cat ? cat.value : '', manual: true };
  }
  return { manual: false };
}

let scaleTimer = null;
function startScaleAnim(base, color) {
  if (scaleTimer) clearInterval(scaleTimer);
  let ticks = 0;
  scaleTimer = setInterval(() => {
    const el = document.getElementById('scaleReading');
    if (!el || ++ticks > 5) { clearInterval(scaleTimer); return; }
    el.innerHTML = (base + (Math.random()-0.5)*0.4).toFixed(1) + '<span class="scale-unit">kg</span>';
  }, 200);
}

function confirmScaleRecord(mode, name, cat, weight) {
  // 检查是否在手动选择模式
  const sel = getSelectedFoodInfo();
  let useName = name, useCat = cat, sourceTag = '过秤自动';
  if (sel.manual && sel.name) {
    useName = sel.name;
    useCat = sel.cat;
    sourceTag = '过秤·手动选品';
  }
  closeModal();
  if (scaleTimer) { clearInterval(scaleTimer); scaleTimer = null; }
  const jin = (weight * 2).toFixed(0);
  const typeStr = mode === 'in' ? '入库' : '出库';
  showToast(`${typeStr}成功：${useName} ${jin}斤（${weight}kg）· ${sourceTag}`, 'success');
  // 推送消息
  if (typeof pushNotification === 'function') {
    pushNotification({
      type: typeStr === '入库' ? 'order' : 'safety',
      icon: typeStr === '入库' ? '📥' : '📤',
      iconBg: 'notif-type-order',
      title: (typeStr === '入库' ? '食材' : '食材') + typeStr + '成功',
      desc: useName + ' ' + jin + '斤（' + weight + 'kg）' + sourceTag,
      page: 'inventory',
      action: '查看记录',
    });
  }
  if (document.getElementById('invTbody')) {
    const now = new Date();
    const timeStr = String(now.getHours()).padStart(2,'0') + ':' + String(now.getMinutes()).padStart(2,'0');
    invData.unshift({ date:'2026-04-13', name:useName, cat:useCat, type:typeStr, qty:(mode==='in'?'+':'-')+jin+'斤', source:sourceTag, operator:'张师傅', time:timeStr, note:'', supplement:false, scale:true });
    filterInvRows();
  }
}

// ===== 库存汇总数据 =====
function getInventorySummary() {
  const summary = [
    { cat:'米面油', icon:'🌾', color:'#165DFF', total:420, inTotal:580, outTotal:160, unit:'斤', max:800, warn:false },
    { cat:'蔬菜',   icon:'🥦', color:'#00B42A', total:85,  inTotal:620, outTotal:535, unit:'斤', max:300, warn:false },
    { cat:'肉类',   icon:'🥩', color:'#F53F3F', total:28,  inTotal:145, outTotal:117, unit:'斤', max:100, warn:true },
    { cat:'蛋类',   icon:'🥚', color:'#FF7D00', total:42,  inTotal:95,  outTotal:53,  unit:'斤', max:80, warn:false },
    { cat:'奶类',   icon:'🥛', color:'#7B2FBE', total:18,  inTotal:48,  outTotal:30,  unit:'箱', max:60, warn:false },
  ];
  summary.forEach(s => { s.pct = Math.min(Math.round(s.total / s.max * 100), 100); });
  return summary;
}

// ===== 品类库存详情弹窗 =====
function showInventoryCatDetail(cat) {
  const items = {
    '米面油': [{ name:'大米（东北粳米）', stock:'260斤', in:320, out:60 },{ name:'面粉（25kg袋）', stock:'80斤', in:120, out:40 },{ name:'食用油（5L桶）', stock:'50桶', in:80, out:30 },{ name:'挂面', stock:'30斤', in:60, out:30 }],
    '蔬菜':   [{ name:'大白菜', stock:'25斤', in:120, out:95 },{ name:'土豆', stock:'20斤', in:180, out:160 },{ name:'西红柿', stock:'15斤', in:100, out:85 },{ name:'青椒', stock:'12斤', in:80, out:68 },{ name:'其他时令蔬菜', stock:'13斤', in:140, out:127 }],
    '肉类':   [{ name:'猪五花', stock:'8斤', in:45, out:37 },{ name:'鸡胸肉', stock:'10斤', in:40, out:30 },{ name:'排骨', stock:'5斤', in:35, out:30 },{ name:'牛肉', stock:'5斤', in:25, out:20 }],
    '蛋类':   [{ name:'鸡蛋（散装）', stock:'30斤', in:65, out:35 },{ name:'鸭蛋', stock:'12斤', in:30, out:18 }],
    '奶类':   [{ name:'纯牛奶（250ml）', stock:'10箱', in:28, out:18 },{ name:'酸奶（100g）', stock:'8箱', in:20, out:12 }],
  };
  const colors = {'米面油':'#165DFF','蔬菜':'#00B42A','肉类':'#F53F3F','蛋类':'#FF7D00','奶类':'#7B2FBE'};
  const list = items[cat] || [];
  showModal(cat + ' 库存明细', `
    <div style="margin-bottom:14px;padding:10px 14px;background:#F0F5FF;border-radius:10px;font-size:13px;color:#165DFF">
      💡 当前库存 = 本月入库累计 − 本月出库累计。低库存品种将自动触发补货提醒。
    </div>
    <table style="width:100%;font-size:13px;border-collapse:collapse">
      <thead><tr style="background:#F7F8FA">
        <th style="padding:8px 10px;text-align:left;color:#86909C;font-weight:500">食材名称</th>
        <th style="padding:8px;text-align:left;color:#86909C;font-weight:500">当前库存</th>
        <th style="padding:8px;text-align:right;color:#86909C;font-weight:500">入库</th>
        <th style="padding:8px;text-align:right;color:#86909C;font-weight:500">出库</th>
      </tr></thead>
      <tbody>${list.map(i=>`
        <tr style="border-bottom:1px solid #F2F3F5">
          <td style="padding:10px;font-weight:600">${i.name}</td>
          <td style="padding:10px;font-weight:700;color:${colors[cat]}">${i.stock}</td>
          <td style="padding:10px;text-align:right;color:#00B42A">+${i.in}</td>
          <td style="padding:10px;text-align:right;color:#FF7D00">-${i.out}</td>
        </tr>`).join('')}
      </tbody>
    </table>
  `, '关闭', null);
  document.getElementById('modalConfirmBtn').style.display = 'none';
}

// ===== 出入库明细数据 =====
const invData = [
  // ---- 2026-04-13 ----
  { date:'2026-04-13', name:'大白菜', cat:'蔬菜', type:'入库', qty:'+30斤', source:'采购入库', orderId:'CG20260413001', operator:'张师傅', time:'08:30', note:'关联订单：CG20260413001', supplement:false, scale:false, supplierQuote:'¥4.80/斤', supplier:'南郑绿源蔬菜配送中心' },
  { date:'2026-04-13', name:'猪五花', cat:'肉类', type:'出库', qty:'-30斤', source:'午餐用料', mealUsage:'午餐 · 红烧肉', orderId:null, operator:'李厨师', time:'09:15', note:'', supplement:false, scale:true },
  { date:'2026-04-13', name:'鸡蛋', cat:'蛋类', type:'入库', qty:'+50斤', source:'采购入库', orderId:'CG20260413005', operator:'张师傅', time:'09:30', note:'关联订单：CG20260413005', supplement:false, scale:false, supplierQuote:'¥5.20/斤', supplier:'南郑区禽蛋供应商' },
  { date:'2026-04-13', name:'大米', cat:'米面油', type:'出库', qty:'-80斤', source:'午餐主食', mealUsage:'午餐 · 米饭', orderId:null, operator:'张师傅', time:'10:02', note:'', supplement:false, scale:true },
  { date:'2026-04-13', name:'牛奶', cat:'奶类', type:'入库', qty:'+24箱', source:'采购入库', orderId:'CG20260412001', operator:'李厨师', time:'10:45', note:'关联订单：CG20260412001', supplement:false, scale:false, supplierQuote:'¥48.00/箱', supplier:'蒙牛汉中区域经销商' },
  { date:'2026-04-13', name:'西红柿', cat:'蔬菜', type:'出库', qty:'-35斤', source:'午餐用料', mealUsage:'午餐 · 西红柿蛋汤', orderId:null, operator:'李厨师', time:'11:10', note:'', supplement:false, scale:true },
  { date:'2026-04-13', name:'土豆', cat:'蔬菜', type:'入库', qty:'+60斤', source:'采购入库', orderId:'CG20260413001', operator:'张师傅', time:'11:35', note:'关联订单：CG20260413001', supplement:false, scale:false, supplierQuote:'¥4.80/斤', supplier:'南郑绿源蔬菜配送中心' },
  // ---- 2026-04-12 ----
  { date:'2026-04-12', name:'面粉', cat:'米面油', type:'入库', qty:'+200斤', source:'采购入库', orderId:'CG20260411002', operator:'张师傅', time:'08:15', note:'关联订单：CG20260411002', supplement:false, scale:false, supplierQuote:'¥2.40/斤', supplier:'汉中粮食供应有限公司' },
  { date:'2026-04-12', name:'鸡胸肉', cat:'肉类', type:'出库', qty:'-20斤', source:'午餐用料', mealUsage:'午餐 · 宫保鸡丁', orderId:null, operator:'李厨师', time:'09:20', note:'', supplement:false, scale:true },
  { date:'2026-04-12', name:'鸡蛋', cat:'蛋类', type:'出库', qty:'-15斤', source:'早餐用料', mealUsage:'早餐 · 煎蛋', orderId:null, operator:'张师傅', time:'10:30', note:'', supplement:false, scale:false },
  { date:'2026-04-12', name:'纯牛奶', cat:'奶类', type:'入库', qty:'+60箱', source:'采购入库', orderId:'CG20260412001', operator:'李厨师', time:'09:15', note:'关联订单：CG20260412001', supplement:false, scale:false, supplierQuote:'¥48.00/箱', supplier:'蒙牛汉中区域经销商' },
  { date:'2026-04-12', name:'猪肉', cat:'肉类', type:'入库', qty:'+80斤', source:'采购入库', orderId:'CG20260413002', operator:'王师傅', time:'08:30', note:'关联订单：CG20260413002', supplement:false, scale:false, supplierQuote:'¥28.00/斤', supplier:'汉中顺康肉食品公司' },
  // ---- 2026-04-11（补录） ----
  { date:'2026-04-11', name:'食用油', cat:'米面油', type:'入库', qty:'+30桶', source:'采购入库', orderId:'CG20260410001', operator:'张师傅', time:'08:20', note:'补录 · 关联订单：CG20260410001', supplement:true, scale:false, supplierQuote:'¥52.00/桶', supplier:'汉中粮食供应有限公司' },
  { date:'2026-04-11', name:'排骨', cat:'肉类', type:'入库', qty:'+40斤', source:'采购入库', orderId:'CG20260410003', operator:'王师傅', time:'09:00', note:'补录 · 关联订单：CG20260410003', supplement:true, scale:false, supplierQuote:'¥32.00/斤', supplier:'汉中顺康肉食品公司' },
  { date:'2026-04-11', name:'青椒', cat:'蔬菜', type:'出库', qty:'-25斤', source:'午餐用料', mealUsage:'午餐 · 青椒肉丝', orderId:null, operator:'李厨师', time:'10:15', note:'补录', supplement:true, scale:false },
  { date:'2026-04-11', name:'鸭蛋', cat:'蛋类', type:'入库', qty:'+30斤', source:'采购入库', orderId:'CG20260410002', operator:'王师傅', time:'10:40', note:'', supplement:false, scale:false, supplierQuote:'¥6.50/斤', supplier:'南郑区禽蛋供应商' },
  { date:'2026-04-11', name:'酸奶', cat:'奶类', type:'入库', qty:'+20箱', source:'采购入库', orderId:'CG20260410001', operator:'李厨师', time:'11:00', note:'', supplement:false, scale:false, supplierQuote:'¥52.00/箱', supplier:'蒙牛汉中区域经销商' },
];

let currentInvFilter = 'all';

function renderInvRows(data) {
  const list = data || invData;
  return list.map(r => `
    <tr>
      <td style="font-weight:600">${r.date}</td>
      <td>${r.name}</td>
      <td><span class="badge badge-gray">${r.cat}</span></td>
      <td><span class="badge ${r.type==='入库'?'badge-success':'badge-warning'} badge-dot">${r.type}</span></td>
      <td style="font-weight:700;color:${r.type==='入库'?'#00B42A':'#FF7D00'}">${r.qty}</td>
      <td>
        ${r.orderId ? `<span style="font-family:monospace;font-size:12px;color:#165DFF;cursor:pointer" onclick="showTraceByOrderId('${r.orderId}')" title="点击查看溯源">${r.orderId}</span>` : `<span style="color:#4E5969">${r.mealUsage || r.source || ''}</span>`}
      </td>
      <td>${r.operator}</td>
      <td style="color:#86909C">${r.time}</td>
      <td>${r.supplement ? '<span class="badge badge-warning" style="font-size:11px">手动补录</span>' : r.scale ? '<span class="badge badge-success" style="font-size:11px;background:#E8F8ED">⚖️ 过秤</span>' : r.orderId ? '<span class="badge badge-primary" style="font-size:11px;background:#E8F3FF">📦 采购入库</span>' : '<span class="badge badge-gray" style="font-size:11px">手动</span>'}</td>
    </tr>
  `).join('');
}

function switchInvTab(el) {
  currentInvFilter = el.getAttribute('data-filter');
  document.querySelectorAll('#invTabs .tab-item').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  filterInvRows();
}

function filterInvRows() {
  let filtered = [...invData];
  if (currentInvFilter === 'in') filtered = filtered.filter(r => r.type === '入库' && !r.supplement);
  else if (currentInvFilter === 'out') filtered = filtered.filter(r => r.type === '出库' && !r.supplement);
  else if (currentInvFilter === 'scale') filtered = filtered.filter(r => r.scale);
  else if (currentInvFilter === 'supplement') filtered = filtered.filter(r => r.supplement);
  const dateEl = document.getElementById('invDateFilter');
  if (dateEl && dateEl.value) filtered = filtered.filter(r => r.date === dateEl.value);
  const catEl = document.getElementById('invCatFilter');
  if (catEl && catEl.value) filtered = filtered.filter(r => r.cat === catEl.value);
  const tbody = document.getElementById('invTbody');
  if (tbody) tbody.innerHTML = renderInvRows(filtered);
}

// ===== 手动入库/出库 =====
function showStockIn() {
  showModal('✏️ 手动入库', `
    <div style="background:#F0F5FF;border-radius:8px;padding:10px 14px;margin-bottom:14px;font-size:13px;color:#165DFF">
      💡 手动录入适用于电子秤故障或无法过秤的特殊场景，记录将标注"手动"标识
    </div>
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">业务日期 <span class="required">*</span></label>
        <input class="form-control" type="date" value="2026-04-13">
      </div>
      <div class="form-group">
        <label class="form-label">品类 <span class="required">*</span></label>
        <select class="form-control"><option>米面油</option><option>蔬菜</option><option>肉类</option><option>蛋类</option><option>奶类</option></select>
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">食材名称 <span class="required">*</span></label>
        <input class="form-control" placeholder="如：大白菜">
      </div>
      <div class="form-group">
        <label class="form-label">入库数量 <span class="required">*</span></label>
        <div style="display:flex;gap:8px">
          <input class="form-control" type="number" placeholder="100" style="flex:1">
          <select class="form-control" style="width:80px"><option>斤</option><option>kg</option><option>箱</option><option>袋</option></select>
        </div>
      </div>
    </div>
    <div class="form-group">
      <label class="form-label">供应商</label>
      <select class="form-control"><option>南郑绿源蔬菜配送中心</option><option>汉中顺康肉食品公司</option><option>汉中粮食供应有限公司</option></select>
    </div>
    <div class="form-group">
      <label class="form-label">备注</label>
      <input class="form-control" placeholder="如：电子秤故障，手动补录（选填）">
    </div>
  `, '确认入库', () => showToast('手动入库成功，已标注"手动"标识', 'success'));
}

function showStockOut() {
  showModal('✏️ 手动出库', `
    <div style="background:#F0F5FF;border-radius:8px;padding:10px 14px;margin-bottom:14px;font-size:13px;color:#165DFF">
      💡 手动录入适用于电子秤故障或无法过秤的特殊场景，记录将标注"手动"标识
    </div>
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">业务日期 <span class="required">*</span></label>
        <input class="form-control" type="date" value="2026-04-13">
      </div>
      <div class="form-group">
        <label class="form-label">餐次</label>
        <select class="form-control"><option>早餐</option><option>午餐</option><option>晚餐</option></select>
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">食材名称 <span class="required">*</span></label>
        <input class="form-control" placeholder="如：猪五花">
      </div>
      <div class="form-group">
        <label class="form-label">出库数量 <span class="required">*</span></label>
        <div style="display:flex;gap:8px">
          <input class="form-control" type="number" placeholder="50" style="flex:1">
          <select class="form-control" style="width:80px"><option>斤</option><option>kg</option><option>箱</option></select>
        </div>
      </div>
    </div>
    <div class="form-group">
      <label class="form-label">用途说明</label>
      <input class="form-control" placeholder="如：午餐红烧肉用料">
    </div>
    <div class="form-group">
      <label class="form-label">备注</label>
      <input class="form-control" placeholder="如：电子秤故障，手动补录（选填）">
    </div>
  `, '确认出库', () => showToast('手动出库成功，已标注"手动"标识', 'success'));
}
