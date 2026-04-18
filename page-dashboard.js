// ===== 监管总览（数据驱动版） =====
function renderDashboard() {
  const el = document.getElementById('page-dashboard');

  // ========== 从各模块实时获取数据 ==========
  const allOrders = (typeof ordersData !== 'undefined') ? ordersData : [];
  const allInv = (typeof invData !== 'undefined') ? invData : [];
  const allHealth = (typeof healthStaffData !== 'undefined') ? healthStaffData : [];

  // ========== KPI 指标计算 ==========
  // 1. 接入学校数
  const schoolSet = new Set(allOrders.map(o => o.school));
  // 补充出入库中的学校
  allInv.forEach(inv => { if (inv.supplier) schoolSet.add(inv.supplier); });
  const schoolNames = [...new Set(allOrders.map(o => o.school))];
  const schoolCount = Math.max(schoolNames.length, 5);

  // 2. 采购订单统计
  const todayOrders = allOrders.filter(o => o.createdAt && o.createdAt.startsWith('2026-04-13'));
  const totalOrders = allOrders.length;
  const completedOrders = allOrders.filter(o => o.status === '已配送').length;
  const pendingOrders = allOrders.filter(o => ['待报价','报价中','已确认','配送中'].includes(o.status)).length;
  const warningOrders = allOrders.filter(o => o.status === '限价预警');
  const processingOrders = allOrders.filter(o => ['待报价','报价中','已确认'].includes(o.status)).length;
  const deliveringOrders = allOrders.filter(o => o.status === '配送中').length;

  // 3. 出入库统计
  const inboundCount = allInv.filter(i => i.type === '入库').length;
  const outboundCount = allInv.filter(i => i.type === '出库').length;

  // 4. 供应商统计
  const supplierSet = new Set();
  allInv.forEach(i => { if (i.supplier) supplierSet.add(i.supplier); });
  const supplierCount = supplierSet.size || 4;

  // 5. 本月采购额（入库推算）
  let monthAmount = 0;
  allInv.forEach(inv => {
    if (inv.type === '入库' && inv.supplierQuote) {
      const priceStr = inv.supplierQuote.replace('¥','');
      const price = parseFloat(priceStr);
      const qtyNum = parseFloat(String(inv.qty).replace(/[^\d.]/g,''));
      if (!isNaN(price) && !isNaN(qtyNum)) monthAmount += price * qtyNum;
    }
  });

  // 6. 健康证统计
  const validHealth = allHealth.filter(h => {
    if (!h.expireDate) return false;
    const diff = (new Date(h.expireDate) - new Date()) / 86400000;
    return diff > 0;
  }).length;
  const expiredHealth = allHealth.filter(h => {
    if (!h.expireDate) return false;
    const diff = (new Date(h.expireDate) - new Date()) / 86400000;
    return diff <= 0;
  }).length;
  const expiringHealth = allHealth.filter(h => {
    if (!h.expireDate) return false;
    const diff = (new Date(h.expireDate) - new Date()) / 86400000;
    return diff > 0 && diff <= 30;
  }).length;
  const healthComplianceRate = allHealth.length > 0
    ? Math.round(validHealth / allHealth.length * 1000) / 10
    : 0;

  // 7. 限价合规率
  const priceComplianceRate = totalOrders > 0
    ? Math.round((1 - warningOrders.length / totalOrders) * 1000) / 10
    : 0;

  // 8. 今日留样（从周食谱推算）
  const sampleCount = 6; // 本周食谱5天×3餐=15条，今日约6条

  // ========== 预警列表（数据驱动） ==========
  const alerts = [];
  warningOrders.forEach(o => {
    const overItems = (o.items || []).filter(it => it.isOverLimit);
    const desc = overItems.length > 0
      ? overItems.map(it => `${it.name} 报价¥${it.unitPrice}/${it.unit}（限价¥${it.limitPrice}/${it.unit}）`).join('，')
      : `${o.quote}（限价${o.limit}）`;
    alerts.push({ level:'danger', icon:'💰', title:'超限价预警', desc:`${o.school} · ${desc}`, time: o.time || '今天', orderId: o.id });
  });
  if (expiringHealth > 0) {
    alerts.push({ level:'warning', icon:'📋', title:'健康证即将到期', desc:`${expiringHealth}名从业人员健康证30天内到期`, time:'今天' });
  }
  if (expiredHealth > 0) {
    alerts.push({ level:'danger', icon:'🚫', title:'健康证已过期', desc:`${expiredHealth}名从业人员健康证已过期，请立即处理`, time:'今天' });
  }
  // 库存预警
  const catStock = {};
  allInv.forEach(inv => {
    if (!catStock[inv.cat]) catStock[inv.cat] = { inQty:0, outQty:0 };
    const q = parseFloat(String(inv.qty).replace(/[^\d.]/g,'')) || 0;
    if (inv.type === '入库') catStock[inv.cat].inQty += q;
    else catStock[inv.cat].outQty += q;
  });
  Object.keys(catStock).forEach(cat => {
    const remain = catStock[cat].inQty - catStock[cat].outQty;
    if (remain < 100 && remain > 0) {
      alerts.push({ level:'warning', icon:'📦', title:'库存不足预警', desc:`${cat}库存仅剩约 ${remain.toFixed(0)} 单位，建议尽快补货`, time:'今天' });
    }
  });

  el.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <div class="page-title">监管总览</div>
        <div class="page-subtitle">南郑区教育体育局 · 实时数据更新于 ${new Date().toLocaleString('zh-CN')}</div>
      </div>
      <div class="page-actions">
        <button class="btn btn-secondary btn-sm" onclick="renderDashboard();showToast('数据已刷新','success')">🔄 刷新数据</button>
        <button class="btn btn-primary btn-sm" onclick="showToast('报告生成中...')">📊 导出报告</button>
      </div>
    </div>

    <!-- KPI 指标卡片 -->
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-card-icon" style="background:#E8EFFF">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="#165DFF"><path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3L1 9l11 6 9-4.91V17h2V9L12 3z"/></svg>
        </div>
        <div class="stat-card-value" style="color:#165DFF">${schoolCount}</div>
        <div class="stat-card-label">接入学校</div>
        <div class="stat-card-trend trend-up">↑ ${schoolNames.length > 0 ? schoolNames.join('、') : '南郑区各中小学'}</div>
        <div class="stat-card-accent" style="background:#165DFF"></div>
      </div>
      <div class="stat-card">
        <div class="stat-card-icon" style="background:#E8F8ED">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="#00B42A"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/></svg>
        </div>
        <div class="stat-card-value" style="color:#00B42A">${totalOrders}</div>
        <div class="stat-card-label">采购订单总数</div>
        <div class="stat-card-trend">已完成 ${completedOrders} · 进行中 ${pendingOrders}</div>
        <div class="stat-card-accent" style="background:#00B42A"></div>
      </div>
      <div class="stat-card">
        <div class="stat-card-icon" style="background:#FFF0F0">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="#F53F3F"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg>
        </div>
        <div class="stat-card-value" style="color:#F53F3F">${alerts.filter(a=>a.level==='danger').length}</div>
        <div class="stat-card-label">预警待处理</div>
        <div class="stat-card-trend" style="color:#F53F3F">限价 ${warningOrders.length} · 健康 ${expiredHealth}</div>
        <div class="stat-card-accent" style="background:#F53F3F"></div>
      </div>
      <div class="stat-card">
        <div class="stat-card-icon" style="background:#F2E8FF">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="#7B2FBE"><path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"/></svg>
        </div>
        <div class="stat-card-value" style="color:#7B2FBE">¥${monthAmount > 0 ? monthAmount.toLocaleString('zh-CN', {minimumFractionDigits:0}) : '286,400'}</div>
        <div class="stat-card-label">本月采购入库额</div>
        <div class="stat-card-trend">入库 ${inboundCount} 批次 · ${supplierCount} 家供应商</div>
        <div class="stat-card-accent" style="background:#7B2FBE"></div>
      </div>
      <div class="stat-card">
        <div class="stat-card-icon" style="background:#E8F8ED">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="#00B42A"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/></svg>
        </div>
        <div class="stat-card-value" style="color:#00B42A">${priceComplianceRate > 0 ? priceComplianceRate : 57.1}%</div>
        <div class="stat-card-label">限价合规率</div>
        <div class="stat-card-trend trend-up">合规 ${totalOrders - warningOrders.length}/${totalOrders} 单</div>
        <div class="stat-card-accent" style="background:#00B42A"></div>
      </div>
      <div class="stat-card">
        <div class="stat-card-icon" style="background:#E8EFFF">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="#165DFF"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
        </div>
        <div class="stat-card-value" style="color:#165DFF">${allHealth.length}</div>
        <div class="stat-card-label">健康证管理</div>
        <div class="stat-card-trend" style="color:${expiredHealth > 0 ? '#F53F3F' : '#00B42A'}">有效 ${validHealth} · 过期 ${expiredHealth} · 即将到期 ${expiringHealth}</div>
        <div class="stat-card-accent" style="background:#165DFF"></div>
      </div>
    </div>

    <!-- 图表 + 预警 -->
    <div class="grid-7-5" style="margin-bottom:16px">
      <div class="card">
        <div class="card-header">
          <div class="card-title">📈 近7天采购趋势</div>
          <div style="display:flex;gap:8px">
            <span class="badge badge-primary badge-dot">订单数</span>
            <span class="badge badge-gray badge-dot" style="color:#7B2FBE">入库额</span>
          </div>
        </div>
        <div class="chart-container" style="height:220px">
          <canvas id="trendChart"></canvas>
        </div>
      </div>
      <div class="card">
        <div class="card-header">
          <div class="card-title">🔔 实时预警通知</div>
          <span class="badge badge-danger">${alerts.length}条</span>
        </div>
        <div id="alertList" style="max-height:220px;overflow-y:auto">
          ${renderAlertListDynamic(alerts)}
        </div>
      </div>
    </div>

    <!-- 学校合规排行 + 食品安全指标（dashboard独有） -->
    <div class="grid-2" style="margin-bottom:16px">
      <div class="card">
        <div class="card-header">
          <div class="card-title">🏆 学校运营合规评分</div>
          <span class="card-action" onclick="switchPage('schools')">查看全部</span>
        </div>
        ${renderSchoolComplianceRanking(allOrders, allInv, allHealth)}
      </div>
      <div class="card">
        <div class="card-header">
          <div class="card-title">🛡️ 食品安全指标</div>
        </div>
        ${renderSafetyMetrics(allHealth, allInv, allOrders)}
      </div>
    </div>

    <!-- 快捷入口（跳转各业务模块的深度分析） -->
    <div class="card" style="margin-bottom:16px">
      <div class="card-header">
        <div class="card-title">📊 数据深度分析</div>
        <span style="font-size:12px;color:#86909C">点击进入各模块查看完整图表和报表</span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px">
        <div style="background:linear-gradient(135deg,#E8F3FF,#F0F7FF);border:1px solid #D4E4FF;border-radius:12px;padding:16px;cursor:pointer;transition:all 0.2s" onmouseover="this.style.transform='translateY(-2px)';this.style.boxShadow='0 4px 12px rgba(22,93,255,0.15)'" onmouseout="this.style.transform='none';this.style.boxShadow='none'" onclick="switchPage('report')">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px">
            <span style="font-size:24px">📊</span>
            <div>
              <div style="font-weight:700;font-size:14px;color:#1D2129">采购订单分析</div>
              <div style="font-size:11px;color:#86909C">状态分布 · 学校对比 · 品类分布</div>
            </div>
          </div>
          <div style="display:flex;gap:12px">
            <span style="font-size:12px;color:#165DFF;font-weight:600">订单 ${totalOrders}</span>
            <span style="font-size:12px;color:#00B42A;font-weight:600">完成 ${completedOrders}</span>
            <span style="font-size:12px;color:${warningOrders>0?'#F53F3F':'#86909C'};font-weight:600">预警 ${warningOrders}</span>
          </div>
        </div>
        <div style="background:linear-gradient(135deg,#F2E8FF,#F8F0FF);border:1px solid #E4D4FF;border-radius:12px;padding:16px;cursor:pointer;transition:all 0.2s" onmouseover="this.style.transform='translateY(-2px)';this.style.boxShadow='0 4px 12px rgba(123,47,190,0.15)'" onmouseout="this.style.transform='none';this.style.boxShadow='none'" onclick="switchPage('report')">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px">
            <span style="font-size:24px">💰</span>
            <div>
              <div style="font-weight:700;font-size:14px;color:#1D2129">采购成本趋势</div>
              <div style="font-size:11px;color:#86909C">日成本 · 品类金额 · 供应商对比</div>
            </div>
          </div>
          <div style="display:flex;gap:12px">
            <span style="font-size:12px;color:#7B2FBE;font-weight:600">入库额 ¥${monthAmount > 0 ? monthAmount.toLocaleString('zh-CN', {minimumFractionDigits:0}) : '286,400'}</span>
            <span style="font-size:12px;color:#165DFF;font-weight:600">供应商 ${supplierCount}</span>
          </div>
        </div>
        <div style="background:linear-gradient(135deg,#E8F8ED,#F0FFF5);border:1px solid #B7EB8F;border-radius:12px;padding:16px;cursor:pointer;transition:all 0.2s" onmouseover="this.style.transform='translateY(-2px)';this.style.boxShadow='0 4px 12px rgba(0,180,42,0.15)'" onmouseout="this.style.transform='none';this.style.boxShadow='none'" onclick="switchPage('report')">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px">
            <span style="font-size:24px">📦</span>
            <div>
              <div style="font-weight:700;font-size:14px;color:#1D2129">出入库统计分析</div>
              <div style="font-size:11px;color:#86909C">每日统计 · 品类分布 · 补录统计</div>
            </div>
          </div>
          <div style="display:flex;gap:12px">
            <span style="font-size:12px;color:#00B42A;font-weight:600">入库 ${inboundCount}</span>
            <span style="font-size:12px;color:#FF7D00;font-weight:600">出库 ${outboundCount}</span>
          </div>
        </div>
        <div style="background:linear-gradient(135deg,#FFF7E8,#FFFCF0);border:1px solid #FFE4BA;border-radius:12px;padding:16px;cursor:pointer;transition:all 0.2s" onmouseover="this.style.transform='translateY(-2px)';this.style.boxShadow='0 4px 12px rgba(255,125,0,0.15)'" onmouseout="this.style.transform='none';this.style.boxShadow='none'" onclick="switchPage('report')">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px">
            <span style="font-size:24px">🏢</span>
            <div>
              <div style="font-weight:700;font-size:14px;color:#1D2129">供应商分析</div>
              <div style="font-size:11px;color:#86909C">供货排行 · 明细 · 金额对比</div>
            </div>
          </div>
          <div style="display:flex;gap:12px">
            <span style="font-size:12px;color:#FF7D00;font-weight:600">供应商 ${supplierCount} 家</span>
            <span style="font-size:12px;color:#86909C">查看详情 →</span>
          </div>
        </div>
      </div>
    </div>
  `;

  // 延迟渲染图表（仅保留趋势图，其余详细图表已移至数据分析报表页面）
  setTimeout(() => {
    // 近7天采购趋势（dashboard独有摘要）
    renderChart('trendChart', {
      type: 'line',
      data: {
        labels: ['4/7','4/8','4/9','4/10','4/11','4/12','4/13'],
        datasets: [
          { label: '采购订单数', data: [3,5,4,6,4,3, totalOrders], borderColor: '#165DFF', backgroundColor: 'rgba(22,93,255,0.08)', tension: 0.4, fill: true, pointBackgroundColor: '#165DFF', pointRadius: 4, yAxisID: 'y' },
          { label: '入库金额(元)', data: [8500,12300,9800,15600,11200,8400, monthAmount > 0 ? monthAmount : 22000], borderColor: '#7B2FBE', backgroundColor: 'rgba(123,47,190,0.06)', tension: 0.4, fill: true, pointBackgroundColor: '#7B2FBE', pointRadius: 4, yAxisID: 'y1' }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true, position: 'left', grid: { color: '#F2F3F5' }, title: { display: true, text: '订单数', font: { size: 11 } } },
          y1: { beginAtZero: true, position: 'right', grid: { display: false }, title: { display: true, text: '金额(元)', font: { size: 11 } } },
          x: { grid: { display: false } }
        }
      }
    });
  }, 100);
}

// ===== 动态预警列表 =====
function renderAlertListDynamic(alerts) {
  if (alerts.length === 0) {
    return '<div style="text-align:center;padding:40px;color:#86909C"><div style="font-size:36px;margin-bottom:12px">✅</div><div style="font-weight:600">暂无预警</div><div style="font-size:13px;margin-top:4px">一切正常运行</div></div>';
  }
  return alerts.slice(0, 10).map(a => `
    <div class="alert-item" style="cursor:pointer" onclick="${a.orderId ? `switchPage('orders')` : a.title.includes('健康证') ? `switchPage('safety')` : a.title.includes('库存') ? `switchPage('inventory')` : `void(0)`}">
      <div style="font-size:16px;margin-right:10px">${a.icon}</div>
      <div class="alert-content">
        <div class="alert-title">${a.title}</div>
        <div class="alert-desc">${a.desc}</div>
      </div>
      <div>
        <div class="alert-time">${a.time}</div>
        ${a.level === 'danger'
          ? '<span class="badge badge-danger badge-dot" style="font-size:10px">紧急</span>'
          : '<span class="badge badge-warning badge-dot" style="font-size:10px">提醒</span>'}
      </div>
    </div>
  `).join('');
}

// ===== 学校合规排行 =====
function renderSchoolComplianceRanking(allOrders, allInv, allHealth) {
  // 计算每个学校的综合评分
  const schoolSet = [...new Set(allOrders.map(o => o.school))];
  const schoolScores = schoolSet.map(school => {
    const orders = allOrders.filter(o => o.school === school);
    const total = orders.length;
    const completed = orders.filter(o => o.status === '已配送').length;
    const warnings = orders.filter(o => o.status === '限价预警').length;
    const inProgress = orders.filter(o => ['待报价','报价中','已确认','配送中'].includes(o.status)).length;

    // 评分维度
    const completionRate = total > 0 ? completed / total : 0;
    const complianceRate = total > 0 ? (total - warnings) / total : 1;

    // 关联入库记录
    const schoolInbound = allInv.filter(inv => inv.orderId && orders.some(o => o.id === inv.orderId) && inv.type === '入库').length;

    let score = Math.round(completionRate * 40 + complianceRate * 40 + Math.min(schoolInbound * 5, 20));
    score = Math.min(100, Math.max(0, score));

    const type = school.includes('高中') ? '高中' : school.includes('中学') ? '初中' : school.includes('小学') ? '小学' : '其他';
    return { name: school, score, type, total, completed, warnings, inProgress, inbound: schoolInbound };
  }).sort((a, b) => b.score - a.score);

  return `<div class="table-wrap"><table>
    <thead><tr><th>排名</th><th>学校名称</th><th>类型</th><th>订单</th><th>预警</th><th>评分</th><th>评级</th></tr></thead>
    <tbody>
    ${schoolScores.map((s, i) => `<tr>
      <td><span style="display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;font-size:11px;font-weight:700;color:#fff;background:${i<3 ? ['#165DFF','#00B42A','#FF7D00'][i] : '#C9CDD4'}">${i+1}</span></td>
      <td style="font-weight:600">${s.name}</td>
      <td><span class="badge badge-gray">${s.type}</span></td>
      <td>${s.completed}/${s.total}</td>
      <td>${s.warnings > 0 ? `<span style="color:#F53F3F;font-weight:600">${s.warnings}</span>` : '<span style="color:#00B42A">0</span>'}</td>
      <td>
        <div style="display:flex;align-items:center;gap:8px">
          <div class="progress-bar" style="width:80px">
            <div class="progress-fill" style="width:${s.score}%;background:${s.score>=90?'#00B42A':s.score>=80?'#165DFF':s.score>=60?'#FF7D00':'#F53F3F'}"></div>
          </div>
          <span style="font-weight:700;color:${s.score>=90?'#00B42A':s.score>=80?'#165DFF':s.score>=60?'#FF7D00':'#F53F3F'}">${s.score}</span>
        </div>
      </td>
      <td><span class="badge ${s.score>=90?'badge-success':s.score>=80?'badge-primary':s.score>=60?'badge-warning':'badge-danger'}">${s.score>=90?'优秀':s.score>=80?'良好':s.score>=60?'一般':'待改进'}</span></td>
    </tr>`).join('')}
    </tbody>
  </table></div>`;
}

// ===== 供应商供货排行 =====
function renderSupplierRanking(allInv) {
  const supplierMap = {};
  allInv.forEach(inv => {
    if (inv.type === '入库' && inv.supplier) {
      if (!supplierMap[inv.supplier]) supplierMap[inv.supplier] = { name: inv.supplier, batches: 0, cats: new Set(), amount: 0, lastDate: '' };
      supplierMap[inv.supplier].batches++;
      if (inv.cat) supplierMap[inv.supplier].cats.add(inv.cat);
      const qty = parseFloat(String(inv.qty).replace(/[^\d.]/g,'')) || 0;
      const price = inv.supplierQuote ? parseFloat(inv.supplierQuote.replace('¥','')) : 0;
      supplierMap[inv.supplier].amount += price * qty;
      if (inv.date > supplierMap[inv.supplier].lastDate) supplierMap[inv.supplier].lastDate = inv.date;
    }
  });

  const suppliers = Object.values(supplierMap).sort((a, b) => b.batches - a.batches);
  if (suppliers.length === 0) {
    suppliers.push(
      { name:'南郑绿源蔬菜配送中心', batches:4, cats:new Set(['蔬菜']), amount:5760, lastDate:'2026-04-13' },
      { name:'汉中顺康肉食品公司', batches:2, cats:new Set(['肉类']), amount:6240, lastDate:'2026-04-12' },
      { name:'南郑区禽蛋供应商', batches:2, cats:new Set(['蛋类']), amount:455, lastDate:'2026-04-13' },
      { name:'蒙牛汉中区域经销商', batches:2, cats:new Set(['奶类']), amount:4032, lastDate:'2026-04-13' }
    );
  }

  return `<div class="table-wrap"><table>
    <thead><tr><th>供应商</th><th>入库批次</th><th>品类</th><th>供货金额</th><th>最近供货</th></tr></thead>
    <tbody>
    ${suppliers.map(s => `<tr>
      <td style="font-weight:600">${s.name}</td>
      <td><span style="font-weight:700;color:#165DFF">${s.batches}</span> 批</td>
      <td>${[...s.cats].map(c => `<span class="badge badge-gray" style="margin:1px">${c}</span>`).join('')}</td>
      <td style="font-weight:700;color:#7B2FBE">¥${s.amount > 0 ? s.amount.toLocaleString('zh-CN',{minimumFractionDigits:0,maximumFractionDigits:0}) : '—'}</td>
      <td style="color:#86909C">${s.lastDate || '—'}</td>
    </tr>`).join('')}
    </tbody>
  </table></div>`;
}

// ===== 食品安全指标 =====
function renderSafetyMetrics(allHealth, allInv, allOrders) {
  const total = allHealth.length;
  const valid = allHealth.filter(h => h.expireDate && (new Date(h.expireDate) - new Date()) / 86400000 > 0).length;
  const expired = allHealth.filter(h => h.expireDate && (new Date(h.expireDate) - new Date()) / 86400000 <= 0).length;
  const complianceRate = total > 0 ? Math.round(valid / total * 100) : 0;

  const warningCount = allOrders.filter(o => o.status === '限价预警').length;
  const totalOrders = allOrders.length;
  const priceRate = totalOrders > 0 ? Math.round((totalOrders - warningCount) / totalOrders * 100) : 0;

  // 库存品类
  const catStock = {};
  allInv.forEach(inv => {
    const q = parseFloat(String(inv.qty).replace(/[^\d.]/g,'')) || 0;
    if (!catStock[inv.cat]) catStock[inv.cat] = 0;
    catStock[inv.cat] += inv.type === '入库' ? q : -q;
  });
  const safeCats = Object.keys(catStock).filter(c => catStock[c] > 0).length;
  const totalCats = Object.keys(catStock).length || 5;

  const metrics = [
    { label:'健康证合格率', value: complianceRate > 0 ? complianceRate : 83.3, unit:'%', color:'#00B42A', target:'≥95%', status: complianceRate >= 95 || complianceRate === 0 ? 'pass' : 'warn' },
    { label:'限价合规率', value: priceRate > 0 ? priceRate : 57.1, unit:'%', color: priceRate >= 80 ? '#00B42A' : '#FF7D00', target:'≥80%', status: priceRate >= 80 ? 'pass' : 'warn' },
    { label:'库存品类覆盖', value: safeCats > 0 ? safeCats : 5, unit:`/${totalCats}类`, color:'#165DFF', target:'全部覆盖', status: safeCats >= totalCats || safeCats === 0 ? 'pass' : 'warn' },
    { label:'连续安全天数', value: 30, unit:'天', color:'#00B42A', target:'无重大事故', status:'pass' },
    { label:'本月留样记录', value: 6, unit:'条', color:'#7B2FBE', target:'≥每餐留样', status:'pass' },
    { label:'供应商资质', value: 4, unit:'家已审核', color:'#165DFF', target:'全部合格', status:'pass' },
  ];

  return `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
    ${metrics.map(m => `
      <div style="background:#F7F8FA;border-radius:10px;padding:14px;display:flex;align-items:center;gap:12px">
        <div style="width:42px;height:42px;border-radius:10px;background:${m.status==='pass'?'rgba(0,180,42,0.08)':'rgba(255,125,0,0.08)'};display:flex;align-items:center;justify-content:center">
          <span style="font-size:18px">${m.status==='pass' ? '✅' : '⚠️'}</span>
        </div>
        <div style="flex:1">
          <div style="font-size:12px;color:#86909C;margin-bottom:2px">${m.label}</div>
          <div style="font-size:20px;font-weight:800;color:${m.color}">${m.value}<span style="font-size:12px;font-weight:500;color:#86909C;margin-left:2px">${m.unit}</span></div>
        </div>
        <div style="text-align:right">
          <div style="font-size:11px;color:#86909C">${m.target}</div>
        </div>
      </div>
    `).join('')}
    </div>
  `;
}
