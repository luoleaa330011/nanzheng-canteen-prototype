// ===== 采购下单 =====
function renderOrder() {
  const el = document.getElementById('page-order');
  el.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <div class="page-title">采购下单</div>
        <div class="page-subtitle">食堂发起采购订单 → 供应商报价 → 限价校验 → 双方确认 → 供应商配送 → 确认收货</div>
      </div>
      <div class="page-actions">
        <button class="btn btn-primary" onclick="showNewOrder()">+ 发起采购单</button>
      </div>
    </div>

    <div class="tabs">
      <div class="tab-item active" onclick="switchOrderTab('all',this)">全部订单</div>
      <div class="tab-item" onclick="switchOrderTab('pending',this)">待报价 <span class="badge badge-warning" style="margin-left:4px">3</span></div>
      <div class="tab-item" onclick="switchOrderTab('quoting',this)">报价中 <span class="badge badge-primary" style="margin-left:4px">2</span></div>
      <div class="tab-item" onclick="switchOrderTab('warning',this)">限价预警 <span class="badge badge-danger" style="margin-left:4px">2</span></div>
      <div class="tab-item" onclick="switchOrderTab('confirmed',this)">已确认</div>
      <div class="tab-item" onclick="switchOrderTab('delivering',this)">配送中</div>
      <div class="tab-item" onclick="switchOrderTab('delivered',this)">已配送</div>
    </div>

    <div class="card">
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>订单编号</th><th>学校</th><th>食材品类</th><th>采购量</th><th>供应商报价</th><th>限价上限</th><th>状态</th><th>创建时间</th><th>操作</th></tr>
          </thead>
          <tbody id="orderTbody">${renderOrderRows()}</tbody>
        </table>
      </div>
    </div>
  `;
}

const ordersData = [
  { id:'CG20260413006', school:'城关小学', cat:'蔬菜', amount:'5项食材', quote:'部分超限 ⚠️', limit:'—', status:'限价预警', time:'14:50', source:'食谱管理',
    createdAt: '2026-04-13 14:50',
    pushedAt: '2026-04-13 14:50',
    quotedAt: '2026-04-13 15:10',
    checkedAt: '2026-04-13 15:10',
    items: [
      { name:'土豆', amount:'50', unit:'斤', unitPrice:2.8, limitPrice:2.50, itemTotal:140, isOverLimit:true },
      { name:'大白菜', amount:'30', unit:'斤', unitPrice:1.20, limitPrice:1.50, itemTotal:36, isOverLimit:false },
      { name:'西红柿', amount:'20', unit:'斤', unitPrice:4.50, limitPrice:3.80, itemTotal:90, isOverLimit:true },
      { name:'青椒', amount:'15', unit:'斤', unitPrice:3.00, limitPrice:3.20, itemTotal:45, isOverLimit:false },
      { name:'蒜苗', amount:'10', unit:'斤', unitPrice:5.50, limitPrice:4.00, itemTotal:55, isOverLimit:true }
    ]},
  { id:'CG20260413001', school:'城关小学', cat:'蔬菜', amount:'120斤', quote:'¥4.8/斤', limit:'¥4.32/斤', status:'限价预警', time:'10:15',
    createdAt: '2026-04-13 10:15', pushedAt: '2026-04-13 10:15', quotedAt: '2026-04-13 10:42', checkedAt: '2026-04-13 10:42' },
  { id:'CG20260413002', school:'红寺坝镇中学', cat:'肉类', amount:'80斤', quote:'¥28/斤', limit:'¥25.2/斤', status:'限价预警', time:'09:52',
    createdAt: '2026-04-13 09:52', pushedAt: '2026-04-13 09:52', quotedAt: '2026-04-13 10:28', checkedAt: '2026-04-13 10:28' },
  { id:'CG20260413003', school:'城关初中', cat:'米面油', amount:'200斤', quote:'—', limit:'¥2.4/斤', status:'待报价', time:'09:30',
    createdAt: '2026-04-13 09:30', pushedAt: '2026-04-13 09:30' },
  { id:'CG20260413004', school:'大河坎小学', cat:'蔬菜', amount:'90斤', quote:'¥3.8/斤', limit:'¥4.32/斤', status:'报价中', time:'09:10',
    createdAt: '2026-04-13 09:10', pushedAt: '2026-04-13 09:10', quotedAt: '2026-04-13 09:38', checkedAt: '2026-04-13 09:38' },
  { id:'CG20260413005', school:'城关小学', cat:'蛋类', amount:'50斤', quote:'¥5.2/斤', limit:'¥5.5/斤', status:'配送中', time:'昨天',
    createdAt: '2026-04-13 08:20', pushedAt: '2026-04-13 08:20', quotedAt: '2026-04-13 08:55',
    checkedAt: '2026-04-13 08:55', confirmedAt: '2026-04-13 09:12', deliveringAt: '2026-04-13 14:20',
    deliveryInfo: { method:'自有车辆配送', plate:'陕F·12345', driver:'李师傅', phone:'139****1234', remark:'预计30分钟内到达', deliveryTime:'2026-04-13 14:20' } },
  { id:'CG20260412001', school:'协税镇中心小学', cat:'奶类', amount:'60箱', quote:'¥48/箱', limit:'¥52/箱', status:'已配送', time:'昨天',
    createdAt: '2026-04-12 07:30', pushedAt: '2026-04-12 07:30', quotedAt: '2026-04-12 07:58',
    checkedAt: '2026-04-12 07:58', confirmedAt: '2026-04-12 08:10', deliveringAt: '2026-04-12 08:30',
    deliveryInfo: { method:'冷链运输', plate:'陕F·67890', driver:'张师傅', phone:'138****5678', remark:'已送达学校仓库', deliveryTime:'2026-04-12 08:30' },
    receiptTime: '2026-04-12 09:15', receivedAt: '2026-04-12 09:15' },
];

function renderOrderRows(data) {
  const list = data || ordersData;
  const statusStyle = { '限价预警':'badge-danger', '待报价':'badge-gray', '报价中':'badge-primary', '已确认':'badge-success', '配送中':'badge-warning', '已配送':'badge-gray' };
  return list.map(o => `
    <tr>
      <td><span style="font-family:monospace;font-weight:600;color:#165DFF">${o.id}</span></td>
      <td>${o.school}</td>
      <td>${o.cat}</td>
      <td>${o.amount}</td>
      <td><span style="font-weight:600;color:${o.status==='限价预警'?'#F53F3F':o.quote==='—'?'#86909C':'#1D2129'}">${o.quote}</span></td>
      <td style="color:#165DFF;font-weight:600">${o.limit}</td>
      <td><span class="badge ${statusStyle[o.status]||'badge-gray'} badge-dot">${o.status}</span></td>
      <td style="color:#86909C">${o.time}</td>
      <td>
        ${o.status==='限价预警' ? `<button class="btn btn-sm btn-danger" onclick="handleWarningOrder('${o.id}')">驳回报价</button>` : ''}
        ${o.status==='报价中' ? `<button class="btn btn-sm btn-success" onclick="confirmOrder('${o.id}')">确认报价</button>` : ''}
        ${o.status==='待报价' ? `<button class="btn btn-sm btn-secondary" onclick="showToast('已催单','warning')">催单</button>` : ''}
        ${o.status==='已确认' ? `<span style="font-size:12px;color:#00B42A">⏳ 等待供应商配送</span>` : ''}
        ${o.status==='配送中' ? `<button class="btn btn-sm btn-success" onclick="confirmReceipt('${o.id}')">确认收货</button>` : ''}
        ${o.status==='已配送' ? `<span style="font-size:12px;color:#86909C">✅ 已完成</span>` : ''}
        <button class="btn btn-sm btn-ghost" style="margin-left:4px" onclick="showOrderDetail('${o.id}')">详情</button>
      </td>
    </tr>
  `).join('');
}

function switchOrderTab(tab, el) {
  document.querySelectorAll('.tab-item').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  const map = { pending:'待报价', quoting:'报价中', warning:'限价预警', confirmed:'已确认', delivering:'配送中', delivered:'已配送' };
  const filtered = tab === 'all' ? ordersData : ordersData.filter(o => o.status === map[tab]);
  document.getElementById('orderTbody').innerHTML = renderOrderRows(filtered);
}

function handleWarningOrder(id) {
  showModal('⚠️ 驳回超限价报价', `
    <div style="background:#FFECEC;border-radius:10px;padding:14px;margin-bottom:14px">
      <div style="font-weight:700;color:#F53F3F;margin-bottom:6px">订单号：${id}</div>
      <div style="font-size:13px;color:#4E5969">
        供应商报价已超出招标文件限价，将向供应商发送驳回通知，要求重新报价。
      </div>
    </div>
    <div class="form-group">
      <label class="form-label">驳回原因</label>
      <textarea class="form-control" rows="3" style="resize:none">报价超出限价，请重新报价</textarea>
    </div>
  `, '确认驳回', () => {
    // 更新订单状态
    if (typeof ordersData !== 'undefined') {
      const idx = ordersData.findIndex(x => x.id === id);
      if (idx > -1) {
        ordersData[idx].status = '已驳回';
      }
    }
    showToast('已驳回，供应商将收到通知', 'warning');
    // 推送消息
    const order = ordersData.find(x => x.id === id);
    if (typeof pushNotification === 'function' && order) {
      pushNotification({
        type: 'risk',
        icon: '🚫',
        iconBg: 'notif-type-risk',
        title: '订单已驳回，需重新报价',
        desc: '订单 ' + id + '（' + (order.school || '') + '）报价超出限价，已驳回，请重新报价',
        page: 'order',
        action: '查看详情',
      });
    }
    closeModal();
    setTimeout(() => renderOrder(), 100);
  });
}

function confirmReceipt(id) {
  const order = ordersData.find(x => x.id === id);
  // 预览入库食材明细
  const previewItems = (order && order.items) ? order.items : [];
  const previewHtml = previewItems.length > 0 ? `
    <div style="background:#F0F5FF;border-radius:10px;padding:12px;margin-bottom:14px">
      <div style="font-size:13px;font-weight:700;color:#165DFF;margin-bottom:8px">📦 即将入库的食材明细</div>
      <table style="width:100%;font-size:12px;border-collapse:collapse">
        <thead><tr style="background:#E8F3FF"><th style="padding:6px;text-align:left">食材</th><th style="padding:6px;text-align:center">数量</th><th style="padding:6px;text-align:center">单位</th></tr></thead>
        <tbody>${previewItems.map(it => `<tr><td style="padding:5px">${it.name}</td><td style="padding:5px;text-align:center">${it.amount}</td><td style="padding:5px;text-align:center;color:#86909C">${it.unit||'斤'}</td></tr>`).join('')}</tbody>
      </table>
    </div>
  ` : '';

  showModal('📦 确认收货', `
    <div style="font-size:14px;color:#4E5969;margin-bottom:14px">确认已收到此订单的全部食材，订单将标记为完成。</div>
    ${previewHtml}
    <div style="background:#E8F8ED;border-radius:10px;padding:14px">
      <div style="font-size:13px;color:#00B42A;font-weight:700">✓ 收货确认后订单将完成，食材将自动入库</div>
    </div>
  `, '确认收货', () => {
    if (typeof ordersData !== 'undefined') {
      const idx = ordersData.findIndex(x => x.id === id);
      if (idx > -1) {
        const now = new Date();
        const nowFull = now.getFullYear() + '-' + String(now.getMonth()+1).padStart(2,'0') + '-' + String(now.getDate()).padStart(2,'0') + ' ' + String(now.getHours()).padStart(2,'0') + ':' + String(now.getMinutes()).padStart(2,'0') + ':' + String(now.getSeconds()).padStart(2,'0');
        const dateStr = now.getFullYear() + '-' + String(now.getMonth()+1).padStart(2,'0') + '-' + String(now.getDate()).padStart(2,'0');
        const timeStr = String(now.getHours()).padStart(2,'0') + ':' + String(now.getMinutes()).padStart(2,'0');
        ordersData[idx].status = '已配送';
        ordersData[idx].receiptTime = nowFull;
        ordersData[idx].receivedAt = nowFull;

        // 自动生成入库记录（关联采购订单号）
        if (typeof invData !== 'undefined' && Array.isArray(ordersData[idx].items) && ordersData[idx].items.length > 0) {
          ordersData[idx].items.forEach(item => {
            invData.unshift({
              date: dateStr,
              name: item.name,
              cat: ordersData[idx].cat || '蔬菜',
              type: '入库',
              qty: '+' + item.amount + (item.unit || '斤'),
              source: '采购入库',
              orderId: id,
              operator: '张师傅',
              time: timeStr,
              note: '关联订单：' + id,
              supplement: false,
              scale: false,
              supplierQuote: item.unitPrice ? ('¥' + item.unitPrice.toFixed(2) + '/' + (item.unit||'斤')) : ''
            });
          });
        }
      }
    }
    showToast('已确认收货，食材已自动入库', 'success');
    // 推送消息
    const order = ordersData.find(x => x.id === id);
    if (typeof pushNotification === 'function' && order) {
      pushNotification({
        type: 'order',
        icon: '📦',
        iconBg: 'notif-type-order',
        title: '食材已入库',
        desc: '订单 ' + id + '（' + (order.school || '') + '）食材已确认收货并自动入库',
        page: 'inventory',
        action: '查看出入库',
      });
    }
    closeModal();
    setTimeout(() => renderOrder(), 100);
  });
}

function confirmOrder(id) {
  showModal('✅ 确认报价', `
    <div style="font-size:14px;color:#4E5969;margin-bottom:16px">
      确认供应商报价合规，是否确认此订单？确认后供应商将安排配送。
    </div>
    <div style="background:#E8F8ED;border-radius:10px;padding:14px">
      <div style="font-size:13px;color:#00B42A;font-weight:700">✓ 报价符合限价要求，可以确认</div>
    </div>
  `, '确认采购', () => {
    const now = new Date();
    const nowFull = now.getFullYear() + '-' + String(now.getMonth()+1).padStart(2,'0') + '-' + String(now.getDate()).padStart(2,'0') + ' ' + String(now.getHours()).padStart(2,'0') + ':' + String(now.getMinutes()).padStart(2,'0') + ':' + String(now.getSeconds()).padStart(2,'0');
    // 更新订单状态
    if (typeof ordersData !== 'undefined') {
      const idx = ordersData.findIndex(x => x.id === id);
      if (idx > -1) {
        ordersData[idx].status = '已确认';
        ordersData[idx].confirmedAt = nowFull;
      }
    }
    showToast('订单已确认，供应商将配送', 'success');
    // 推送消息
    const order2 = ordersData.find(x => x.id === id);
    if (typeof pushNotification === 'function' && order2) {
      pushNotification({
        type: 'order',
        icon: '✅',
        iconBg: 'notif-type-order',
        title: '订单已确认，等待配送',
        desc: '订单 ' + id + '（' + (order2.school || '') + '）已确认，供应商将安排配送',
        page: 'order',
        action: '查看详情',
      });
    }
    closeModal();
    // 刷新整个订单页面
    setTimeout(() => renderOrder(), 100);
  });
}

function showOrderDetail(id) {
  const o = ordersData.find(x => x.id === id);
  const hasQuoteItems = (o.quoteItems && o.quoteItems.length > 0) || (o.items && o.items.some(it => it.unitPrice));
  const hasItems = o.items && o.items.length > 0;

  // 获取报价明细列表（统一从 quoteItems 或 items 获取）
  const quoteDisplayItems = (o.quoteItems && o.quoteItems.length > 0) ? o.quoteItems : (o.items || []).filter(it => it.unitPrice);

  // 计算报价总计
  let totalQuoteAmount = 0;
  let totalLimitAmount = 0;
  let totalOverLimit = 0;
  quoteDisplayItems.forEach(qi => {
    const qty = qi.quantity || (parseInt(qi.amount) || 0);
    totalQuoteAmount += (qi.unitPrice || 0) * qty;
    totalLimitAmount += (qi.limitPrice || 0) * qty;
    if (qi.unitPrice > qi.limitPrice) totalOverLimit += (qi.unitPrice - qi.limitPrice) * qty;
  });

  // 采购明细表格
  let detailTable = '';
  if (hasQuoteItems) {
    // 有供应商报价时，显示完整报价明细
    detailTable = `
      <div style="margin-top:14px">
        <div style="font-size:13px;font-weight:700;color:#1D2129;margin-bottom:8px">📦 采购明细（${quoteDisplayItems.length}项）</div>
        <div class="table-wrap">
          <table style="width:100%;font-size:13px;border-collapse:collapse">
            <thead><tr style="background:#F7F8FA">
              <th style="padding:8px 6px;text-align:left;border-bottom:1px solid #E5E6EB">食材名称</th>
              <th style="padding:8px 6px;text-align:center;border-bottom:1px solid #E5E6EB">数量</th>
              <th style="padding:8px 6px;text-align:center;border-bottom:1px solid #E5E6EB">单位</th>
              <th style="padding:8px 6px;text-align:right;border-bottom:1px solid #E5E6EB">供应商报价</th>
              <th style="padding:8px 6px;text-align:right;border-bottom:1px solid #E5E6EB">限价单价</th>
              <th style="padding:8px 6px;text-align:right;border-bottom:1px solid #E5E6EB">小计</th>
              <th style="padding:8px 6px;text-align:center;border-bottom:1px solid #E5E6EB">限价</th>
            </tr></thead>
            <tbody>${quoteDisplayItems.map(qi => {
              const qty = qi.quantity || (parseInt(qi.amount) || 0);
              const subtotal = (qi.unitPrice || 0) * qty;
              const overLimit = qi.unitPrice > qi.limitPrice;
              return `<tr>
                <td style="padding:6px;border-bottom:1px solid #F2F3F5;font-weight:500">${qi.name}</td>
                <td style="padding:6px;border-bottom:1px solid #F2F3F5;text-align:center">${qi.amount || qty}</td>
                <td style="padding:6px;border-bottom:1px solid #F2F3F5;text-align:center;color:#86909C">${qi.unit || '斤'}</td>
                <td style="padding:6px;border-bottom:1px solid #F2F3F5;text-align:right;font-weight:700;color:${overLimit ? '#F53F3F' : '#00B42A'}">¥${(qi.unitPrice||0).toFixed(2)}</td>
                <td style="padding:6px;border-bottom:1px solid #F2F3F5;text-align:right;color:#165DFF">¥${(qi.limitPrice||0).toFixed(2)}</td>
                <td style="padding:6px;border-bottom:1px solid #F2F3F5;text-align:right;font-weight:600">¥${subtotal.toFixed(2)}</td>
                <td style="padding:6px;border-bottom:1px solid #F2F3F5;text-align:center">${overLimit ? '<span style="color:#F53F3F;font-weight:600">🚫 超限</span>' : '<span style="color:#00B42A">✅ 合规</span>'}</td>
              </tr>`;
            }).join('')}</tbody>
          </table>
        </div>
      </div>
    `;
  } else if (hasItems) {
    // 尚未报价时，显示基础食材明细
    detailTable = `
      <div style="margin-top:14px">
        <div style="font-size:13px;font-weight:700;color:#1D2129;margin-bottom:8px">📦 采购明细（${o.items.length}项）</div>
        <div class="table-wrap">
          <table style="width:100%;font-size:13px;border-collapse:collapse">
            <thead><tr style="background:#F7F8FA">
              <th style="padding:8px;text-align:left;border-bottom:1px solid #E5E6EB">食材名称</th>
              <th style="padding:8px;text-align:center;border-bottom:1px solid #E5E6EB">数量</th>
              <th style="padding:8px;text-align:center;border-bottom:1px solid #E5E6EB">单位</th>
              ${o.source ? '<th style="padding:8px;text-align:left;border-bottom:1px solid #E5E6EB">来源菜品</th>' : ''}
            </tr></thead>
            <tbody>${o.items.map(it => `<tr>
              <td style="padding:6px 8px;border-bottom:1px solid #F2F3F5">${it.name}</td>
              <td style="padding:6px 8px;border-bottom:1px solid #F2F3F5;text-align:center">${it.amount}</td>
              <td style="padding:6px 8px;border-bottom:1px solid #F2F3F5;text-align:center;color:#86909C">${it.unit || '斤'}</td>
              ${o.source ? `<td style="padding:6px 8px;border-bottom:1px solid #F2F3F5;color:#86909C;font-size:12px">${it.source || '—'}</td>` : ''}
            </tr>`).join('')}</tbody>
          </table>
        </div>
        <div style="margin-top:8px;padding:8px 12px;background:#FFF7E8;border-radius:6px;font-size:12px;color:#FF7D00">
          ⏳ 等待供应商报价中...
        </div>
      </div>
    `;
  }

  // 金额汇总卡片（有报价时显示）
  let summaryCards = '';
  if (hasQuoteItems) {
    summaryCards = `
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-top:14px">
        <div style="background:#F7F8FA;border-radius:8px;padding:12px;text-align:center">
          <div style="font-size:11px;color:#86909C;margin-bottom:4px">供应商报价总计</div>
          <div style="font-size:22px;font-weight:800;color:${totalOverLimit > 0 ? '#F53F3F' : '#00B42A'}">¥${totalQuoteAmount.toFixed(2)}</div>
        </div>
        <div style="background:#E8F3FF;border-radius:8px;padding:12px;text-align:center">
          <div style="font-size:11px;color:#86909C;margin-bottom:4px">限价基准总计</div>
          <div style="font-size:22px;font-weight:800;color:#165DFF">¥${totalLimitAmount.toFixed(2)}</div>
        </div>
        <div style="background:${totalOverLimit > 0 ? '#FFF0F0' : '#E8FFEA'};border-radius:8px;padding:12px;text-align:center">
          <div style="font-size:11px;color:#86909C;margin-bottom:4px">${totalOverLimit > 0 ? '超出限价金额' : '节省金额'}</div>
          <div style="font-size:22px;font-weight:800;color:${totalOverLimit > 0 ? '#F53F3F' : '#00B42A'}">${totalOverLimit > 0 ? '+' : '-'}¥${Math.abs(totalQuoteAmount - totalLimitAmount).toFixed(2)}</div>
        </div>
      </div>
    `;
  }

  // 配送信息卡片（有 deliveryInfo 时显示）
  let deliveryInfoCard = '';
  if (o.deliveryInfo) {
    const di = o.deliveryInfo;
    deliveryInfoCard = `
      <div style="margin-top:14px">
        <div style="font-size:13px;font-weight:700;color:#1D2129;margin-bottom:8px">🚚 配送信息</div>
        <div style="background:#F0FFF4;border:1px solid #B7EB8F;border-radius:10px;padding:14px">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
            <div><div style="font-size:11px;color:#86909C;margin-bottom:2px">配送方式</div><div style="font-size:13px;font-weight:600">${di.method}</div></div>
            <div><div style="font-size:11px;color:#86909C;margin-bottom:2px">车牌号</div><div style="font-size:13px;font-weight:600;font-family:monospace">${di.plate}</div></div>
            <div><div style="font-size:11px;color:#86909C;margin-bottom:2px">驾驶员</div><div style="font-size:13px;font-weight:600">${di.driver}</div></div>
            <div><div style="font-size:11px;color:#86909C;margin-bottom:2px">联系电话</div><div style="font-size:13px;font-weight:600">${di.phone}</div></div>
          </div>
          <div style="margin-top:8px;padding-top:8px;border-top:1px dashed #D9F7BE">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
              <div><div style="font-size:11px;color:#86909C;margin-bottom:2px">发货时间</div><div style="font-size:13px;color:#00B42A;font-weight:600">${di.deliveryTime}</div></div>
              ${o.receiptTime ? `<div><div style="font-size:11px;color:#86909C;margin-bottom:2px">收货时间</div><div style="font-size:13px;color:#165DFF;font-weight:600">${o.receiptTime}</div></div>` : ''}
            </div>
            ${di.remark ? `<div style="margin-top:8px;font-size:12px;color:#4E5969;background:#fff;padding:6px 10px;border-radius:6px">💬 ${di.remark}</div>` : ''}
          </div>
        </div>
      </div>
    `;
  }

  // 全流程链路时间线
  const timeline = buildOrderTimeline(o);

  showModal(`📋 订单详情 · ${id}`, `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:14px">
      <div><div style="font-size:12px;color:#86909C;margin-bottom:3px">采购学校</div><div style="font-weight:600">${o.school}</div></div>
      <div><div style="font-size:12px;color:#86909C;margin-bottom:3px">食材品类</div><div style="font-weight:600">${o.cat}</div></div>
      <div><div style="font-size:12px;color:#86909C;margin-bottom:3px">创建时间</div><div style="font-weight:600">${o.createdAt || o.time}</div></div>
      <div><div style="font-size:12px;color:#86909C;margin-bottom:3px">当前状态</div><span class="badge ${o.status==='限价预警'?'badge-danger':o.status==='报价中'?'badge-primary':o.status==='待报价'?'badge-warning':o.status==='配送中'?'badge-warning':o.status==='已确认'?'badge-success':'badge-gray'}">${o.status}</span></div>
      ${o.deliveryDate ? `<div><div style="font-size:12px;color:#86909C;margin-bottom:3px">期望配送日期</div><div style="font-weight:600">${o.deliveryDate}</div></div>` : ''}
    </div>

    <!-- 全流程时间线 -->
    <div style="margin-bottom:14px">
      <div style="font-size:13px;font-weight:700;color:#1D2129;margin-bottom:10px">📎 全流程链路</div>
      ${timeline}
    </div>

    ${detailTable}
    ${deliveryInfoCard}
    ${summaryCards}
    ${o.source ? `<div style="margin-top:8px;font-size:12px;color:#86909C;background:#E8F3FF;padding:8px 12px;border-radius:6px">🍽️ 数据来源：${o.source}</div>` : ''}
  `, '关闭', null);
}

// 构建订单全流程时间线
function buildOrderTimeline(o) {
  // 获取当前格式化时间
  function nowStr() {
    const d = new Date();
    return d.getFullYear() + '-' +
      String(d.getMonth()+1).padStart(2,'0') + '-' +
      String(d.getDate()).padStart(2,'0') + ' ' +
      String(d.getHours()).padStart(2,'0') + ':' +
      String(d.getMinutes()).padStart(2,'0') + ':' +
      String(d.getSeconds()).padStart(2,'0');
  }

  // 简化时间显示（去掉秒数，只显示 MM-DD HH:mm）
  function shortTime(t) {
    if (!t) return '';
    // 如果是完整时间戳如 2026-04-13 14:50
    if (t.includes('-') && t.includes(':')) {
      const parts = t.split(' ');
      if (parts.length === 2) {
        const datePart = parts[0].split('-');
        if (datePart.length === 3) {
          return datePart[1] + '-' + datePart[2] + ' ' + parts[1].substring(0, 5);
        }
      }
    }
    return t;
  }

  // 定义流程节点（每步对应一个时间戳字段）
  const steps = [
    { key: 'created', label: '学校下单', desc: `${o.school} 发起采购订单`, icon: '📝', color: '#165DFF', timeField: 'createdAt' },
    { key: 'pushed', label: '推送供应商', desc: '系统自动推送至供应商', icon: '📨', color: '#722ED1', timeField: 'pushedAt' },
    { key: 'quoted', label: '供应商报价', desc: o.quote && o.quote !== '—' ? `报价：${o.quote}` : '等待供应商报价', icon: '💬', color: '#FF7D00', timeField: 'quotedAt' },
    { key: 'checked', label: '限价校验', desc: getLimitCheckDesc(o), icon: '🔍', color: '#165DFF', timeField: 'checkedAt' },
    { key: 'confirmed', label: '学校确认', desc: '采购方确认报价合规', icon: '✅', color: '#00B42A', timeField: 'confirmedAt' },
    { key: 'delivering', label: '供应商配送', desc: o.deliveryInfo ? `${o.deliveryInfo.method} · ${o.deliveryInfo.plate}` : '等待供应商安排', icon: '🚚', color: '#00B42A', timeField: 'deliveringAt' },
    { key: 'received', label: '确认收货', desc: o.receiptTime ? `收货时间：${o.receiptTime}` : '等待学校确认收货', icon: '📦', color: '#86909C', timeField: 'receivedAt' },
  ];

  // 判断当前进行到哪一步
  const statusStepMap = {
    '待报价': 1,      // 已下单+已推送
    '已驳回': 3,      // 已报价但被驳回（限价校验环节）
    '报价中': 4,      // 已报价+已校验
    '限价预警': 4,    // 已报价+校验有预警
    '已确认': 5,      // 学校已确认
    '配送中': 6,      // 供应商已配送
    '已配送': 7       // 学校已收货
  };
  const currentStep = statusStepMap[o.status] || 1;

  return `<div style="position:relative;padding-left:28px">` +
    // 竖线
    `<div style="position:absolute;left:11px;top:16px;bottom:16px;width:2px;background:linear-gradient(to bottom,#E5E6EB,#E5E6EB);border-radius:1px"></div>` +
    steps.map((step, i) => {
      const stepNum = i + 1;
      const isActive = stepNum <= currentStep;
      const isCurrent = stepNum === currentStep;
      const isFuture = stepNum > currentStep;
      const stepTime = shortTime(o[step.timeField]);

      // 圆点样式
      let dotStyle = '';
      if (isCurrent) {
        dotStyle = `width:22px;height:22px;background:${step.color};border:3px solid #fff;box-shadow:0 0 0 3px ${step.color}40;`;
      } else if (isActive) {
        dotStyle = `width:22px;height:22px;background:${step.color};border:3px solid #fff;`;
      } else {
        dotStyle = `width:22px;height:22px;background:#E5E6EB;border:3px solid #fff;`;
      }

      return `
        <div style="position:relative;padding-bottom:${i < steps.length - 1 ? '20px' : '0'}">
          <div style="position:absolute;left:-28px;top:0;width:22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;${dotStyle}">
            <span style="font-size:10px">${isActive || isCurrent ? step.icon : ''}</span>
          </div>
          <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px">
            <div style="flex:1;min-width:0">
              <div style="display:flex;align-items:center;gap:8px;margin-bottom:2px;flex-wrap:wrap">
                <span style="font-size:13px;font-weight:${isCurrent ? '700' : '500'};color:${isFuture ? '#C9CDD4' : isCurrent ? step.color : '#4E5969'}">${step.label}</span>
                ${isCurrent ? `<span class="badge badge-${o.status==='限价预警'||o.status==='已驳回'?'danger':o.status==='配送中'?'warning':'success'}" style="font-size:10px;padding:1px 6px">${o.status}</span>` : ''}
                ${isActive && !isCurrent ? '<span style="color:#00B42A;font-size:12px">✓</span>' : ''}
              </div>
              <div style="font-size:12px;color:${isFuture ? '#C9CDD4' : '#86909C'}">${step.desc}</div>
            </div>
            <div style="flex-shrink:0;text-align:right;padding-top:1px">
              ${stepTime ? `<div style="font-size:12px;color:${isCurrent ? step.color : isActive ? '#4E5969' : '#C9CDD4'};font-weight:${isCurrent ? '600' : '400'};font-family:monospace;letter-spacing:0.3px">${stepTime}</div>` : `<div style="font-size:12px;color:#C9CDD4">—</div>`}
            </div>
          </div>
        </div>
      `;
    }).join('') +
  `</div>`;
}

// 获取限价校验描述
function getLimitCheckDesc(o) {
  const hasQuoteItems = (o.quoteItems && o.quoteItems.length > 0) || (o.items && o.items.some(it => it.unitPrice));
  if (!hasQuoteItems) return '等待供应商报价后校验';
  if (o.status === '限价预警' || o.status === '已驳回') return '⚠️ 部分品项超出合同限价';
  return '✓ 全部品项符合限价要求';
}

function showNewOrder(recipeItems) {
  // 判断是否从食谱管理跳转过来
  const fromRecipe = recipeItems && recipeItems.length > 0;
  const sourceLabel = window.__recipePurchaseLabel || '';

  // 采购明细行
  let detailRows = '';
  if (fromRecipe) {
    // 从食谱食材预填
    detailRows = recipeItems.map(it => `
      <tr>
        <td><input class="form-control" style="padding:5px 8px" value="${it.name}"></td>
        <td><input class="form-control" style="padding:5px 8px" type="number" value="${it.amount || ''}"></td>
        <td><select class="form-control" style="padding:5px 8px"><option ${it.unit==='斤'?'selected':''}>斤</option><option ${it.unit==='kg'?'selected':''}>kg</option><option ${it.unit==='箱'?'selected':''}>箱</option><option ${it.unit==='袋'?'selected':''}>袋</option><option ${it.unit==='个'?'selected':''}>个</option><option ${it.unit==='份'?'selected':''}>份</option></select></td>
        <td><input class="form-control" style="padding:5px 8px" value="${it.source || ''}" placeholder="来源菜品"></td>
      </tr>
    `).join('');
  } else {
    detailRows = `<tr><td><input class="form-control" style="padding:5px 8px" placeholder="如：大白菜"></td><td><input class="form-control" style="padding:5px 8px" type="number" placeholder="100"></td><td><select class="form-control" style="padding:5px 8px"><option>斤</option><option>kg</option><option>箱</option><option>袋</option></select></td><td><input class="form-control" style="padding:5px 8px" placeholder="备注（选填）"></td></tr>`;
  }

  const recipeBanner = fromRecipe ? `
    <div style="background:linear-gradient(135deg,#E8F3FF,#F0E8FF);border-radius:10px;padding:12px 16px;margin-bottom:16px;display:flex;align-items:center;gap:10px">
      <span style="font-size:24px">🍽️</span>
      <div>
        <div style="font-size:13px;font-weight:700;color:#165DFF">来自食谱管理 · ${sourceLabel}</div>
        <div style="font-size:12px;color:#86909C">已自动填入 ${recipeItems.length} 项食材明细，请核对后提交</div>
      </div>
    </div>
  ` : '';

  const summaryCards = fromRecipe ? `
    <div style="display:flex;gap:10px;margin-bottom:16px">
      <div style="flex:1;background:#F7F8FA;border-radius:8px;padding:10px;text-align:center">
        <div style="font-size:11px;color:#86909C">食材种类</div>
        <div style="font-size:20px;font-weight:700;color:#165DFF">${recipeItems.length}</div>
      </div>
      <div style="flex:1;background:#FFF7E8;border-radius:8px;padding:10px;text-align:center">
        <div style="font-size:11px;color:#86909C">预估费用</div>
        <div style="font-size:20px;font-weight:700;color:#FF7D00">¥${recipeItems.reduce((s,i) => s + (i.estimatedCost||0), 0).toFixed(0)}</div>
      </div>
    </div>
  ` : '';

  showModal('发起采购单', `
    ${recipeBanner}
    <div class="form-group">
      <label class="form-label">采购学校 <span class="required">*</span></label>
      <select class="form-control">
        <option>城关小学</option><option>城关初中</option><option>红寺坝镇中学</option>
        <option>大河坎小学</option><option>协税镇中心小学</option>
      </select>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">食材品类 <span class="required">*</span></label>
        <select class="form-control"><option>米面油</option><option>蔬菜</option><option>肉类</option><option>蛋类</option><option>奶类</option></select>
      </div>
      <div class="form-group">
        <label class="form-label">期望配送日期 <span class="required">*</span></label>
        <input class="form-control" type="date">
      </div>
    </div>
    ${summaryCards}
    <div style="font-size:13px;font-weight:700;color:#1D2129;margin-bottom:10px">采购明细</div>
    <div class="table-wrap" style="margin-bottom:10px">
      <table>
        <thead><tr><th>食材名称</th><th>数量</th><th>单位</th><th>${fromRecipe ? '来源菜品' : '备注'}</th></tr></thead>
        <tbody>${detailRows}</tbody>
      </table>
    </div>
    <div style="font-size:12px;color:#86909C;background:#FFF3E8;padding:10px 12px;border-radius:8px">
      ⚠️ 提交后系统将自动推送至对应供应商，供应商报价后系统将自动校验限价合规性。
    </div>
  `, '提交采购单', function() {
    // 读取表单数据
    const modalBody = document.querySelector('.modal-body');
    const schoolSel = modalBody.querySelector('select');
    const schoolName = schoolSel ? schoolSel.value : '城关小学';
    const dateInput = modalBody.querySelector('input[type="date"]');
    const dateVal = dateInput ? dateInput.value : new Date().toISOString().slice(0,10);
    const catSel = modalBody.querySelectorAll('select')[1];
    const catVal = catSel ? catSel.value : '蔬菜';
    const rows = modalBody.querySelectorAll('table tbody tr');
    
    // 生成订单号
    const now = new Date();
    const orderNum = 'CG' + dateVal.replace(/-/g,'') + String(ordersData.length + 1).padStart(3,'0');
    const nowFull = now.getFullYear() + '-' + String(now.getMonth()+1).padStart(2,'0') + '-' + String(now.getDate()).padStart(2,'0') + ' ' + String(now.getHours()).padStart(2,'0') + ':' + String(now.getMinutes()).padStart(2,'0');
    
    if (rows.length > 0) {
      // 收集所有食材信息
      const items = [];
      rows.forEach(row => {
        const inputs = row.querySelectorAll('input');
        const name = inputs[0] ? inputs[0].value.trim() : '';
        const amount = inputs[1] ? inputs[1].value.trim() : '';
        if (name) items.push({ name, amount });
      });
      
      // 生成订单记录（合并为一条）
      const totalItems = items.length;
      const itemNames = items.map(i => i.name).slice(0,3).join('、');
      const extraText = items.length > 3 ? `等${totalItems}种` : '';
      
      ordersData.unshift({
        id: orderNum,
        school: schoolName,
        cat: catVal + (extraText ? `（${extraText}）` : '') + (itemNames ? ` · ${itemNames}` : ''),
        amount: totalItems + '项',
        quote: '—',
        limit: '—',
        status: '待报价',
        time: String(now.getHours()).padStart(2,'0') + ':' + String(now.getMinutes()).padStart(2,'0'),
        createdAt: nowFull,
        pushedAt: nowFull,
        items: items,
        source: window.__recipePurchaseLabel || ''
      });
    } else {
      ordersData.unshift({
        id: orderNum,
        school: schoolName,
        cat: catVal,
        amount: '—',
        quote: '—',
        limit: '—',
        status: '待报价',
        time: String(now.getHours()).padStart(2,'0') + ':' + String(now.getMinutes()).padStart(2,'0'),
        createdAt: nowFull,
        pushedAt: nowFull
      });
    }
    
    // 更新 tab badge
    const pendingCount = ordersData.filter(o => o.status === '待报价').length;
    const quotingCount = ordersData.filter(o => o.status === '报价中').length;
    const warningCount = ordersData.filter(o => o.status === '限价预警').length;
    const tabs = document.querySelectorAll('.tab-item');
    if (tabs[1]) tabs[1].innerHTML = '待报价 <span class="badge badge-warning" style="margin-left:4px">' + pendingCount + '</span>';
    if (tabs[2]) tabs[2].innerHTML = '报价中 <span class="badge badge-primary" style="margin-left:4px">' + quotingCount + '</span>';
    if (tabs[3]) tabs[3].innerHTML = '限价预警 <span class="badge badge-danger" style="margin-left:4px">' + warningCount + '</span>';
    
    // 切换到全部订单并刷新表格
    document.querySelectorAll('.tab-item').forEach(t => t.classList.remove('active'));
    tabs[0].classList.add('active');
    document.getElementById('orderTbody').innerHTML = renderOrderRows(ordersData);
    
    closeModal();
    showToast('采购单 ' + orderNum + ' 已提交，等待供应商报价', 'success');
    // 推送消息
    if (typeof pushNotification === 'function') {
      pushNotification({
        type: 'order',
        icon: '📦',
        iconBg: 'notif-type-order',
        title: '新采购订单待报价',
        desc: '采购单 ' + orderNum + ' 已提交，等待供应商报价',
        page: 'order',
        action: '查看订单',
      });
    }
    // 清理临时数据
    window.__recipePurchaseItems = null;
    window.__recipePurchaseLabel = null;
  });
}
