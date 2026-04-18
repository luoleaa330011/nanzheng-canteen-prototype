// ===== 供应商报价管理 =====
// 供应商端视角：查看学校采购订单 → 逐项报价 → 提交后自动限价校验

// 合同限价表（与 page-purchase.js 中的合同数据保持一致）
const contractPriceDB = {
  '大米': { basePrice: 2.80, limitPrice: 2.80, unit: '斤', discount: 1.0 },
  '大米（东北粳米）': { basePrice: 2.80, limitPrice: 2.80, unit: '斤', discount: 1.0 },
  '食用油（5L桶）': { basePrice: 48.00, limitPrice: 48.00, unit: '桶', discount: 1.0 },
  '面粉（25kg袋）': { basePrice: 56.00, limitPrice: 56.00, unit: '袋', discount: 1.0 },
  '白菜': { basePrice: 0.80, limitPrice: 0.72, unit: '斤', discount: 0.9 },
  '土豆': { basePrice: 1.20, limitPrice: 1.08, unit: '斤', discount: 0.9 },
  '西红柿': { basePrice: 1.80, limitPrice: 1.62, unit: '斤', discount: 0.9 },
  '青椒': { basePrice: 2.20, limitPrice: 1.98, unit: '斤', discount: 0.9 },
  '猪肉（前腿肉）': { basePrice: 14.00, limitPrice: 12.60, unit: '斤', discount: 0.9 },
  '鸡肉（整鸡）': { basePrice: 8.50, limitPrice: 7.65, unit: '斤', discount: 0.9 },
  '排骨': { basePrice: 18.00, limitPrice: 16.20, unit: '斤', discount: 0.9 },
  '猪肉': { basePrice: 14.00, limitPrice: 12.60, unit: '斤', discount: 0.9 },
  '鸡肉': { basePrice: 8.50, limitPrice: 7.65, unit: '斤', discount: 0.9 },
  '鸡蛋（散装）': { basePrice: 5.60, limitPrice: 5.60, unit: '斤', discount: 1.0 },
  '鸭蛋': { basePrice: 6.20, limitPrice: 6.20, unit: '斤', discount: 1.0 },
  '鸡蛋': { basePrice: 5.60, limitPrice: 5.60, unit: '斤', discount: 1.0 },
  '纯牛奶（250ml）': { basePrice: 2.80, limitPrice: 2.80, unit: '盒', discount: 1.0 },
  '酸奶（100g）': { basePrice: 3.50, limitPrice: 3.50, unit: '盒', discount: 1.0 },
  '纯牛奶': { basePrice: 2.80, limitPrice: 2.80, unit: '盒', discount: 1.0 },
  '酸奶': { basePrice: 3.50, limitPrice: 3.50, unit: '盒', discount: 1.0 },
  // 菜谱食材（补充限价）
  '胡萝卜': { basePrice: 1.50, limitPrice: 1.35, unit: '斤', discount: 0.9 },
  '青椒': { basePrice: 2.20, limitPrice: 1.98, unit: '斤', discount: 0.9 },
  '茄子': { basePrice: 1.80, limitPrice: 1.62, unit: '斤', discount: 0.9 },
  '蒜薹': { basePrice: 3.50, limitPrice: 3.15, unit: '斤', discount: 0.9 },
  '豆角': { basePrice: 2.50, limitPrice: 2.25, unit: '斤', discount: 0.9 },
  '芹菜': { basePrice: 1.60, limitPrice: 1.44, unit: '斤', discount: 0.9 },
  '大葱': { basePrice: 2.00, limitPrice: 1.80, unit: '斤', discount: 0.9 },
  '生姜': { basePrice: 4.00, limitPrice: 3.60, unit: '斤', discount: 0.9 },
  '大蒜': { basePrice: 3.00, limitPrice: 2.70, unit: '斤', discount: 0.9 },
  '黄瓜': { basePrice: 1.80, limitPrice: 1.62, unit: '斤', discount: 0.9 },
  '洋葱': { basePrice: 1.20, limitPrice: 1.08, unit: '斤', discount: 0.9 },
  '白萝卜': { basePrice: 0.80, limitPrice: 0.72, unit: '斤', discount: 0.9 },
  '豆腐': { basePrice: 2.50, limitPrice: 2.25, unit: '块', discount: 0.9 },
  '木耳': { basePrice: 18.00, limitPrice: 16.20, unit: '斤', discount: 0.9 },
  '香菇': { basePrice: 8.00, limitPrice: 7.20, unit: '斤', discount: 0.9 },
  '火腿肠': { basePrice: 1.50, limitPrice: 1.35, unit: '根', discount: 0.9 },
  '花生米': { basePrice: 6.00, limitPrice: 5.40, unit: '斤', discount: 0.9 },
  '淀粉': { basePrice: 3.00, limitPrice: 2.70, unit: '斤', discount: 0.9 },
  '食用油': { basePrice: 48.00, limitPrice: 48.00, unit: '桶', discount: 1.0 },
  '食盐': { basePrice: 2.50, limitPrice: 2.50, unit: '袋', discount: 1.0 },
  '酱油': { basePrice: 6.00, limitPrice: 6.00, unit: '瓶', discount: 1.0 },
  '醋': { basePrice: 4.00, limitPrice: 4.00, unit: '瓶', discount: 1.0 },
  '白糖': { basePrice: 3.50, limitPrice: 3.50, unit: '斤', discount: 1.0 },
  '味精': { basePrice: 8.00, limitPrice: 8.00, unit: '袋', discount: 1.0 },
  '面粉': { basePrice: 56.00, limitPrice: 56.00, unit: '袋', discount: 1.0 },
  '面条': { basePrice: 2.50, limitPrice: 2.25, unit: '斤', discount: 0.9 },
  '大米': { basePrice: 2.80, limitPrice: 2.80, unit: '斤', discount: 1.0 },
  '紫菜': { basePrice: 15.00, limitPrice: 13.50, unit: '包', discount: 0.9 },
  '虾皮': { basePrice: 25.00, limitPrice: 22.50, unit: '斤', discount: 0.9 },
  '猪肉馅': { basePrice: 15.00, limitPrice: 13.50, unit: '斤', discount: 0.9 },
  '虾仁': { basePrice: 35.00, limitPrice: 31.50, unit: '斤', discount: 0.9 },
  '牛奶': { basePrice: 2.80, limitPrice: 2.80, unit: '盒', discount: 1.0 },
};

function renderSupplier() {
  const el = document.getElementById('page-supplier');
  // 统计各状态订单数
  const allOrders = (typeof ordersData !== 'undefined') ? ordersData : [];
  const pendingCount = allOrders.filter(o => o.status === '待报价').length;
  const rejectedCount = allOrders.filter(o => o.status === '已驳回').length;
  const quotedCount = allOrders.filter(o => o.status === '报价中' || o.status === '限价预警').length;
  const confirmedCount = allOrders.filter(o => o.status === '已确认').length;
  const deliveringCount = allOrders.filter(o => o.status === '配送中').length;
  const deliveredCount = allOrders.filter(o => o.status === '已配送').length;

  // 判断当前角色
  const isSupplierView = (typeof currentRole !== 'undefined') && currentRole === 'supplier';
  const supplierCompany = (typeof currentUser !== 'undefined' && currentUser) ? (currentUser.company || '') : '';
  const bannerHTML = isSupplierView ? `
    <div style="padding:12px 16px;background:#E8F5E9;border-radius:8px;margin-bottom:16px;display:flex;align-items:center;gap:10px">
      <div style="width:36px;height:36px;border-radius:50%;background:#165DFF;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px">${currentUser.avatar || '供'}</div>
      <div>
        <div style="font-size:14px;font-weight:700;color:#1D2129">${currentUser.name || ''} · ${supplierCompany}</div>
        <div style="font-size:12px;color:#00B42A">✅ 已登录供应商账号，仅可查看和报价相关订单</div>
      </div>
    </div>
  ` : '';

  el.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <div class="page-title">${isSupplierView ? '我的报价' : '供应商报价'}</div>
        <div class="page-subtitle">${isSupplierView ? '查看学校采购订单，填写报价' : '供应商查看学校采购订单，填写报价后系统自动校验限价'}</div>
      </div>
      <div class="page-actions">
        <button class="btn btn-secondary" onclick="renderSupplier()">
          <span style="margin-right:4px">🔄</span>刷新
        </button>
      </div>
    </div>
    ${bannerHTML}

    <!-- 供应商身份标识 -->
    <div style="background:linear-gradient(135deg,#FFF7E8,#FFF3E8);border:1px solid #FFE4BA;border-radius:12px;padding:14px 20px;margin-bottom:16px;display:flex;align-items:center;gap:12px">
      <div style="width:40px;height:40px;border-radius:10px;background:#FF7D00;display:flex;align-items:center;justify-content:center">
        <span style="font-size:20px">🏭</span>
      </div>
      <div style="flex:1">
        <div style="font-size:14px;font-weight:700;color:#1D2129">当前身份：供应商</div>
        <div style="font-size:12px;color:#86909C">此页面模拟供应商视角，查看并回复学校发起的采购订单</div>
      </div>
      <span class="badge badge-warning badge-dot">供应商端</span>
    </div>

    <!-- 统计卡片 -->
    <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:14px;margin-bottom:16px">
      <div class="card" style="padding:14px;cursor:pointer;border-left:3px solid #FF7D00" onclick="switchSupplierTab('pending')">
        <div style="font-size:12px;color:#86909C;margin-bottom:6px">📥 待报价</div>
        <div style="font-size:24px;font-weight:800;color:#FF7D00">${pendingCount}</div>
        <div style="font-size:11px;color:#C9CDD4;margin-top:4px">需尽快回复</div>
      </div>
      <div class="card" style="padding:14px;cursor:pointer;border-left:3px solid #F53F3F" onclick="switchSupplierTab('rejected')">
        <div style="font-size:12px;color:#86909C;margin-bottom:6px">🔄 已驳回</div>
        <div style="font-size:24px;font-weight:800;color:#F53F3F">${rejectedCount}</div>
        <div style="font-size:11px;color:#C9CDD4;margin-top:4px">需重新报价</div>
      </div>
      <div class="card" style="padding:14px;cursor:pointer;border-left:3px solid #165DFF" onclick="switchSupplierTab('quoted')">
        <div style="font-size:12px;color:#86909C;margin-bottom:6px">📤 已报价</div>
        <div style="font-size:24px;font-weight:800;color:#165DFF">${quotedCount}</div>
        <div style="font-size:11px;color:#C9CDD4;margin-top:4px">等待学校确认</div>
      </div>
      <div class="card" style="padding:14px;cursor:pointer;border-left:3px solid #00B42A" onclick="switchSupplierTab('delivering')">
        <div style="font-size:12px;color:#86909C;margin-bottom:6px">🚚 配送中</div>
        <div style="font-size:24px;font-weight:800;color:#00B42A">${deliveringCount}</div>
        <div style="font-size:11px;color:#C9CDD4;margin-top:4px">正在配送</div>
      </div>
      <div class="card" style="padding:14px;cursor:pointer;border-left:3px solid #86909C" onclick="switchSupplierTab('delivered')">
        <div style="font-size:12px;color:#86909C;margin-bottom:6px">✅ 已完成</div>
        <div style="font-size:24px;font-weight:800;color:#86909C">${deliveredCount}</div>
        <div style="font-size:11px;color:#C9CDD4;margin-top:4px">配送完成</div>
      </div>
    </div>

    <div class="tabs">
      <div class="tab-item active" onclick="event.stopPropagation();switchSupplierTab('all',this)">全部订单</div>
      <div class="tab-item" onclick="event.stopPropagation();switchSupplierTab('pending',this)">📥 待报价${pendingCount?' <span class="badge badge-warning" style="margin-left:4px">' + pendingCount + '</span>':''}</div>
      <div class="tab-item" onclick="event.stopPropagation();switchSupplierTab('rejected',this)">🔄 已驳回${rejectedCount?' <span class="badge badge-danger" style="margin-left:4px">' + rejectedCount + '</span>':''}</div>
      <div class="tab-item" onclick="event.stopPropagation();switchSupplierTab('quoted',this)">📤 已报价</div>
      <div class="tab-item" onclick="event.stopPropagation();switchSupplierTab('delivering',this)">🚚 配送中${deliveringCount?' <span class="badge badge-success" style="margin-left:4px">' + deliveringCount + '</span>':''}</div>
      <div class="tab-item" onclick="event.stopPropagation();switchSupplierTab('delivered',this)">✅ 已完成</div>
    </div>

    <div class="card">
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>订单编号</th><th>学校</th><th>食材品类</th><th>采购量</th><th>限价参考</th><th>状态</th><th>下单时间</th><th>操作</th></tr>
          </thead>
          <tbody id="supplierQuoteTbody">${renderSupplierQuoteRows()}</tbody>
        </table>
      </div>
    </div>
  `;
}

function renderSupplierQuoteRows(tab) {
  const allOrders = (typeof ordersData !== 'undefined') ? ordersData : [];
  let list = allOrders;
  if (tab === 'pending') list = allOrders.filter(o => o.status === '待报价');
  else if (tab === 'rejected') list = allOrders.filter(o => o.status === '已驳回');
  else if (tab === 'quoted') list = allOrders.filter(o => o.status === '报价中' || o.status === '限价预警');
  else if (tab === 'delivering') list = allOrders.filter(o => o.status === '配送中');
  else if (tab === 'delivered') list = allOrders.filter(o => o.status === '已配送');

  if (list.length === 0) {
    return '<tr><td colspan="8" style="text-align:center;color:#86909C;padding:40px 0">暂无相关订单</td></tr>';
  }

  const statusStyle = {
    '待报价': 'badge-warning',
    '已驳回': 'badge-danger',
    '报价中': 'badge-primary',
    '限价预警': 'badge-danger',
    '已确认': 'badge-success',
    '配送中': 'badge-warning',
    '已配送': 'badge-gray'
  };

  return list.map(o => `
    <tr>
      <td><span style="font-family:monospace;font-weight:600;color:#165DFF">${o.id}</span></td>
      <td>${o.school}</td>
      <td>${o.cat}</td>
      <td>${o.amount}</td>
      <td style="color:#86909C;font-size:12px">${o.limit && o.limit !== '—' ? o.limit : '系统自动校验'}</td>
      <td><span class="badge ${statusStyle[o.status]||'badge-gray'} badge-dot">${o.status}</span></td>
      <td style="color:#86909C">${o.time}</td>
      <td>
        ${o.status === '待报价' || o.status === '已驳回' ? `
          <button class="btn btn-sm btn-primary" onclick="showSupplierQuoteForm('${o.id}')">填写报价</button>
        ` : ''}
        ${o.status === '报价中' ? `
          <span style="font-size:12px;color:#165DFF">已报价，等待学校确认</span>
        ` : ''}
        ${o.status === '限价预警' ? `
          <button class="btn btn-sm btn-danger" onclick="showSupplierQuoteForm('${o.id}')">重新报价</button>
        ` : ''}
        ${o.status === '已确认' ? `
          <button class="btn btn-sm btn-success" onclick="showStartDeliveryForm('${o.id}')">开始配送</button>
        ` : ''}
        ${o.status === '已配送' ? `
          <span style="font-size:12px;color:#00B42A">✅ 已完成配送</span>
        ` : ''}
        <button class="btn btn-sm btn-ghost" style="margin-left:4px" onclick="showSupplierOrderDetail('${o.id}')">详情</button>
      </td>
    </tr>
  `).join('');
}

function switchSupplierTab(tab, el) {
  const container = document.getElementById('page-supplier');
  const allTabs = container ? container.querySelectorAll('.tab-item') : document.querySelectorAll('.tab-item');
  if (el) {
    allTabs.forEach(t => t.classList.remove('active'));
    el.classList.add('active');
  } else {
    // 从统计卡片点击时，切换tab样式
    const tabMap = { all: 0, pending: 1, rejected: 2, quoted: 3, delivering: 4, delivered: 5 };
    const idx = tabMap[tab] || 0;
    allTabs.forEach((t, i) => {
      t.classList.toggle('active', i === idx);
    });
  }
  document.getElementById('supplierQuoteTbody').innerHTML = renderSupplierQuoteRows(tab);
}

// 供应商填写报价
function showSupplierQuoteForm(orderId) {
  const order = (typeof ordersData !== 'undefined') ? ordersData.find(o => o.id === orderId) : null;
  if (!order) { showToast('订单不存在', 'error'); return; }

  // 构建报价行：如果有明细项就按明细项，否则按品类生成
  let quoteRows = '';
  if (order.items && order.items.length > 0) {
    quoteRows = order.items.map((item, idx) => {
      const priceInfo = contractPriceDB[item.name] || {};
      const limitPrice = priceInfo.limitPrice || '—';
      const defaultUnit = priceInfo.unit || '斤';
      return `
        <tr>
          <td>
            <div style="font-weight:600">${item.name}</div>
            <div style="font-size:11px;color:#86909C">来源：${item.source || '—'}</div>
          </td>
          <td style="text-align:center">${item.amount}</td>
          <td style="text-align:center;color:#86909C">${item.unit || defaultUnit}</td>
          <td style="color:#165DFF;font-weight:600">¥${limitPrice}${typeof limitPrice === 'number' ? '/' + defaultUnit : ''}</td>
          <td>
            <div style="display:flex;align-items:center;gap:6px">
              <input class="form-control supplier-quote-input" type="number" step="0.01" min="0"
                style="width:100px;padding:5px 8px"
                placeholder="单价"
                data-idx="${idx}" data-name="${item.name}" data-limit="${limitPrice}">
              <span style="font-size:13px;color:#86909C">元/${defaultUnit}</span>
            </div>
          </td>
          <td class="quote-result-cell" id="quoteResult${idx}" style="font-size:13px">—</td>
        </tr>
      `;
    }).join('');
  } else {
    // 没有明细，按品类生成常见食材
    const catItems = {
      '蔬菜': [['白菜','100斤'],['土豆','80斤'],['西红柿','60斤'],['青椒','50斤']],
      '肉类': [['猪肉','50斤'],['鸡肉','40斤'],['排骨','30斤']],
      '蛋类': [['鸡蛋','50斤']],
      '奶类': [['纯牛奶','100盒'],['酸奶','100盒']],
      '米面油': [['大米','100斤'],['食用油（5L桶）','5桶'],['面粉（25kg袋）','10袋']],
    };
    const items = catItems[order.cat] || catItems['蔬菜'];
    quoteRows = items.map((item, idx) => {
      const priceInfo = contractPriceDB[item[0]] || {};
      const limitPrice = priceInfo.limitPrice || '—';
      const defaultUnit = priceInfo.unit || '斤';
      return `
        <tr>
          <td style="font-weight:600">${item[0]}</td>
          <td style="text-align:center">${item[1]}</td>
          <td style="text-align:center;color:#86909C">${defaultUnit}</td>
          <td style="color:#165DFF;font-weight:600">¥${limitPrice}${typeof limitPrice === 'number' ? '/' + defaultUnit : ''}</td>
          <td>
            <div style="display:flex;align-items:center;gap:6px">
              <input class="form-control supplier-quote-input" type="number" step="0.01" min="0"
                style="width:100px;padding:5px 8px"
                placeholder="单价"
                data-idx="${idx}" data-name="${item[0]}" data-limit="${limitPrice}">
              <span style="font-size:13px;color:#86909C">元/${defaultUnit}</span>
            </div>
          </td>
          <td class="quote-result-cell" id="quoteResult${idx}" style="font-size:13px">—</td>
        </tr>
      `;
    }).join('');
  }

  // 如果是驳回状态，显示驳回原因
  const rejectedBanner = order.status === '已驳回' || order.status === '限价预警' ? `
    <div style="background:#FFECEC;border-radius:10px;padding:12px 14px;margin-bottom:14px;display:flex;align-items:center;gap:10px">
      <span style="font-size:18px">⚠️</span>
      <div>
        <div style="font-size:13px;font-weight:700;color:#F53F3F">${order.status === '限价预警' ? '报价超出限价' : '报价已被驳回'}</div>
        <div style="font-size:12px;color:#86909C">${order.status === '限价预警' ? '您上次报价超出合同限价，请重新报价。' : '学校驳回了您上次的报价，请重新报价。'}请确保报价不超过合同限价。</div>
      </div>
    </div>
  ` : '';

  showModal(`📝 填写报价 · ${orderId}`, `
    ${rejectedBanner}
    <div style="background:#F0F5FF;border-radius:10px;padding:12px;margin-bottom:14px;display:grid;grid-template-columns:1fr 1fr;gap:8px">
      <div><div style="font-size:11px;color:#86909C">采购学校</div><div style="font-size:13px;font-weight:600">${order.school}</div></div>
      <div><div style="font-size:11px;color:#86909C">食材品类</div><div style="font-size:13px;font-weight:600">${order.cat}</div></div>
      <div><div style="font-size:11px;color:#86909C">采购量</div><div style="font-size:13px;font-weight:600">${order.amount}</div></div>
      <div><div style="font-size:11px;color:#86909C">下单时间</div><div style="font-size:13px;font-weight:600">${order.time}</div></div>
    </div>

    <div style="font-size:13px;font-weight:700;color:#1D2129;margin-bottom:10px">报价明细 <span style="font-weight:400;color:#86909C;font-size:11px">（红色限价为合同上限，请勿超出）</span></div>
    <div class="table-wrap" style="margin-bottom:14px">
      <table>
        <thead>
          <tr><th>食材名称</th><th>采购量</th><th>单位</th><th>限价上限</th><th>我的报价</th><th>校验结果</th></tr>
        </thead>
        <tbody>${quoteRows}</tbody>
      </table>
    </div>

    <div style="padding:10px 14px;background:#FFF7E8;border-radius:8px;font-size:12px;color:#FF7D00;margin-bottom:4px">
      ⚠️ 提交报价后，系统将自动校验每个品项是否超出合同限价。超出限价的报价将被标记为"限价预警"并通知学校。
    </div>
  `, '提交报价', function() {
    submitSupplierQuote(orderId, order);
  });

  // 实时校验：输入报价时自动检查限价
  setTimeout(() => {
    document.querySelectorAll('.supplier-quote-input').forEach(input => {
      input.addEventListener('input', function() {
        const idx = this.dataset.idx;
        const limit = parseFloat(this.dataset.limit);
        const val = parseFloat(this.value);
        const cell = document.getElementById('quoteResult' + idx);
        if (!cell) return;
        if (isNaN(val) || this.value === '') {
          cell.innerHTML = '<span style="color:#86909C">待填写</span>';
        } else if (!isNaN(limit) && val > limit) {
          cell.innerHTML = '<span style="color:#F53F3F;font-weight:600">🚫 超出限价</span>';
          this.style.borderColor = '#F53F3F';
        } else if (!isNaN(limit)) {
          cell.innerHTML = '<span style="color:#00B42A;font-weight:600">✅ 符合</span>';
          this.style.borderColor = '#00B42A';
        } else {
          cell.innerHTML = '<span style="color:#165DFF">—</span>';
          this.style.borderColor = '';
        }
      });
    });
  }, 100);
}

// 提交报价
function submitSupplierQuote(orderId, order) {
  const inputs = document.querySelectorAll('.supplier-quote-input');
  if (inputs.length === 0) { showToast('未找到报价项', 'error'); return; }

  // 收集报价
  const quotes = [];
  let hasEmpty = false;
  let hasOverLimit = false;
  let totalAmount = 0;

  inputs.forEach(input => {
    const name = input.dataset.name;
    const limit = parseFloat(input.dataset.limit);
    const val = parseFloat(input.value);
    const unit = (contractPriceDB[name] || {}).unit || '斤';

    if (!input.value || isNaN(val)) {
      hasEmpty = true;
    } else {
      const isOverLimit = !isNaN(limit) && val > limit;
      if (isOverLimit) hasOverLimit = true;

      // 计算金额
      const amount = order.items ? (order.items.find(it => it.name === name) || {}).amount : '—';
      const qty = amount ? parseFloat(String(amount).replace(/[^\d.]/g, '')) : 0;
      const itemTotal = isNaN(qty) ? 0 : qty * val;
      totalAmount += itemTotal;

      quotes.push({
        name: name,
        price: val,
        unit: unit,
        limitPrice: limit,
        isOverLimit: isOverLimit,
        total: itemTotal
      });
    }
  });

  if (hasEmpty) {
    showToast('请填写所有食材的报价', 'warning');
    return;
  }

  // 更新订单状态
  const newStatus = hasOverLimit ? '限价预警' : '报价中';
  const avgPrice = quotes.reduce((s, q) => s + q.price, 0) / quotes.length;

  // 构建报价摘要
  const quoteSummary = quotes.map(q => `${q.name} ¥${q.price}/${q.unit}`).join('、');

  // 更新 ordersData
  const now = new Date();
  const nowFull = now.getFullYear() + '-' + String(now.getMonth()+1).padStart(2,'0') + '-' + String(now.getDate()).padStart(2,'0') + ' ' + String(now.getHours()).padStart(2,'0') + ':' + String(now.getMinutes()).padStart(2,'0') + ':' + String(now.getSeconds()).padStart(2,'0');
  if (typeof ordersData !== 'undefined') {
    const idx = ordersData.findIndex(o => o.id === orderId);
    if (idx > -1) {
      ordersData[idx].status = newStatus;
      ordersData[idx].quote = '¥' + avgPrice.toFixed(1) + '/均';
      ordersData[idx].supplierQuotes = quotes;
      ordersData[idx].quotedAt = nowFull;
      ordersData[idx].checkedAt = nowFull;
      // 将报价写入 items 数组，供学校端详情查看
      if (Array.isArray(ordersData[idx].items)) {
        ordersData[idx].items.forEach(item => {
          const q = quotes.find(qq => qq.name === item.name);
          if (q) {
            item.unitPrice = q.price;
            item.unit = q.unit;
            item.limitPrice = q.limitPrice;
            item.itemTotal = q.total;
            item.isOverLimit = q.isOverLimit;
          }
        });
      }
    }
  }

  closeModal();

  if (hasOverLimit) {
    // 超限提示
    const overItems = quotes.filter(q => q.isOverLimit);
    const overList = overItems.map(q => `${q.name}：¥${q.price}/${q.unit}（限价 ¥${q.limit}/${q.unit}）`).join('<br>');
    showModal('⚠️ 报价超出限价', `
      <div style="background:#FFECEC;border-radius:10px;padding:14px;margin-bottom:14px">
        <div style="font-weight:700;color:#F53F3F;margin-bottom:8px">以下品项超出合同限价：</div>
        <div style="font-size:13px;color:#4E5969;line-height:1.8">${overList}</div>
      </div>
      <div style="font-size:14px;color:#4E5969">
        报价已提交，但超限品项将被标记为<span style="color:#F53F3F;font-weight:700">"限价预警"</span>。学校端将收到通知并进行审核，可能会驳回报价。
      </div>
      <div style="background:#F7F8FA;border-radius:8px;padding:12px;margin-top:12px">
        <div style="font-size:12px;color:#86909C">报价总金额：<span style="font-weight:700;color:#1D2129;font-size:16px">¥${totalAmount.toFixed(2)}</span></div>
      </div>
    `, '我知道了', null);
  } else {
    showToast('报价已提交，等待学校确认', 'success');
  }

  // 刷新供应商端和学校端
  renderSupplier();
  // 同时刷新学校端采购下单页面
  if (typeof renderOrder === 'function') {
    const orderPage = document.getElementById('page-order');
    if (orderPage && orderPage.innerHTML) renderOrder();
  }
}

// 供应商查看订单详情
function showSupplierOrderDetail(orderId) {
  const order = (typeof ordersData !== 'undefined') ? ordersData.find(o => o.id === orderId) : null;
  if (!order) { showToast('订单不存在', 'error'); return; }

  // 报价历史
  const quotesHtml = order.supplierQuotes && order.supplierQuotes.length > 0 ? `
    <div style="margin-top:14px">
      <div style="font-size:13px;font-weight:700;color:#1D2129;margin-bottom:8px">我的报价明细</div>
      <table style="width:100%;font-size:13px;border-collapse:collapse">
        <thead><tr style="background:#F7F8FA"><th style="padding:8px;text-align:left;border-bottom:1px solid #E5E6EB">食材</th><th style="padding:8px;text-align:left;border-bottom:1px solid #E5E6EB">报价</th><th style="padding:8px;text-align:left;border-bottom:1px solid #E5E6EB">限价</th><th style="padding:8px;text-align:left;border-bottom:1px solid #E5E6EB">金额</th><th style="padding:8px;text-align:left;border-bottom:1px solid #E5E6EB">校验</th></tr></thead>
        <tbody>${order.supplierQuotes.map(q => `
          <tr>
            <td style="padding:6px 8px;border-bottom:1px solid #F2F3F5">${q.name}</td>
            <td style="padding:6px 8px;border-bottom:1px solid #F2F3F5;font-weight:600">¥${q.price}/${q.unit}</td>
            <td style="padding:6px 8px;border-bottom:1px solid #F2F3F5;color:#165DFF">¥${q.limitPrice}/${q.unit}</td>
            <td style="padding:6px 8px;border-bottom:1px solid #F2F3F5">¥${q.total.toFixed(2)}</td>
            <td style="padding:6px 8px;border-bottom:1px solid #F2F3F5">${q.isOverLimit ? '<span style="color:#F53F3F;font-weight:600">🚫 超限</span>' : '<span style="color:#00B42A">✅ 合规</span>'}</td>
          </tr>
        `).join('')}</tbody>
      </table>
    </div>
  ` : '';

  const statusStyle = { '限价预警':'badge-danger', '待报价':'badge-gray', '报价中':'badge-primary', '已驳回':'badge-danger', '已确认':'badge-success', '配送中':'badge-warning', '已配送':'badge-gray' };

  // 配送信息
  let deliveryHtml = '';
  if (order.deliveryInfo) {
    const di = order.deliveryInfo;
    deliveryHtml = `
      <div style="margin-top:14px">
        <div style="font-size:13px;font-weight:700;color:#1D2129;margin-bottom:8px">🚚 我的配送信息</div>
        <div style="background:#F0FFF4;border:1px solid #B7EB8F;border-radius:10px;padding:14px">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
            <div><div style="font-size:11px;color:#86909C;margin-bottom:2px">配送方式</div><div style="font-size:13px;font-weight:600">${di.method}</div></div>
            <div><div style="font-size:11px;color:#86909C;margin-bottom:2px">车牌号</div><div style="font-size:13px;font-weight:600;font-family:monospace">${di.plate}</div></div>
            <div><div style="font-size:11px;color:#86909C;margin-bottom:2px">驾驶员</div><div style="font-size:13px;font-weight:600">${di.driver}</div></div>
            <div><div style="font-size:11px;color:#86909C;margin-bottom:2px">联系电话</div><div style="font-size:13px;font-weight:600">${di.phone}</div></div>
          </div>
          ${di.remark ? `<div style="margin-top:8px;font-size:12px;color:#4E5969;background:#fff;padding:6px 10px;border-radius:6px">💬 ${di.remark}</div>` : ''}
        </div>
      </div>
    `;
  }

  // 全流程时间线
  const timeline = (typeof buildOrderTimeline === 'function') ? buildOrderTimeline(order) : '';

  showModal(`📋 订单详情 · ${orderId}`, `
    <div style="background:linear-gradient(135deg,#FFF7E8,#FFF3E8);border-radius:10px;padding:12px 16px;margin-bottom:14px;display:flex;align-items:center;gap:10px">
      <span style="font-size:18px">🏭</span>
      <div style="font-size:12px;color:#86909C">供应商端视角</div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:14px">
      <div><div style="font-size:12px;color:#86909C;margin-bottom:3px">采购学校</div><div style="font-weight:600">${order.school}</div></div>
      <div><div style="font-size:12px;color:#86909C;margin-bottom:3px">食材品类</div><div style="font-weight:600">${order.cat}</div></div>
      <div><div style="font-size:12px;color:#86909C;margin-bottom:3px">采购量</div><div style="font-weight:600">${order.amount}</div></div>
      <div><div style="font-size:12px;color:#86909C;margin-bottom:3px">当前状态</div><span class="badge ${statusStyle[order.status]||'badge-gray'} badge-dot">${order.status}</span></div>
      <div><div style="font-size:12px;color:#86909C;margin-bottom:3px">下单时间</div><div style="font-weight:600">${order.time}</div></div>
      <div><div style="font-size:12px;color:#86909C;margin-bottom:3px">供应商报价</div><div style="font-weight:700;color:${order.status==='限价预警'||order.status==='已驳回'?'#F53F3F':'#00B42A'}">${order.quote || '—'}</div></div>
    </div>

    <!-- 全流程时间线 -->
    <div style="margin-bottom:4px">
      <div style="font-size:13px;font-weight:700;color:#1D2129;margin-bottom:10px">📎 全流程链路</div>
      ${timeline}
    </div>

    ${order.items && order.items.length > 0 ? `
    <div style="font-size:13px;font-weight:700;color:#1D2129;margin-bottom:8px">采购明细（${order.items.length}项）</div>
    <table style="width:100%;font-size:13px;border-collapse:collapse;margin-bottom:4px">
      <thead><tr style="background:#F7F8FA"><th style="padding:8px;text-align:left;border-bottom:1px solid #E5E6EB">食材名称</th><th style="padding:8px;text-align:center;border-bottom:1px solid #E5E6EB">数量</th><th style="padding:8px;text-align:center;border-bottom:1px solid #E5E6EB">单位</th><th style="padding:8px;text-align:left;border-bottom:1px solid #E5E6EB">来源</th></tr></thead>
      <tbody>${order.items.map(it => `<tr><td style="padding:6px 8px;border-bottom:1px solid #F2F3F5">${it.name}</td><td style="padding:6px 8px;border-bottom:1px solid #F2F3F5;text-align:center">${it.amount}</td><td style="padding:6px 8px;border-bottom:1px solid #F2F3F5;text-align:center;color:#86909C">${it.unit || '斤'}</td><td style="padding:6px 8px;border-bottom:1px solid #F2F3F5;color:#86909C">${it.source || '—'}</td></tr>`).join('')}</tbody>
    </table>` : ''}

    ${quotesHtml}
    ${deliveryHtml}

    <div style="margin-top:12px;padding:10px 14px;background:#F7F8FA;border-radius:8px;font-size:12px;color:#86909C">
      订单流程：学校下单 → 推送供应商 → <span style="color:#FF7D00;font-weight:600">供应商报价</span> → 系统校验限价 → 学校确认/驳回 → 配送入库
    </div>
  `, '关闭', null);
  document.getElementById('modalConfirmBtn').style.display = 'none';
}

// 供应商开始配送 - 填写配送方式与车牌号
function showStartDeliveryForm(orderId) {
  const order = (typeof ordersData !== 'undefined') ? ordersData.find(o => o.id === orderId) : null;
  if (!order) { showToast('订单不存在', 'error'); return; }

  showModal(`🚚 开始配送 · ${orderId}`, `
    <div style="background:#E8F8ED;border-radius:10px;padding:14px;margin-bottom:16px;display:flex;align-items:center;gap:10px">
      <span style="font-size:20px">📦</span>
      <div>
        <div style="font-size:13px;font-weight:700;color:#00B42A">学校已确认您的报价，请安排配送</div>
        <div style="font-size:12px;color:#86909C">填写配送信息后，订单将更新为"配送中"状态</div>
      </div>
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px;background:#F7F8FA;border-radius:10px;padding:14px">
      <div><div style="font-size:11px;color:#86909C;margin-bottom:3px">采购学校</div><div style="font-size:14px;font-weight:600">${order.school}</div></div>
      <div><div style="font-size:11px;color:#86909C;margin-bottom:3px">食材品类</div><div style="font-size:14px;font-weight:600">${order.cat}</div></div>
      <div><div style="font-size:11px;color:#86909C;margin-bottom:3px">采购量</div><div style="font-size:14px;font-weight:600">${order.amount}</div></div>
      <div><div style="font-size:11px;color:#86909C;margin-bottom:3px">报价金额</div><div style="font-size:14px;font-weight:700;color:#00B42A">${order.quote || '—'}</div></div>
    </div>

    <div class="form-group">
      <label class="form-label">配送方式 <span class="required">*</span></label>
      <select class="form-control" id="deliveryMethod" style="margin-bottom:0">
        <option value="">请选择配送方式</option>
        <option value="自有车辆配送">🚛 自有车辆配送</option>
        <option value="冷链运输">❄️ 冷链运输</option>
        <option value="第三方物流">📮 第三方物流</option>
        <option value="供应商自送">🚐 供应商自送</option>
      </select>
    </div>

    <div class="form-group">
      <label class="form-label">配送车辆车牌号 <span class="required">*</span></label>
      <div style="position:relative">
        <input class="form-control" id="deliveryPlate" placeholder="例：陕F·12345" maxlength="10" style="padding-left:36px;margin-bottom:0">
        <span style="position:absolute;left:10px;top:50%;transform:translateY(-50%);font-size:15px">🚗</span>
      </div>
      <div style="font-size:11px;color:#86909C;margin-top:4px">请输入完整的车辆牌照号码</div>
    </div>

    <div class="form-group">
      <label class="form-label">驾驶员姓名 <span class="required">*</span></label>
      <input class="form-control" id="deliveryDriver" placeholder="请输入驾驶员姓名" style="margin-bottom:0">
    </div>

    <div class="form-group">
      <label class="form-label">联系电话 <span class="required">*</span></label>
      <input class="form-control" id="deliveryPhone" type="tel" placeholder="请输入驾驶员联系电话" maxlength="11" style="margin-bottom:0">
    </div>

    <div class="form-group">
      <label class="form-label">备注信息</label>
      <textarea class="form-control" id="deliveryRemark" rows="2" placeholder="预计到达时间、特殊说明等（选填）" style="resize:none;margin-bottom:0"></textarea>
    </div>
  `, '确认开始配送', function() {
    // 校验表单
    const method = document.getElementById('deliveryMethod').value;
    const plate = document.getElementById('deliveryPlate').value.trim();
    const driver = document.getElementById('deliveryDriver').value.trim();
    const phone = document.getElementById('deliveryPhone').value.trim();
    const remark = document.getElementById('deliveryRemark').value.trim();

    if (!method) { showToast('请选择配送方式', 'warning'); return; }
    if (!plate) { showToast('请填写车牌号', 'warning'); return; }
    if (!driver) { showToast('请填写驾驶员姓名', 'warning'); return; }
    if (!phone || phone.length < 8) { showToast('请填写正确的联系电话', 'warning'); return; }

    // 记录当前时间
    const now = new Date();
    const nowFull = now.getFullYear() + '-' +
      String(now.getMonth()+1).padStart(2,'0') + '-' +
      String(now.getDate()).padStart(2,'0') + ' ' +
      String(now.getHours()).padStart(2,'0') + ':' +
      String(now.getMinutes()).padStart(2,'0') + ':' +
      String(now.getSeconds()).padStart(2,'0');
    const deliveryTime = nowFull.substring(0, 16);

    // 更新订单数据
    if (typeof ordersData !== 'undefined') {
      const idx = ordersData.findIndex(o => o.id === orderId);
      if (idx > -1) {
        ordersData[idx].status = '配送中';
        ordersData[idx].deliveringAt = nowFull;
        ordersData[idx].deliveryInfo = {
          method: method,
          plate: plate,
          driver: driver,
          phone: phone,
          remark: remark,
          deliveryTime: deliveryTime
        };
      }
    }

    closeModal();
    showToast('配送信息已提交，订单状态更新为「配送中」', 'success');

    // 刷新供应商端和学校端
    renderSupplier();
    if (typeof renderOrder === 'function') {
      const orderPage = document.getElementById('page-order');
      if (orderPage && orderPage.innerHTML) renderOrder();
    }
  });
}
