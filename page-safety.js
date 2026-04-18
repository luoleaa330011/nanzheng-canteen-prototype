// ===== 食品安全合规 =====
function renderSafety() {
  const el = document.getElementById('page-safety');
  el.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <div class="page-title">食品安全合规</div>
        <div class="page-subtitle">留样记录 · 食材溯源（采购→入库→出库全链路） · 从业人员健康证管理</div>
      </div>
      <div class="page-actions" id="safetyPageActions">
        <button class="btn btn-primary" id="safetyActionBtn" onclick="showAddSample()">+ 添加留样记录</button>
      </div>
    </div>

    <!-- 合规状态概览 -->
    <div class="stats-grid" style="grid-template-columns:repeat(4,1fr);margin-bottom:16px">
      <div class="stat-card" style="border-top:3px solid #00B42A">
        <div style="font-size:26px;margin-bottom:4px">🛡️</div>
        <div class="stat-card-value" style="color:#00B42A">98.1%</div>
        <div class="stat-card-label">留样完整率（本月）</div>
      </div>
      <div class="stat-card" style="border-top:3px solid #165DFF">
        <div style="font-size:26px;margin-bottom:4px">🔍</div>
        <div class="stat-card-value" style="color:#165DFF">156</div>
        <div class="stat-card-label">本月留样记录数</div>
      </div>
      <div class="stat-card" style="border-top:3px solid #FF7D00">
        <div style="font-size:26px;margin-bottom:4px">⚕️</div>
        <div class="stat-card-value" style="color:#FF7D00">3</div>
        <div class="stat-card-label">健康证7天内到期</div>
      </div>
      <div class="stat-card" style="border-top:3px solid #00B42A">
        <div style="font-size:26px;margin-bottom:4px">✅</div>
        <div class="stat-card-value" style="color:#00B42A">30</div>
        <div class="stat-card-label">连续安全无事故天数</div>
      </div>
    </div>

    <div class="tabs">
      <div class="tab-item active" onclick="switchSafetyTab('sample',this)">留样记录</div>
      <div class="tab-item" onclick="switchSafetyTab('trace',this)">食材溯源</div>
      <div class="tab-item" onclick="switchSafetyTab('health',this)">健康证管理 <span class="badge badge-warning" style="margin-left:4px">3</span></div>
    </div>

    <div id="safetyTabContent">${renderSampleTab()}</div>
  `;
}

function renderSampleTab() {
  const rows = [
    { date:'2026-04-13', meal:'午餐', dishes:'红烧肉/炒白菜/西红柿蛋花汤/米饭', weight:'各≥125g', photo:true, expire:'2026-04-15 12:00', status:'保存中' },
    { date:'2026-04-13', meal:'早餐', dishes:'豆浆/包子', weight:'各≥125g', photo:true, expire:'2026-04-15 07:00', status:'保存中' },
    { date:'2026-04-12', meal:'午餐', dishes:'鱼香肉丝/清炒豆角/玉米汤/米饭', weight:'各≥125g', photo:true, expire:'2026-04-14 12:00', status:'已处置' },
    { date:'2026-04-12', meal:'早餐', dishes:'稀饭/馒头', weight:'各≥125g', photo:false, expire:'—', status:'⚠️ 缺失' },
  ];
  return `
    <div class="card">
      <div class="search-bar">
        <input class="filter-select" type="date" style="padding:8px 12px;border:1.5px solid #E5E6EB;border-radius:10px;font-size:13px">
        <select class="filter-select"><option>全部状态</option><option>保存中</option><option>已处置</option><option>缺失</option></select>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>日期</th><th>餐次</th><th>留样菜品</th><th>留样重量</th><th>拍照留档</th><th>48h到期</th><th>状态</th><th>操作</th></tr></thead>
          <tbody>
            ${rows.map(r => `
              <tr>
                <td style="font-weight:600">${r.date}</td>
                <td>${r.meal}</td>
                <td style="max-width:200px;color:#4E5969">${r.dishes}</td>
                <td>${r.weight}</td>
                <td>${r.photo ? '<span style="color:#00B42A;font-weight:700">✓ 已拍照</span>' : '<span style="color:#F53F3F;font-weight:700">✗ 未拍照</span>'}</td>
                <td style="font-size:12px;color:${r.status==='保存中'?'#FF7D00':'#86909C'}">${r.expire}</td>
                <td><span class="badge ${r.status==='保存中'?'badge-warning':r.status==='已处置'?'badge-gray':'badge-danger'} badge-dot">${r.status}</span></td>
                <td>
                  <button class="btn btn-sm btn-ghost" onclick="showSampleDetail()">详情</button>
                  ${r.status==='保存中'?`<button class="btn btn-sm btn-secondary" style="margin-left:4px" onclick="showToast('已标记处置','success')">标记处置</button>`:''}
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// ===== 食材溯源 Tab（数据驱动版） =====
function renderTraceTab() {
  // 从 invData 和 ordersData 动态生成溯源批次列表
  const allOrders = (typeof ordersData !== 'undefined') ? ordersData : [];
  const allInv = (typeof invData !== 'undefined') ? invData : [];

  // 汇总入库记录（去重，按 orderId 分组）
  const inboundByOrder = {};
  allInv.forEach(inv => {
    if (inv.type === '入库' && inv.orderId) {
      if (!inboundByOrder[inv.orderId]) {
        inboundByOrder[inv.orderId] = { orderId: inv.orderId, items: [], date: inv.date, supplier: inv.supplier || '', cat: inv.cat, operator: inv.operator, time: inv.time };
      }
      inboundByOrder[inv.orderId].items.push(inv);
    }
  });

  // 生成溯源列表行
  const traceRows = Object.values(inboundByOrder).map(batch => {
    const order = allOrders.find(o => o.id === batch.orderId);
    const foodNames = batch.items.map(it => it.name).join('、');
    const totalQty = batch.items.reduce((s, it) => {
      const num = parseInt(it.qty) || 0;
      return s + num;
    }, 0);
    const unit = batch.items[0] ? batch.items[0].qty.replace(/[^斤箱袋个份kg]/g, '') || '斤' : '斤';
    const hasOverLimit = order && order.items && order.items.some(it => it.isOverLimit);
    const isDelivered = order && (order.status === '已配送' || order.status === '配送中');

    return `
      <tr>
        <td><span style="font-family:monospace;color:#165DFF;cursor:pointer" onclick="showTraceByOrderId('${batch.orderId}')" title="点击查看溯源">${batch.orderId}</span></td>
        <td style="max-width:180px">${foodNames}</td>
        <td>${order ? order.school : '—'}</td>
        <td>${batch.supplier || (order ? '待确认' : '—')}</td>
        <td style="font-weight:600">${batch.date}</td>
        <td><span class="badge ${isDelivered ? 'badge-success' : hasOverLimit ? 'badge-danger' : 'badge-primary'} badge-dot">${isDelivered ? '✓ 已入库' : hasOverLimit ? '限价预警' : '采购中'}</span></td>
        <td><button class="btn btn-sm btn-ghost" onclick="showTraceByOrderId('${batch.orderId}')">溯源链</button></td>
      </tr>
    `;
  });

  // 如果没有数据，显示空提示
  const emptyTip = traceRows.length === 0 ? `<tr><td colspan="7" style="text-align:center;padding:40px;color:#86909C">暂无溯源数据，采购订单收货后将自动生成溯源记录</td></tr>` : '';

  return `
    <div class="card">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;flex-wrap:wrap;gap:10px">
        <div style="font-size:13px;color:#4E5969">通过采购订单号追溯食材来源、配送信息、入库验收、出库使用的完整链路</div>
        <div style="display:flex;gap:8px">
          <select id="traceSchoolFilter" class="filter-select" onchange="filterTraceTable()" style="padding:6px 12px;font-size:12px">
            <option value="">全部学校</option>
            <option>城关小学</option><option>城关初中</option><option>红寺坝镇中学</option><option>大河坎小学</option><option>协税镇中心小学</option>
          </select>
          <select id="traceDateFilter" class="filter-select" onchange="filterTraceTable()" style="padding:6px 12px;font-size:12px">
            <option value="">全部日期</option>
            <option>2026-04-13</option><option>2026-04-12</option><option>2026-04-11</option>
          </select>
        </div>
      </div>
      <div class="search-bar">
        <div class="search-input-wrap" style="max-width:320px">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
          <input class="search-input" id="traceSearchInput" placeholder="输入订单号或食材名称查询..." oninput="filterTraceTable()">
        </div>
      </div>
      <div id="traceResult" style="margin-top:12px">
        <div class="table-wrap"><table>
          <thead><tr><th>采购订单号</th><th>入库食材</th><th>采购学校</th><th>供应商</th><th>入库日期</th><th>溯源状态</th><th>操作</th></tr></thead>
          <tbody id="traceTbody">
            ${traceRows.join('')}
            ${emptyTip}
          </tbody>
        </table></div>
      </div>
    </div>
  `;
}

// 溯源搜索/筛选（真正可用）
function traceQuery(val) {
  if (!val) { filterTraceTable(); return; }
  // 复用 filterTraceTable
  const input = document.getElementById('traceSearchInput');
  if (input) input.value = val;
  filterTraceTable();
}

function filterTraceTable() {
  const searchVal = (document.getElementById('traceSearchInput') || {}).value || '';
  const schoolVal = (document.getElementById('traceSchoolFilter') || {}).value || '';
  const dateVal = (document.getElementById('traceDateFilter') || {}).value || '';

  const allOrders = (typeof ordersData !== 'undefined') ? ordersData : [];
  const allInv = (typeof invData !== 'undefined') ? invData : [];

  // 按订单分组入库记录
  const inboundByOrder = {};
  allInv.forEach(inv => {
    if (inv.type === '入库' && inv.orderId) {
      if (!inboundByOrder[inv.orderId]) {
        inboundByOrder[inv.orderId] = { orderId: inv.orderId, items: [], date: inv.date, supplier: inv.supplier || '', cat: inv.cat, operator: inv.operator, time: inv.time };
      }
      inboundByOrder[inv.orderId].items.push(inv);
    }
  });

  let batches = Object.values(inboundByOrder);

  // 搜索过滤：订单号或食材名称
  if (searchVal.trim()) {
    const kw = searchVal.trim().toLowerCase();
    batches = batches.filter(b => {
      const orderMatch = b.orderId.toLowerCase().includes(kw);
      const foodMatch = b.items.some(it => it.name.toLowerCase().includes(kw));
      const order = allOrders.find(o => o.id === b.orderId);
      const schoolMatch = order && order.school.toLowerCase().includes(kw);
      const supplierMatch = b.supplier.toLowerCase().includes(kw);
      return orderMatch || foodMatch || schoolMatch || supplierMatch;
    });
  }

  // 学校筛选
  if (schoolVal) {
    batches = batches.filter(b => {
      const order = allOrders.find(o => o.id === b.orderId);
      return order && order.school === schoolVal;
    });
  }

  // 日期筛选
  if (dateVal) {
    batches = batches.filter(b => b.date === dateVal);
  }

  // 重新渲染表格
  const tbody = document.getElementById('traceTbody');
  if (!tbody) return;

  if (batches.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;padding:40px;color:#86909C">未找到匹配的溯源记录</td></tr>';
    return;
  }

  tbody.innerHTML = batches.map(batch => {
    const order = allOrders.find(o => o.id === batch.orderId);
    const foodNames = batch.items.map(it => it.name).join('、');
    const hasOverLimit = order && order.items && order.items.some(it => it.isOverLimit);
    const isDelivered = order && (order.status === '已配送' || order.status === '配送中');

    return `
      <tr>
        <td><span style="font-family:monospace;color:#165DFF;cursor:pointer" onclick="showTraceByOrderId('${batch.orderId}')">${batch.orderId}</span></td>
        <td style="max-width:180px">${foodNames}</td>
        <td>${order ? order.school : '—'}</td>
        <td>${batch.supplier || '—'}</td>
        <td style="font-weight:600">${batch.date}</td>
        <td><span class="badge ${isDelivered ? 'badge-success' : hasOverLimit ? 'badge-danger' : 'badge-primary'} badge-dot">${isDelivered ? '✓ 已入库' : hasOverLimit ? '限价预警' : '采购中'}</span></td>
        <td><button class="btn btn-sm btn-ghost" onclick="showTraceByOrderId('${batch.orderId}')">溯源链</button></td>
      </tr>
    `;
  }).join('');
}

// 通过订单号展示完整溯源链（核心函数）
function showTraceByOrderId(orderId) {
  const allOrders = (typeof ordersData !== 'undefined') ? ordersData : [];
  const allInv = (typeof invData !== 'undefined') ? invData : [];

  const order = allOrders.find(o => o.id === orderId);
  if (!order) { showToast('未找到该采购订单', 'error'); return; }

  // 找到关联的入库记录
  const inboundRecords = allInv.filter(inv => inv.orderId === orderId && inv.type === '入库');

  // 找到关联的出库记录（按食材名称匹配）
  const outboundRecords = allInv.filter(inv => {
    if (inv.type !== '出库') return false;
    return inboundRecords.some(inb => inb.name === inv.name);
  });

  // 构建溯源链节点
  const traceNodes = [];

  // 节点1：学校下单
  traceNodes.push({
    icon: '📝', title: '学校下单',
    desc: `${order.school} 发起采购订单`,
    detail: `订单号：${order.id}　|　食材品类：${order.cat}`,
    time: order.createdAt || '—',
    done: true
  });

  // 节点2：推送供应商
  traceNodes.push({
    icon: '📨', title: '推送供应商',
    desc: '系统自动推送至对应供应商',
    detail: order.pushedAt ? `推送时间：${order.pushedAt}` : '',
    time: order.pushedAt || '—',
    done: !!order.pushedAt
  });

  // 节点3：供应商报价
  const hasQuote = order.items && order.items.some(it => it.unitPrice);
  const overLimitCount = hasQuote ? order.items.filter(it => it.isOverLimit).length : 0;
  const totalPrice = hasQuote ? order.items.reduce((s, it) => s + (it.unitPrice || 0) * (parseInt(it.amount) || 0), 0) : 0;
  traceNodes.push({
    icon: '💬', title: '供应商报价',
    desc: hasQuote ? `总报价 ¥${totalPrice.toFixed(2)}${overLimitCount > 0 ? ` · ${overLimitCount}项超限` : ''}` : '等待供应商报价',
    detail: hasQuote ? order.items.map(it => `${it.name} ¥${(it.unitPrice||0).toFixed(2)}/${it.unit||'斤'}`).join('　') : '',
    time: order.quotedAt || '—',
    done: hasQuote
  });

  // 节点4：限价校验
  traceNodes.push({
    icon: '🔍', title: '限价校验',
    desc: order.status === '限价预警' ? '⚠️ 部分食材超出合同限价' : hasQuote ? '✓ 全部食材报价符合限价要求' : '等待报价后校验',
    detail: hasQuote && overLimitCount > 0 ? order.items.filter(it => it.isOverLimit).map(it => `${it.name}：报价¥${it.unitPrice} > 限价¥${it.limitPrice}`).join('　') : '',
    time: order.checkedAt || '—',
    done: !!order.checkedAt
  });

  // 节点5：学校确认
  traceNodes.push({
    icon: '✅', title: '学校确认',
    desc: order.confirmedAt ? '采购方确认报价，通知供应商配送' : '等待学校确认报价',
    detail: order.confirmedAt ? `确认时间：${order.confirmedAt}` : '',
    time: order.confirmedAt || '—',
    done: !!order.confirmedAt
  });

  // 节点6：供应商配送
  traceNodes.push({
    icon: '🚚', title: '供应商配送',
    desc: order.deliveryInfo ? `${order.deliveryInfo.method} · 车牌 ${order.deliveryInfo.plate} · ${order.deliveryInfo.driver}` : '等待供应商安排配送',
    detail: order.deliveryInfo ? `联系电话：${order.deliveryInfo.phone}${order.deliveryInfo.remark ? '　' + order.deliveryInfo.remark : ''}` : '',
    time: order.deliveringAt || (order.deliveryInfo ? order.deliveryInfo.deliveryTime : '—'),
    done: !!order.deliveryInfo
  });

  // 节点7：食堂收货 + 入库验收
  const isReceived = order.status === '已配送';
  const inbSummary = inboundRecords.length > 0
    ? inboundRecords.map(it => `${it.name} ${it.qty}${it.supplierQuote ? '（' + it.supplierQuote + '）' : ''}`).join('　')
    : '暂无入库记录';
  traceNodes.push({
    icon: '📋', title: '收货入库验收',
    desc: isReceived ? `已收货入库 ${inboundRecords.length} 项食材 · ${inboundRecords[0] ? inboundRecords[0].operator : '—'} 验收` : '等待收货并入库验收',
    detail: inbSummary,
    time: order.receivedAt || '—',
    done: isReceived
  });

  // 节点8：质量检测（模拟）
  traceNodes.push({
    icon: '🔬', title: '质量检测',
    desc: isReceived ? '✓ 农药残留/兽药残留检测合格' : '等待入库后检测',
    detail: isReceived ? '检测项目：农药残留、重金属、微生物　|　检测结果：全部合格' : '',
    time: isReceived && order.receivedAt ? getNextTime(order.receivedAt, 30) : '—',
    done: isReceived
  });

  // 节点9：食材出库使用
  const hasOutbound = outboundRecords.length > 0;
  traceNodes.push({
    icon: '🍽️', title: '食材出库使用',
    desc: hasOutbound ? `已出库 ${outboundRecords.length} 次 · 用于：${outboundRecords.map(o => o.mealUsage || o.source).join('、')}` : '库存待使用',
    detail: hasOutbound ? outboundRecords.map(o => `${o.date} ${o.mealUsage || o.source}　${o.qty}`).join('　') : '',
    time: hasOutbound ? outboundRecords.map(o => o.date + ' ' + o.time).join('、') : '—',
    done: hasOutbound
  });

  // 渲染溯源链
  const traceChain = traceNodes.map((node, i) => {
    const isLast = i === traceNodes.length - 1;
    const bgColor = node.done ? '#E8F8ED' : '#F7F8FA';
    const borderColor = node.done ? '#00B42A' : '#E5E6EB';
    const textColor = node.done ? '#1D2129' : '#C9CDD4';

    return `
      <div style="display:flex;gap:14px;margin-bottom:${isLast ? '0' : '0'}">
        <div style="display:flex;flex-direction:column;align-items:center;flex-shrink:0">
          <div style="width:40px;height:40px;border-radius:50%;background:${bgColor};border:2px solid ${borderColor};display:flex;align-items:center;justify-content:center;font-size:18px">${node.icon}</div>
          ${!isLast ? `<div style="width:2px;flex:1;min-height:16px;background:${node.done ? '#B7EB8F' : '#E5E6EB'};margin:4px 0"></div>` : ''}
        </div>
        <div style="padding-bottom:${isLast ? '0' : '18px'};flex:1;min-width:0">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
            <span style="font-weight:700;font-size:14px;color:${textColor}">${node.title}</span>
            ${node.done ? '<span style="color:#00B42A;font-size:12px;font-weight:600">✓ 已完成</span>' : '<span style="color:#C9CDD4;font-size:12px">待处理</span>'}
          </div>
          <div style="font-size:13px;color:${node.done ? '#4E5969' : '#C9CDD4'}">${node.desc}</div>
          ${node.detail ? `<div style="font-size:12px;color:#86909C;margin-top:4px;background:${node.done ? '#F0F5FF' : '#F7F8FA'};padding:6px 10px;border-radius:6px;word-break:break-all">${node.detail}</div>` : ''}
          <div style="font-size:11px;color:${node.done ? '#00B42A' : '#C9CDD4'};margin-top:3px;font-family:monospace">${node.time}</div>
        </div>
      </div>
    `;
  }).join('');

  // 头部信息卡片
  const headerInfo = `
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;margin-bottom:18px">
      <div style="background:#F0F5FF;border-radius:10px;padding:12px">
        <div style="font-size:11px;color:#86909C;margin-bottom:2px">采购订单</div>
        <div style="font-family:monospace;font-weight:700;color:#165DFF;font-size:14px">${order.id}</div>
      </div>
      <div style="background:#F0FFF4;border-radius:10px;padding:12px">
        <div style="font-size:11px;color:#86909C;margin-bottom:2px">采购学校</div>
        <div style="font-weight:700;font-size:14px">${order.school}</div>
      </div>
      <div style="background:#FFF7E8;border-radius:10px;padding:12px">
        <div style="font-size:11px;color:#86909C;margin-bottom:2px">当前状态</div>
        <span class="badge ${order.status==='限价预警'?'badge-danger':order.status==='报价中'?'badge-primary':order.status==='已确认'?'badge-success':order.status==='配送中'?'badge-warning':order.status==='已配送'?'badge-success':'badge-gray'} badge-dot">${order.status}</span>
      </div>
    </div>
  `;

  // 底部食材明细表
  let itemsTable = '';
  if (order.items && order.items.length > 0) {
    const hasPrice = order.items.some(it => it.unitPrice);
    itemsTable = `
      <div style="margin-top:18px">
        <div style="font-size:13px;font-weight:700;color:#1D2129;margin-bottom:8px">📦 采购食材明细</div>
        <div class="table-wrap">
          <table style="width:100%;font-size:12px;border-collapse:collapse">
            <thead><tr style="background:#F7F8FA">
              <th style="padding:8px 6px;text-align:left">食材</th>
              <th style="padding:8px 6px;text-align:center">数量</th>
              <th style="padding:8px 6px;text-align:center">入库</th>
              <th style="padding:8px 6px;text-align:center">出库</th>
              ${hasPrice ? '<th style="padding:8px 6px;text-align:right">报价单价</th><th style="padding:8px 6px;text-align:right">限价</th>' : ''}
              <th style="padding:8px 6px;text-align:center">状态</th>
            </tr></thead>
            <tbody>${order.items.map(item => {
              const inb = inboundRecords.find(r => r.name === item.name);
              const outb = outboundRecords.filter(r => r.name === item.name);
              return `<tr>
                <td style="padding:6px;font-weight:600">${item.name}</td>
                <td style="padding:6px;text-align:center">${item.amount}${item.unit||'斤'}</td>
                <td style="padding:6px;text-align:center">${inb ? '<span style="color:#00B42A">✓ 已入库</span>' : '<span style="color:#C9CDD4">—</span>'}</td>
                <td style="padding:6px;text-align:center">${outb.length > 0 ? `<span style="color:#FF7D00">${outb.length}次出库</span>` : '<span style="color:#C9CDD4">未使用</span>'}</td>
                ${hasPrice ? `
                  <td style="padding:6px;text-align:right;color:${item.isOverLimit?'#F53F3F':'#00B42A'};font-weight:600">¥${(item.unitPrice||0).toFixed(2)}</td>
                  <td style="padding:6px;text-align:right;color:#165DFF">¥${(item.limitPrice||0).toFixed(2)}</td>
                ` : ''}
                <td style="padding:6px;text-align:center">${item.isOverLimit ? '<span style="color:#F53F3F;font-size:11px">🚫 超限</span>' : hasPrice ? '<span style="color:#00B42A;font-size:11px">✅ 合规</span>' : '—'}</td>
              </tr>`;
            }).join('')}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  // 配送信息卡片
  let deliveryCard = '';
  if (order.deliveryInfo) {
    const di = order.deliveryInfo;
    deliveryCard = `
      <div style="margin-top:18px">
        <div style="font-size:13px;font-weight:700;color:#1D2129;margin-bottom:8px">🚚 配送信息</div>
        <div style="background:#F0FFF4;border:1px solid #B7EB8F;border-radius:10px;padding:14px">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
            <div><div style="font-size:11px;color:#86909C;margin-bottom:2px">配送方式</div><div style="font-size:13px;font-weight:600">${di.method}</div></div>
            <div><div style="font-size:11px;color:#86909C;margin-bottom:2px">车牌号</div><div style="font-size:13px;font-weight:600;font-family:monospace">${di.plate}</div></div>
            <div><div style="font-size:11px;color:#86909C;margin-bottom:2px">驾驶员</div><div style="font-size:13px;font-weight:600">${di.driver}</div></div>
            <div><div style="font-size:11px;color:#86909C;margin-bottom:2px">联系电话</div><div style="font-size:13px;font-weight:600">${di.phone}</div></div>
          </div>
        </div>
      </div>
    `;
  }

  showModal('🔍 食材溯源链 · ' + orderId, `
    ${headerInfo}
    <div style="font-size:13px;font-weight:700;color:#1D2129;margin-bottom:14px">📎 全流程溯源链路</div>
    <div style="padding:4px 0">
      ${traceChain}
    </div>
    ${itemsTable}
    ${deliveryCard}
  `, '关闭', null);
}

// 辅助函数：在某个时间之后推算N分钟
function getNextTime(baseTime, addMinutes) {
  if (!baseTime) return '—';
  try {
    const d = new Date(baseTime.replace(/-/g, '/'));
    if (isNaN(d.getTime())) return baseTime;
    d.setMinutes(d.getMinutes() + addMinutes);
    return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0') + ' ' + String(d.getHours()).padStart(2,'0') + ':' + String(d.getMinutes()).padStart(2,'0');
  } catch(e) { return baseTime; }
}

// ===== 健康证数据（全局） =====
const healthStaffData = [
  { id:1, name:'张师傅', role:'厨师', school:'城关小学', idCard:'6101**********1234', phone:'138****5678', issueDate:'2025-03-15', expire:'2027-03-15', certNo:'HC-2025-001', photo:true },
  { id:2, name:'李厨师', role:'厨师长', school:'城关初中', idCard:'6101**********5678', phone:'139****9012', issueDate:'2025-04-20', expire:'2026-04-20', certNo:'HC-2025-002', photo:true },
  { id:3, name:'王阿姨', role:'配菜员', school:'红寺坝镇中学', idCard:'6101**********9012', phone:'137****3456', issueDate:'2025-04-19', expire:'2026-04-19', certNo:'HC-2025-003', photo:false },
  { id:4, name:'赵师傅', role:'厨师', school:'红寺坝镇中学', idCard:'6101**********3456', phone:'136****7890', issueDate:'2025-04-18', expire:'2026-04-18', certNo:'HC-2025-004', photo:true },
  { id:5, name:'刘师傅', role:'采购员', school:'大河坎小学', idCard:'6101**********7890', phone:'135****1234', issueDate:'2025-11-30', expire:'2026-11-30', certNo:'HC-2025-005', photo:true },
];
let healthIdCounter = 6;

// 计算健康证状态
function getHealthStatus(expireStr) {
  const now = new Date();
  const expire = new Date(expireStr.replace(/-/g, '/'));
  const diff = (expire - now) / (1000 * 60 * 60 * 24);
  if (diff < 0) return { text: '已过期', cls: 'badge-danger' };
  if (diff <= 30) return { text: '即将到期', cls: 'badge-danger' };
  if (diff <= 90) return { text: '即将到期', cls: 'badge-warning' };
  return { text: '有效', cls: 'badge-success' };
}

function renderHealthTab() {
  // 更新统计卡片中的健康证到期数
  const expireSoon = healthStaffData.filter(s => { const st = getHealthStatus(s.expire); return st.text === '即将到期' || st.text === '已过期'; }).length;
  const badgeEl = document.querySelector('.tabs .tab-item:nth-child(3) .badge');
  if (badgeEl) {
    badgeEl.textContent = expireSoon;
    badgeEl.className = 'badge ' + (expireSoon > 0 ? 'badge-danger' : 'badge-success');
  }
  // 更新概览卡片
  const statCards = document.querySelectorAll('#page-safety .stats-grid .stat-card');
  if (statCards[2]) {
    statCards[2].querySelector('.stat-card-value').textContent = expireSoon;
  }

  const searchVal = (document.getElementById('healthSearchInput') || {}).value || '';
  const schoolVal = (document.getElementById('healthSchoolFilter') || {}).value || '';
  const statusVal = (document.getElementById('healthStatusFilter') || {}).value || '';

  let filtered = healthStaffData;
  if (searchVal.trim()) {
    const kw = searchVal.trim().toLowerCase();
    filtered = filtered.filter(s => s.name.toLowerCase().includes(kw) || s.role.toLowerCase().includes(kw) || s.phone.includes(kw));
  }
  if (schoolVal) filtered = filtered.filter(s => s.school === schoolVal);
  if (statusVal) {
    filtered = filtered.filter(s => {
      const st = getHealthStatus(s.expire);
      return st.text === statusVal;
    });
  }

  const emptyTip = filtered.length === 0 ? `<tr><td colspan="7" style="text-align:center;padding:40px;color:#86909C">暂无健康证记录，点击上方按钮添加</td></tr>` : '';

  return `
    <div class="card">
      <div class="card-header">
        <div class="card-title">从业人员健康证管理</div>
        <div style="display:flex;gap:8px">
          <button class="btn btn-sm btn-secondary" onclick="batchRemindExpiry()">批量提醒到期人员</button>
        </div>
      </div>
      <div class="search-bar">
        <div class="search-input-wrap" style="max-width:260px">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
          <input class="search-input" id="healthSearchInput" placeholder="搜索姓名、岗位、电话..." oninput="renderHealthTab()">
        </div>
        <select id="healthSchoolFilter" class="filter-select" onchange="renderHealthTab()">
          <option value="">全部学校</option>
          <option>城关小学</option><option>城关初中</option><option>红寺坝镇中学</option><option>大河坎小学</option><option>协税镇中心小学</option>
        </select>
        <select id="healthStatusFilter" class="filter-select" onchange="renderHealthTab()">
          <option value="">全部状态</option>
          <option>有效</option><option>即将到期</option><option>已过期</option>
        </select>
      </div>
      <div class="table-wrap"><table>
        <thead><tr><th>姓名</th><th>岗位</th><th>所在学校</th><th>健康证编号</th><th>有效期至</th><th>状态</th><th>操作</th></tr></thead>
        <tbody id="healthTbody">
          ${filtered.map(s => {
            const st = getHealthStatus(s.expire);
            return `
            <tr>
              <td style="font-weight:600">${s.name}</td>
              <td>${s.role}</td>
              <td>${s.school}</td>
              <td style="font-family:monospace;font-size:12px;color:#165DFF">${s.certNo}</td>
              <td style="font-weight:600;color:${st.cls==='badge-success'?'#1D2129':'#F53F3F'}">${s.expire}</td>
              <td><span class="badge ${st.cls} badge-dot">${st.text}</span></td>
              <td>
                <button class="btn btn-sm btn-ghost" onclick="showHealthDetail(${s.id})">详情</button>
                <button class="btn btn-sm btn-secondary" style="margin-left:4px" onclick="showEditHealthStaff(${s.id})">编辑</button>
                <button class="btn btn-sm btn-ghost" style="margin-left:4px;color:#F53F3F" onclick="deleteHealthStaff(${s.id})">删除</button>
              </td>
            </tr>`;
          }).join('')}
          ${emptyTip}
        </tbody>
      </table></div>
    </div>
  `;
}

// 新增健康证
function showAddHealthStaff() {
  const today = '2026-04-13';
  const defaultExpire = '2028-04-13';
  showModal('+ 新增健康证', `
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">姓名 <span class="required">*</span></label>
        <input class="form-control" id="hf_name" placeholder="请输入姓名">
      </div>
      <div class="form-group">
        <label class="form-label">岗位 <span class="required">*</span></label>
        <select class="form-control" id="hf_role">
          <option value="">请选择</option>
          <option>厨师长</option><option>厨师</option><option>配菜员</option><option>采购员</option><option>保洁员</option><option>分餐员</option><option>管理员</option>
        </select>
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">所在学校 <span class="required">*</span></label>
        <select class="form-control" id="hf_school">
          <option value="">请选择</option>
          <option>城关小学</option><option>城关初中</option><option>红寺坝镇中学</option><option>大河坎小学</option><option>协税镇中心小学</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">身份证号</label>
        <input class="form-control" id="hf_idCard" placeholder="请输入身份证号">
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">联系电话</label>
        <input class="form-control" id="hf_phone" placeholder="请输入联系电话">
      </div>
      <div class="form-group">
        <label class="form-label">健康证编号 <span class="required">*</span></label>
        <input class="form-control" id="hf_certNo" placeholder="如：HC-2026-006">
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">发证日期 <span class="required">*</span></label>
        <input class="form-control" type="date" id="hf_issueDate" value="${today}">
      </div>
      <div class="form-group">
        <label class="form-label">到期日期 <span class="required">*</span></label>
        <input class="form-control" type="date" id="hf_expire" value="${defaultExpire}">
      </div>
    </div>
    <div class="form-group">
      <label class="form-label">健康证照片</label>
      <div style="border:2px dashed #C9CDD4;border-radius:10px;padding:20px;text-align:center;cursor:pointer" onclick="showToast('请选择健康证照片文件','info')">
        <div style="font-size:24px">📎</div>
        <div style="font-size:12px;color:#86909C;margin-top:4px">点击上传健康证扫描件/照片</div>
      </div>
    </div>
  `, '保存', () => {
    const name = document.getElementById('hf_name').value.trim();
    const role = document.getElementById('hf_role').value;
    const school = document.getElementById('hf_school').value;
    const certNo = document.getElementById('hf_certNo').value.trim();
    const issueDate = document.getElementById('hf_issueDate').value;
    const expire = document.getElementById('hf_expire').value;
    if (!name || !role || !school || !certNo || !issueDate || !expire) {
      showToast('请填写所有必填项', 'error');
      return false;
    }
    healthStaffData.push({
      id: healthIdCounter++,
      name, role, school,
      idCard: document.getElementById('hf_idCard').value.trim(),
      phone: document.getElementById('hf_phone').value.trim(),
      issueDate, expire, certNo,
      photo: false
    });
    showToast('健康证信息已添加', 'success');
    if (typeof pushNotification === 'function') {
      pushNotification({ type:'safety', icon:'🛡️', iconBg:'notif-type-safety', title:'健康证已添加', desc:'新增 ' + name + '（' + school + '）健康证信息', page:'safety', action:'查看记录' });
    }
    closeModal();
    document.getElementById('safetyTabContent').innerHTML = renderHealthTab();
    return false;
  });
}

// 编辑健康证
function showEditHealthStaff(id) {
  const s = healthStaffData.find(x => x.id === id);
  if (!s) return;
  showModal('编辑健康证 · ' + s.name, `
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">姓名 <span class="required">*</span></label>
        <input class="form-control" id="he_name" value="${s.name}">
      </div>
      <div class="form-group">
        <label class="form-label">岗位 <span class="required">*</span></label>
        <select class="form-control" id="he_role">
          ${['厨师长','厨师','配菜员','采购员','保洁员','分餐员','管理员'].map(r => `<option ${r===s.role?'selected':''}>${r}</option>`).join('')}
        </select>
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">所在学校 <span class="required">*</span></label>
        <select class="form-control" id="he_school">
          ${['城关小学','城关初中','红寺坝镇中学','大河坎小学','协税镇中心小学'].map(sc => `<option ${sc===s.school?'selected':''}>${sc}</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">身份证号</label>
        <input class="form-control" id="he_idCard" value="${s.idCard||''}">
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">联系电话</label>
        <input class="form-control" id="he_phone" value="${s.phone||''}">
      </div>
      <div class="form-group">
        <label class="form-label">健康证编号 <span class="required">*</span></label>
        <input class="form-control" id="he_certNo" value="${s.certNo}">
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">发证日期 <span class="required">*</span></label>
        <input class="form-control" type="date" id="he_issueDate" value="${s.issueDate}">
      </div>
      <div class="form-group">
        <label class="form-label">到期日期 <span class="required">*</span></label>
        <input class="form-control" type="date" id="he_expire" value="${s.expire}">
      </div>
    </div>
    <div style="margin-top:4px">
      <label style="display:flex;align-items:center;gap:6px;cursor:pointer;font-size:13px;color:#4E5969">
        <input type="checkbox" id="he_photo" ${s.photo?'checked':''}> 已上传健康证照片
      </label>
    </div>
  `, '保存修改', () => {
    const name = document.getElementById('he_name').value.trim();
    const role = document.getElementById('he_role').value;
    const school = document.getElementById('he_school').value;
    const certNo = document.getElementById('he_certNo').value.trim();
    const issueDate = document.getElementById('he_issueDate').value;
    const expire = document.getElementById('he_expire').value;
    if (!name || !role || !school || !certNo || !issueDate || !expire) {
      showToast('请填写所有必填项', 'error');
      return false;
    }
    s.name = name;
    s.role = role;
    s.school = school;
    s.idCard = document.getElementById('he_idCard').value.trim();
    s.phone = document.getElementById('he_phone').value.trim();
    s.certNo = certNo;
    s.issueDate = issueDate;
    s.expire = expire;
    s.photo = document.getElementById('he_photo').checked;
    showToast('健康证信息已更新', 'success');
    closeModal();
    document.getElementById('safetyTabContent').innerHTML = renderHealthTab();
    return false;
  });
}

// 删除健康证
function deleteHealthStaff(id) {
  const s = healthStaffData.find(x => x.id === id);
  if (!s) return;
  showModal('确认删除', `
    <div style="text-align:center;padding:10px 0">
      <div style="font-size:40px;margin-bottom:12px">⚠️</div>
      <div style="font-size:15px;font-weight:600;color:#1D2129;margin-bottom:6px">确定要删除 ${s.name} 的健康证信息吗？</div>
      <div style="font-size:13px;color:#86909C">${s.school} · ${s.role} · 健康证编号 ${s.certNo}</div>
      <div style="font-size:12px;color:#F53F3F;margin-top:10px">⚠️ 删除后不可恢复，请确认操作</div>
    </div>
  `, '确认删除', () => {
    const idx = healthStaffData.findIndex(x => x.id === id);
    if (idx > -1) healthStaffData.splice(idx, 1);
    showToast('已删除 ' + s.name + ' 的健康证信息', 'success');
    closeModal();
    document.getElementById('safetyTabContent').innerHTML = renderHealthTab();
    return false;
  });
}

// 健康证详情
function showHealthDetail(id) {
  const s = healthStaffData.find(x => x.id === id);
  if (!s) return;
  const st = getHealthStatus(s.expire);
  const remainDays = Math.ceil((new Date(s.expire.replace(/-/g, '/')) - new Date()) / (1000*60*60*24));

  showModal('健康证详情 · ' + s.name, `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px">
      <div style="background:#F0F5FF;border-radius:10px;padding:14px">
        <div style="font-size:11px;color:#86909C;margin-bottom:2px">姓名</div>
        <div style="font-weight:700;font-size:16px">${s.name}</div>
      </div>
      <div style="background:#F7F8FA;border-radius:10px;padding:14px">
        <div style="font-size:11px;color:#86909C;margin-bottom:2px">当前状态</div>
        <span class="badge ${st.cls} badge-dot" style="font-size:14px">${st.text}</span>
      </div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px 16px;margin-bottom:16px">
      <div><div style="font-size:12px;color:#86909C;margin-bottom:2px">岗位</div><div style="font-weight:600">${s.role}</div></div>
      <div><div style="font-size:12px;color:#86909C;margin-bottom:2px">所在学校</div><div style="font-weight:600">${s.school}</div></div>
      <div><div style="font-size:12px;color:#86909C;margin-bottom:2px">身份证号</div><div style="font-family:monospace;font-weight:600">${s.idCard||'—'}</div></div>
      <div><div style="font-size:12px;color:#86909C;margin-bottom:2px">联系电话</div><div style="font-family:monospace;font-weight:600">${s.phone||'—'}</div></div>
      <div><div style="font-size:12px;color:#86909C;margin-bottom:2px">健康证编号</div><div style="font-family:monospace;font-weight:600;color:#165DFF">${s.certNo}</div></div>
      <div><div style="font-size:12px;color:#86909C;margin-bottom:2px">剩余有效期</div><div style="font-weight:700;font-size:18px;color:${st.cls==='badge-success'?'#00B42A':st.cls==='badge-warning'?'#FF7D00':'#F53F3F'}">${remainDays > 0 ? remainDays + ' 天' : '已过期 ' + Math.abs(remainDays) + ' 天'}</div></div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px 16px;margin-bottom:16px">
      <div><div style="font-size:12px;color:#86909C;margin-bottom:2px">发证日期</div><div style="font-weight:600">${s.issueDate}</div></div>
      <div><div style="font-size:12px;color:#86909C;margin-bottom:2px">到期日期</div><div style="font-weight:600;color:${st.cls==='badge-success'?'#1D2129':'#F53F3F'}">${s.expire}</div></div>
    </div>
    ${st.text === '即将到期' || st.text === '已过期' ? `
    <div style="background:#FFF7E8;border:1px solid #FFD666;border-radius:10px;padding:12px;display:flex;align-items:center;gap:10px;margin-bottom:12px">
      <div style="font-size:20px">⚠️</div>
      <div>
        <div style="font-size:13px;font-weight:600;color:#FF7D00">${st.text === '已过期' ? '健康证已过期' : '健康证即将到期'}</div>
        <div style="font-size:12px;color:#86909C;margin-top:2px">请及时安排重新办理，确保从业人员持证上岗</div>
      </div>
    </div>
    ` : ''}
    <div style="background:#E8F8ED;border-radius:10px;padding:14px;text-align:center">
      <div style="font-size:13px;color:#00B42A;font-weight:700;margin-bottom:6px">📎 健康证照片</div>
      <div class="img-placeholder" style="height:120px;border-radius:8px">${s.photo ? '照片已上传' : '暂未上传'}</div>
    </div>
    <div style="margin-top:12px;font-size:11px;color:#C9CDD4;text-align:center">操作人：管理员 · 最后更新：2026-04-13</div>
  `, '关闭', null);
}

// 批量提醒到期
function batchRemindExpiry() {
  const expireList = healthStaffData.filter(s => { const st = getHealthStatus(s.expire); return st.text === '即将到期' || st.text === '已过期'; });
  if (expireList.length === 0) {
    showToast('当前无即将到期或已过期的健康证', 'success');
    return;
  }
  showModal('批量提醒确认', `
    <div style="padding:8px 0">
      <div style="font-size:14px;font-weight:600;margin-bottom:12px">将向以下 ${expireList.length} 位人员发送健康证到期提醒：</div>
      ${expireList.map(s => {
        const st = getHealthStatus(s.expire);
        return `<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;background:${st.text==='已过期'?'#FFF2F0':'#FFF7E8'};border-radius:8px;margin-bottom:6px">
          <div><span style="font-weight:600">${s.name}</span> <span style="color:#86909C;font-size:12px">· ${s.school} · ${s.role}</span></div>
          <span class="badge ${st.cls} badge-dot" style="font-size:11px">${s.expire}</span>
        </div>`;
      }).join('')}
    </div>
  `, '确认发送提醒', () => {
    showToast(`已向 ${expireList.length} 位人员发送到期提醒`, 'success');
    if (typeof pushNotification === 'function') {
      pushNotification({ type:'safety', icon:'🛡️', iconBg:'notif-type-safety', title:'健康证到期提醒已发送', desc:'已向 ' + expireList.length + ' 位从业人员发送健康证到期提醒通知', page:'safety', action:'查看详情' });
    }
    closeModal();
    return false;
  });
}

function switchSafetyTab(tab, el) {
  document.querySelectorAll('.tabs .tab-item').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  const content = document.getElementById('safetyTabContent');
  const btn = document.getElementById('safetyActionBtn');
  if (tab === 'sample') {
    content.innerHTML = renderSampleTab();
    btn.style.display = '';
    btn.textContent = '+ 添加留样记录';
    btn.setAttribute('onclick', 'showAddSample()');
  } else if (tab === 'trace') {
    content.innerHTML = renderTraceTab();
    btn.style.display = 'none';
  } else {
    content.innerHTML = renderHealthTab();
    renderHealthTab();
    btn.style.display = '';
    btn.textContent = '+ 新增健康证';
    btn.setAttribute('onclick', 'showAddHealthStaff()');
  }
}

function showSampleDetail() {
  showModal('留样详情', `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:14px">
      <div><div style="font-size:12px;color:#86909C;margin-bottom:3px">留样日期</div><div style="font-weight:600">2026-04-13</div></div>
      <div><div style="font-size:12px;color:#86909C;margin-bottom:3px">餐次</div><div style="font-weight:600">午餐</div></div>
      <div><div style="font-size:12px;color:#86909C;margin-bottom:3px">留样菜品</div><div style="font-weight:600">红烧肉/炒白菜/蛋汤/米饭</div></div>
      <div><div style="font-size:12px;color:#86909C;margin-bottom:3px">各份重量</div><div style="font-weight:600;color:#00B42A">≥125g ✓</div></div>
    </div>
    <div style="background:#E8F8ED;border-radius:10px;padding:14px;text-align:center">
      <div style="font-size:13px;color:#00B42A;font-weight:700;margin-bottom:6px">📷 留样照片</div>
      <div class="img-placeholder" style="height:120px;border-radius:8px">照片已拍摄留档</div>
    </div>
    <div style="margin-top:12px;font-size:12px;color:#86909C">
      留样时间：12:10 · 操作人：张师傅 · 48h到期：2026-04-15 12:10
    </div>
  `, '关闭', null);
}

// 旧版 showTraceDetail 保留兼容，跳转到新版
function showTraceDetail() {
  // 如果是从旧批次号点击进来的，尝试匹配最近订单
  const allInv = (typeof invData !== 'undefined') ? invData : [];
  const firstInbound = allInv.find(inv => inv.type === '入库' && inv.orderId);
  if (firstInbound) {
    showTraceByOrderId(firstInbound.orderId);
  } else {
    showToast('暂无可追溯的采购订单数据', 'warning');
  }
}

function showAddSample() {
  showModal('+ 添加留样记录', `
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">留样日期 <span class="required">*</span></label>
        <input class="form-control" type="date" value="2026-04-13">
      </div>
      <div class="form-group">
        <label class="form-label">餐次 <span class="required">*</span></label>
        <select class="form-control"><option>早餐</option><option>午餐</option><option>晚餐</option></select>
      </div>
    </div>
    <div class="form-group">
      <label class="form-label">留样菜品 <span class="required">*</span></label>
      <input class="form-control" placeholder="如：红烧肉、炒白菜、蛋汤、米饭">
    </div>
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">各份重量(g) <span class="required">*</span></label>
        <input class="form-control" type="number" placeholder="≥125">
      </div>
      <div class="form-group">
        <label class="form-label">操作人</label>
        <input class="form-control" placeholder="姓名">
      </div>
    </div>
    <div class="form-group">
      <label class="form-label">留样照片</label>
      <div style="border:2px dashed #C9CDD4;border-radius:10px;padding:20px;text-align:center;cursor:pointer" onclick="showToast('请选择照片文件')">
        <div style="font-size:24px">📷</div>
        <div style="font-size:12px;color:#86909C;margin-top:4px">点击上传照片</div>
      </div>
    </div>
  `, '保存留样记录', () => {
    showToast('留样记录已保存', 'success');
    if (typeof pushNotification === 'function') {
      pushNotification({ type:'safety', icon:'🥘', iconBg:'notif-type-safety', title:'新留样记录已登记', desc: document.getElementById('sample_meal')?.value + '留样已记录', page:'safety', action:'查看记录' });
    }
  });
}
