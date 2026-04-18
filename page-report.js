// ===== 数据分析报表（数据驱动版）=====
// 所有统计数据来源于 ordersData / invData / healthStaffData / expenseData 等全局数据，无需手动维护

// ========== 支出数据 ==========
var expenseData = [
  // 人工成本
  { id:'EXP-001', month:'2026-04', school:'城关小学', category:'人工成本', subCategory:'厨师工资', amount:18000, budget:20000, payer:'营养改善计划', date:'2026-04-01', note:'4月份厨师组4人工资', status:'已支付' },
  { id:'EXP-002', month:'2026-04', school:'城关小学', category:'人工成本', subCategory:'帮厨工资', amount:9600, budget:10000, payer:'学校自筹', date:'2026-04-01', note:'4月份帮厨3人工资', status:'已支付' },
  { id:'EXP-003', month:'2026-04', school:'城关小学', category:'人工成本', subCategory:'管理人员', amount:5000, budget:5000, payer:'学校自筹', date:'2026-04-01', note:'食堂管理员1人', status:'已支付' },
  { id:'EXP-004', month:'2026-04', school:'城关初中', category:'人工成本', subCategory:'厨师工资', amount:22000, budget:24000, payer:'营养改善计划', date:'2026-04-01', note:'4月份厨师组5人工资', status:'已支付' },
  { id:'EXP-005', month:'2026-04', school:'城关初中', category:'人工成本', subCategory:'帮厨工资', amount:12000, budget:12000, payer:'学校自筹', date:'2026-04-01', note:'4月份帮厨4人工资', status:'已支付' },
  { id:'EXP-006', month:'2026-04', school:'红寺坝镇中学', category:'人工成本', subCategory:'厨师工资', amount:14000, budget:16000, payer:'营养改善计划', date:'2026-04-01', note:'4月份厨师组3人工资', status:'已支付' },
  { id:'EXP-007', month:'2026-04', school:'红寺坝镇中学', category:'人工成本', subCategory:'帮厨工资', amount:8000, budget:8000, payer:'学校自筹', date:'2026-04-01', note:'4月份帮厨2人工资', status:'已支付' },
  { id:'EXP-008', month:'2026-04', school:'大河坎小学', category:'人工成本', subCategory:'厨师工资', amount:16000, budget:18000, payer:'营养改善计划', date:'2026-04-01', note:'4月份厨师组4人工资', status:'已支付' },
  { id:'EXP-009', month:'2026-04', school:'大河坎小学', category:'人工成本', subCategory:'帮厨工资', amount:8000, budget:8000, payer:'学校自筹', date:'2026-04-01', note:'4月份帮厨3人工资', status:'已支付' },
  { id:'EXP-010', month:'2026-04', school:'协税镇中心小学', category:'人工成本', subCategory:'厨师工资', amount:12000, budget:14000, payer:'营养改善计划', date:'2026-04-01', note:'4月份厨师组3人工资', status:'已支付' },
  { id:'EXP-011', month:'2026-04', school:'协税镇中心小学', category:'人工成本', subCategory:'帮厨工资', amount:6400, budget:7000, payer:'学校自筹', date:'2026-04-01', note:'4月份帮厨2人工资', status:'已支付' },
  // 水电能耗
  { id:'EXP-020', month:'2026-04', school:'城关小学', category:'水电能耗', subCategory:'水费', amount:1800, budget:2000, payer:'学校自筹', date:'2026-04-05', note:'3月水表用量结算', status:'已支付' },
  { id:'EXP-021', month:'2026-04', school:'城关小学', category:'水电能耗', subCategory:'电费', amount:3500, budget:4000, payer:'学校自筹', date:'2026-04-05', note:'3月电表用量结算', status:'已支付' },
  { id:'EXP-022', month:'2026-04', school:'城关小学', category:'水电能耗', subCategory:'燃气费', amount:4200, budget:4500, payer:'学校自筹', date:'2026-04-05', note:'3月天然气用量', status:'已支付' },
  { id:'EXP-023', month:'2026-04', school:'城关初中', category:'水电能耗', subCategory:'水费', amount:2400, budget:2500, payer:'学校自筹', date:'2026-04-05', note:'3月水表用量结算', status:'已支付' },
  { id:'EXP-024', month:'2026-04', school:'城关初中', category:'水电能耗', subCategory:'电费', amount:4800, budget:5000, payer:'学校自筹', date:'2026-04-05', note:'3月电表用量结算', status:'已支付' },
  { id:'EXP-025', month:'2026-04', school:'城关初中', category:'水电能耗', subCategory:'燃气费', amount:5500, budget:5500, payer:'学校自筹', date:'2026-04-05', note:'3月天然气用量', status:'已支付' },
  { id:'EXP-026', month:'2026-04', school:'红寺坝镇中学', category:'水电能耗', subCategory:'水费', amount:1200, budget:1500, payer:'学校自筹', date:'2026-04-05', note:'3月水表用量', status:'已支付' },
  { id:'EXP-027', month:'2026-04', school:'红寺坝镇中学', category:'水电能耗', subCategory:'电费', amount:2800, budget:3000, payer:'学校自筹', date:'2026-04-05', note:'3月电表用量', status:'已支付' },
  { id:'EXP-028', month:'2026-04', school:'红寺坝镇中学', category:'水电能耗', subCategory:'燃气费', amount:3200, budget:3500, payer:'学校自筹', date:'2026-04-05', note:'3月天然气用量', status:'已支付' },
  { id:'EXP-029', month:'2026-04', school:'大河坎小学', category:'水电能耗', subCategory:'水费', amount:1600, budget:1800, payer:'学校自筹', date:'2026-04-05', note:'3月水表用量', status:'已支付' },
  { id:'EXP-030', month:'2026-04', school:'大河坎小学', category:'水电能耗', subCategory:'电费', amount:3800, budget:4000, payer:'学校自筹', date:'2026-04-05', note:'3月电表用量', status:'已支付' },
  { id:'EXP-031', month:'2026-04', school:'大河坎小学', category:'水电能耗', subCategory:'燃气费', amount:4000, budget:4200, payer:'学校自筹', date:'2026-04-05', note:'3月天然气用量', status:'已支付' },
  { id:'EXP-032', month:'2026-04', school:'协税镇中心小学', category:'水电能耗', subCategory:'水费', amount:1000, budget:1200, payer:'学校自筹', date:'2026-04-05', note:'3月水表用量', status:'已支付' },
  { id:'EXP-033', month:'2026-04', school:'协税镇中心小学', category:'水电能耗', subCategory:'电费', amount:2200, budget:2500, payer:'学校自筹', date:'2026-04-05', note:'3月电表用量', status:'已支付' },
  { id:'EXP-034', month:'2026-04', school:'协税镇中心小学', category:'水电能耗', subCategory:'燃气费', amount:2600, budget:3000, payer:'学校自筹', date:'2026-04-05', note:'3月天然气用量', status:'已支付' },
  // 设备维护
  { id:'EXP-040', month:'2026-04', school:'城关小学', category:'设备维护', subCategory:'厨具维修', amount:800, budget:1500, payer:'学校自筹', date:'2026-04-10', note:'蒸柜密封条更换', status:'已支付' },
  { id:'EXP-041', month:'2026-04', school:'城关初中', category:'设备维护', subCategory:'设备更新', amount:3500, budget:4000, payer:'财政拨款', date:'2026-04-10', note:'新购置消毒柜1台', status:'已支付' },
  { id:'EXP-042', month:'2026-04', school:'大河坎小学', category:'设备维护', subCategory:'消毒设备', amount:1200, budget:1500, payer:'学校自筹', date:'2026-04-10', note:'紫外线灯管更换', status:'待支付' },
  // 清洁消毒
  { id:'EXP-050', month:'2026-04', school:'城关小学', category:'清洁消毒', subCategory:'消杀用品', amount:600, budget:800, payer:'学校自筹', date:'2026-04-08', note:'消毒液、洗洁精等', status:'已支付' },
  { id:'EXP-051', month:'2026-04', school:'城关小学', category:'清洁消毒', subCategory:'清洁用具', amount:350, budget:500, payer:'学校自筹', date:'2026-04-08', note:'抹布、手套、垃圾袋', status:'已支付' },
  { id:'EXP-052', month:'2026-04', school:'城关初中', category:'清洁消毒', subCategory:'消杀用品', amount:750, budget:1000, payer:'学校自筹', date:'2026-04-08', note:'消毒液、洗洁精等', status:'已支付' },
  { id:'EXP-053', month:'2026-04', school:'红寺坝镇中学', category:'清洁消毒', subCategory:'消杀用品', amount:500, budget:600, payer:'学校自筹', date:'2026-04-08', note:'消毒液、洗洁精', status:'已支付' },
  { id:'EXP-054', month:'2026-04', school:'大河坎小学', category:'清洁消毒', subCategory:'消杀用品', amount:650, budget:800, payer:'学校自筹', date:'2026-04-08', note:'消毒液、洗洁精等', status:'已支付' },
  { id:'EXP-055', month:'2026-04', school:'协税镇中心小学', category:'清洁消毒', subCategory:'消杀用品', amount:400, budget:500, payer:'学校自筹', date:'2026-04-08', note:'消毒液、洗洁精', status:'已支付' },
  // 其他运营
  { id:'EXP-060', month:'2026-04', school:'城关小学', category:'其他运营', subCategory:'运输费', amount:1200, budget:1500, payer:'学校自筹', date:'2026-04-12', note:'食材配送运输费', status:'待支付' },
  { id:'EXP-061', month:'2026-04', school:'城关初中', category:'其他运营', subCategory:'培训费', amount:800, budget:1000, payer:'财政拨款', date:'2026-04-15', note:'食品安全培训', status:'审批中' },
  { id:'EXP-062', month:'2026-04', school:'红寺坝镇中学', category:'其他运营', subCategory:'运输费', amount:600, budget:800, payer:'学校自筹', date:'2026-04-12', note:'食材配送运输费', status:'待支付' },

  // ========== 采购支出 ==========
  { id:'EXP-070', month:'2026-04', school:'城关小学', category:'采购支出', subCategory:'包装耗材', amount:2400, budget:3000, payer:'学校自筹', date:'2026-04-03', note:'餐盒、包装袋、保鲜膜等', status:'已支付' },
  { id:'EXP-071', month:'2026-04', school:'城关小学', category:'采购支出', subCategory:'配送费', amount:3500, budget:4000, payer:'学校自筹', date:'2026-04-03', note:'供应商统一配送费', status:'已支付' },
  { id:'EXP-072', month:'2026-04', school:'城关小学', category:'采购支出', subCategory:'检测费', amount:800, budget:1000, payer:'财政拨款', date:'2026-04-08', note:'食材农残检测费用', status:'已支付' },
  { id:'EXP-073', month:'2026-04', school:'城关小学', category:'采购支出', subCategory:'仓储费', amount:1500, budget:2000, payer:'学校自筹', date:'2026-04-10', note:'冷库租赁及维护', status:'已支付' },
  { id:'EXP-074', month:'2026-04', school:'城关初中', category:'采购支出', subCategory:'包装耗材', amount:3200, budget:3500, payer:'学校自筹', date:'2026-04-03', note:'餐盒、包装袋等', status:'已支付' },
  { id:'EXP-075', month:'2026-04', school:'城关初中', category:'采购支出', subCategory:'配送费', amount:4200, budget:4500, payer:'学校自筹', date:'2026-04-03', note:'供应商配送费', status:'已支付' },
  { id:'EXP-076', month:'2026-04', school:'城关初中', category:'采购支出', subCategory:'检测费', amount:1000, budget:1200, payer:'财政拨款', date:'2026-04-08', note:'食材检测', status:'已支付' },
  { id:'EXP-077', month:'2026-04', school:'红寺坝镇中学', category:'采购支出', subCategory:'包装耗材', amount:1800, budget:2000, payer:'学校自筹', date:'2026-04-03', note:'包装耗材', status:'已支付' },
  { id:'EXP-078', month:'2026-04', school:'红寺坝镇中学', category:'采购支出', subCategory:'配送费', amount:2500, budget:3000, payer:'学校自筹', date:'2026-04-03', note:'配送费用', status:'已支付' },
  { id:'EXP-079', month:'2026-04', school:'大河坎小学', category:'采购支出', subCategory:'包装耗材', amount:2000, budget:2500, payer:'学校自筹', date:'2026-04-03', note:'餐盒包装', status:'已支付' },
  { id:'EXP-080', month:'2026-04', school:'大河坎小学', category:'采购支出', subCategory:'配送费', amount:3000, budget:3500, payer:'学校自筹', date:'2026-04-03', note:'配送费用', status:'待支付' },
  { id:'EXP-081', month:'2026-04', school:'协税镇中心小学', category:'采购支出', subCategory:'包装耗材', amount:1500, budget:1800, payer:'学校自筹', date:'2026-04-03', note:'包装耗材', status:'已支付' },
  { id:'EXP-082', month:'2026-04', school:'协税镇中心小学', category:'采购支出', subCategory:'配送费', amount:2000, budget:2500, payer:'学校自筹', date:'2026-04-03', note:'配送费', status:'已支付' },
];

// 支出分类配置（与周期对账模块 reconExpenseCategories 保持一致）
var expenseCategories = [
  { name:'食材采购', icon:'🥬', color:'#00B42A', subs:['蔬菜','肉类','米面油','蛋奶','调味品'], auto:true },
  { name:'采购支出', icon:'🛒', color:'#F53F3F', subs:['包装耗材','配送费','检测费','仓储费','其他采购'], auto:false },
  { name:'人工成本', icon:'👨‍🍳', color:'#165DFF', subs:['厨师工资','帮厨工资','管理人员','临时工'], auto:false },
  { name:'水电能耗', icon:'⚡', color:'#FF7D00', subs:['水费','电费','燃气费'], auto:false },
  { name:'设备维护', icon:'🔧', color:'#7B2FBE', subs:['厨具维修','设备更新','消毒设备'], auto:false },
  { name:'清洁消毒', icon:'🧹', color:'#0FC6C2', subs:['消杀用品','清洁用具','餐具更换'], auto:false },
  { name:'其他运营', icon:'📦', color:'#86909C', subs:['运输费','培训费','杂项'], auto:false },
];

function renderReport() {
  const el = document.getElementById('page-report');
  el.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <div class="page-title">数据分析报表</div>
        <div class="page-subtitle">采购分析 · 支出管理 · 订单流程 · 出入库统计 · 食安合规 · 台账导出</div>
      </div>
      <div class="page-actions">
        <select class="filter-select" id="reportSchoolFilter" onchange="refreshReport()">
          <option value="">全部学校</option>
          <option>城关小学</option><option>城关初中</option><option>红寺坝镇中学</option><option>大河坎小学</option><option>协税镇中心小学</option>
        </select>
        <input class="filter-select" type="month" id="reportMonthFilter" value="2026-04" style="padding:8px 12px;border:1.5px solid #E5E6EB;border-radius:10px;font-size:13px" onchange="refreshReport()">
        <button class="btn btn-primary" onclick="exportReport()">📥 导出综合报表</button>
      </div>
    </div>

    <!-- 核心指标卡片 -->
    <div id="reportKPIs"></div>

    <!-- 图表 Tab 切换 -->
    <div class="tabs" style="margin-bottom:16px">
      <div class="tab-item active" onclick="switchReportChartTab('order',this)">📊 采购订单分析</div>
      <div class="tab-item" onclick="switchReportChartTab('expense',this)">💰 支出分析</div>
      <div class="tab-item" onclick="switchReportChartTab('cost',this)">📈 采购成本趋势</div>
      <div class="tab-item" onclick="switchReportChartTab('inv',this)">📦 出入库统计</div>
      <div class="tab-item" onclick="switchReportChartTab('supplier',this)">🏢 供应商分析</div>
    </div>
    <div id="reportChartArea" style="margin-bottom:16px"></div>

    <!-- 明细表格 -->
    <div class="grid-2" style="margin-bottom:16px">
      <div id="reportTableLeft"></div>
      <div id="reportTableRight"></div>
    </div>

    <!-- 台账导出 -->
    <div id="reportExportArea"></div>
  `;

  refreshReport();
}

// ========== 数据聚合 ==========
function getFilteredOrders() {
  const school = (document.getElementById('reportSchoolFilter') || {}).value || '';
  const month = (document.getElementById('reportMonthFilter') || {}).value || '2026-04';
  let orders = typeof ordersData !== 'undefined' ? [...ordersData] : [];
  if (school) orders = orders.filter(o => o.school === school);
  if (month) orders = orders.filter(o => o.createdAt && o.createdAt.startsWith(month));
  return orders;
}

function getFilteredInv() {
  const school = ''; // 出入库暂无学校字段
  const month = (document.getElementById('reportMonthFilter') || {}).value || '2026-04';
  let inv = typeof invData !== 'undefined' ? [...invData] : [];
  if (month) inv = inv.filter(r => r.date && r.date.startsWith(month));
  return inv;
}

function getHealthStats() {
  if (typeof healthStaffData === 'undefined') return { total:0, valid:0, expiring:0, expired:0 };
  const total = healthStaffData.length;
  let expiring = 0, expired = 0;
  healthStaffData.forEach(s => {
    const st = getHealthStatus(s.expire);
    if (st.text === '已过期') expired++;
    else if (st.text === '即将到期') expiring++;
  });
  return { total, valid: total - expiring - expired, expiring, expired };
}

// 支出数据筛选
function getFilteredExpenses() {
  const school = (document.getElementById('reportSchoolFilter') || {}).value || '';
  const month = (document.getElementById('reportMonthFilter') || {}).value || '2026-04';
  let expenses = [...expenseData];
  if (school) expenses = expenses.filter(e => e.school === school);
  if (month) expenses = expenses.filter(e => e.month === month);
  return expenses;
}

// 从入库记录计算食材采购支出（按学校+品类）
function calcFoodExpense(invRecords) {
  const result = [];
  invRecords.filter(r => r.type === '入库' && r.supplierQuote).forEach(r => {
    const unitMatch = r.supplierQuote.match(/[\d.]+/);
    const qtyMatch = r.qty.match(/[\d.]+/);
    if (unitMatch && qtyMatch) {
      const amount = parseFloat(unitMatch[0]) * parseFloat(qtyMatch[0]);
      result.push({
        month: r.date ? r.date.substring(0, 7) : '',
        school: r.school || '未分配',
        category: '食材采购',
        subCategory: r.cat || '其他',
        amount: amount,
        budget: 0,
        payer: '营养改善计划',
        date: r.date,
        note: r.itemName || '',
        status: '已支付'
      });
    }
  });
  return result;
}

// 合并食材采购+运营支出
function getAllExpenses(invRecords) {
  const food = calcFoodExpense(invRecords);
  return [...food, ...getFilteredExpenses()];
}

// ========== KPI 卡片 ==========
function renderKPIs(orders, inv, health) {
  // 采购相关
  const totalOrders = orders.length;
  const completedOrders = orders.filter(o => o.status === '已配送').length;
  const inProgressOrders = orders.filter(o => !['已配送','已驳回'].includes(o.status)).length;
  const warningOrders = orders.filter(o => o.status === '限价预警').length;

  // 出入库
  const inCount = inv.filter(r => r.type === '入库').length;
  const outCount = inv.filter(r => r.type === '出库').length;

  // 供应商（从入库记录提取）
  const suppliers = [...new Set(inv.filter(r => r.supplier).map(r => r.supplier))];
  const supplierCount = suppliers.length;

  return `
    <div class="stats-grid" style="grid-template-columns:repeat(6,1fr);margin-bottom:16px">
      <div class="stat-card" style="border-top:3px solid #165DFF">
        <div class="stat-card-icon" style="background:#E8EFFF">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="#165DFF"><path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zM6 20V4h7v5h5v11H6z"/></svg>
        </div>
        <div class="stat-card-value" style="color:#165DFF">${totalOrders}</div>
        <div class="stat-card-label">采购订单总数</div>
      </div>
      <div class="stat-card" style="border-top:3px solid #00B42A">
        <div class="stat-card-icon" style="background:#E8F8ED">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="#00B42A"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
        </div>
        <div class="stat-card-value" style="color:#00B42A">${completedOrders}</div>
        <div class="stat-card-label">已完成订单</div>
      </div>
      <div class="stat-card" style="border-top:3px solid #FF7D00">
        <div class="stat-card-icon" style="background:#FFF3E8">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="#FF7D00"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
        </div>
        <div class="stat-card-value" style="color:#FF7D00">${inProgressOrders}</div>
        <div class="stat-card-label">进行中订单</div>
      </div>
      <div class="stat-card" style="border-top:3px solid #F53F3F">
        <div class="stat-card-icon" style="background:#FFECE8">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="#F53F3F"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg>
        </div>
        <div class="stat-card-value" style="color:#F53F3F">${warningOrders}</div>
        <div class="stat-card-label">限价预警订单</div>
      </div>
      <div class="stat-card" style="border-top:3px solid #7B2FBE">
        <div class="stat-card-icon" style="background:#F2E8FF">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="#7B2FBE"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/></svg>
        </div>
        <div class="stat-card-value" style="color:#7B2FBE">${inCount}</div>
        <div class="stat-card-label">入库记录</div>
        <div class="stat-card-trend" style="color:#86909C;font-size:11px">出库 ${outCount} 条</div>
      </div>
      <div class="stat-card" style="border-top:3px solid #165DFF">
        <div class="stat-card-icon" style="background:#E8EFFF">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="#165DFF"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
        </div>
        <div class="stat-card-value" style="color:#165DFF">${supplierCount}</div>
        <div class="stat-card-label">活跃供应商</div>
      </div>
    </div>

    <!-- 第二行：食安 + 采购额 -->
    <div class="stats-grid" style="grid-template-columns:repeat(4,1fr);margin-bottom:16px">
      <div class="stat-card" style="border-top:3px solid #00B42A">
        <div class="stat-card-icon" style="background:#E8F8ED">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="#00B42A"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/></svg>
        </div>
        <div class="stat-card-value" style="color:#00B42A">${health.valid}</div>
        <div class="stat-card-label">健康证有效人数</div>
        ${health.expiring > 0 ? `<div class="stat-card-trend trend-down">⚠️ ${health.expiring}人即将到期</div>` : ''}
      </div>
      <div class="stat-card" style="border-top:3px solid ${health.expired > 0 ? '#F53F3F' : '#00B42A'}">
        <div class="stat-card-icon" style="background:${health.expired > 0 ? '#FFECE8' : '#E8F8ED'}">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="${health.expired > 0 ? '#F53F3F' : '#00B42A'}"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
        </div>
        <div class="stat-card-value" style="color:${health.expired > 0 ? '#F53F3F' : '#00B42A'}">${health.expired}</div>
        <div class="stat-card-label">健康证已过期</div>
        <div class="stat-card-trend" style="color:#86909C;font-size:11px">共 ${health.total} 人持证</div>
      </div>
      <div class="stat-card" style="border-top:3px solid #165DFF">
        <div class="stat-card-icon" style="background:#E8EFFF">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="#165DFF"><path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"/></svg>
        </div>
        <div class="stat-card-value" style="color:#165DFF">¥${calcTotalPurchaseAmount(inv)}</div>
        <div class="stat-card-label">本月采购入库额</div>
      </div>
      <div class="stat-card" style="border-top:3px solid #00B42A">
        <div class="stat-card-icon" style="background:#E8F8ED">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="#00B42A"><path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z"/></svg>
        </div>
        <div class="stat-card-value" style="color:#00B42A">${warningOrders === 0 ? '100%' : Math.round((1 - warningOrders/Math.max(totalOrders,1))*100) + '%'}</div>
        <div class="stat-card-label">限价合规率</div>
        <div class="stat-card-trend" style="color:#86909C;font-size:11px">超限 ${warningOrders} 单 / 总 ${totalOrders} 单</div>
      </div>
    </div>
  `;
}

function calcTotalPurchaseAmount(invRecords) {
  // 从入库记录推算采购金额
  let total = 0;
  invRecords.filter(r => r.type === '入库' && r.supplierQuote).forEach(r => {
    const match = r.supplierQuote.match(/[\d.]+/);
    if (match) {
      const unitPrice = parseFloat(match[0]);
      const qtyMatch = r.qty.match(/[\d.]+/);
      if (qtyMatch) total += unitPrice * parseFloat(qtyMatch[0]);
    }
  });
  return total >= 10000 ? (total/10000).toFixed(1) + '万' : total.toLocaleString();
}

// ========== 图表 ==========
let currentReportChartTab = 'order';

function switchReportChartTab(tab, el) {
  document.querySelectorAll('#reportChartArea').forEach(() => {});
  currentReportChartTab = tab;
  el.parentElement.querySelectorAll('.tab-item').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  renderReportCharts();
}

function renderReportCharts() {
  const area = document.getElementById('reportChartArea');
  if (!area) return;
  const orders = getFilteredOrders();
  const inv = getFilteredInv();

  if (currentReportChartTab === 'order') {
    renderOrderAnalysisChart(area, orders);
  } else if (currentReportChartTab === 'expense') {
    renderExpenseAnalysisChart(area, inv);
  } else if (currentReportChartTab === 'cost') {
    renderCostTrendChart(area, inv);
  } else if (currentReportChartTab === 'inv') {
    renderInvChart(area, inv);
  } else if (currentReportChartTab === 'supplier') {
    renderSupplierChart(area, inv);
  }
}

function renderOrderAnalysisChart(area, orders) {
  // 订单状态分布饼图 + 各学校订单数量柱状图
  const statusMap = {};
  const schoolMap = {};
  const catMap = {};
  orders.forEach(o => {
    statusMap[o.status] = (statusMap[o.status] || 0) + 1;
    schoolMap[o.school] = (schoolMap[o.school] || 0) + 1;
    catMap[o.cat] = (catMap[o.cat] || 0) + 1;
  });

  const statusColors = { '待报价':'#C9CDD4', '报价中':'#165DFF', '限价预警':'#F53F3F', '已确认':'#00B42A', '配送中':'#FF7D00', '已配送':'#7B2FBE', '已驳回':'#86909C' };
  const catColors = { '蔬菜':'#00B42A', '肉类':'#F53F3F', '米面油':'#FF7D00', '蛋类':'#FFCD00', '奶类':'#7B2FBE' };

  area.innerHTML = `
    <div class="grid-2">
      <div class="card">
        <div class="card-header"><div class="card-title">📊 订单状态分布</div></div>
        <div class="chart-container" style="height:280px"><canvas id="reportOrderStatusChart"></canvas></div>
      </div>
      <div class="card">
        <div class="card-header"><div class="card-title">🏫 各学校采购订单数</div></div>
        <div class="chart-container" style="height:280px"><canvas id="reportSchoolOrderChart"></canvas></div>
      </div>
    </div>
    <div class="card" style="margin-top:16px">
      <div class="card-header"><div class="card-title">📦 采购品类分布</div></div>
      <div class="chart-container" style="height:240px"><canvas id="reportCatChart"></canvas></div>
    </div>
  `;

  setTimeout(() => {
    const sLabels = Object.keys(statusMap);
    const sData = Object.values(statusMap);
    const sColors = sLabels.map(l => statusColors[l] || '#C9CDD4');
    renderChart('reportOrderStatusChart', {
      type: 'doughnut',
      data: { labels: sLabels, datasets: [{ data: sData, backgroundColor: sColors, borderWidth: 2, borderColor: '#fff' }] },
      options: { responsive:true, maintainAspectRatio:false, plugins:{ legend:{ position:'right', labels:{ font:{size:12}, padding:12 } } } }
    });

    const schLabels = Object.keys(schoolMap);
    const schData = Object.values(schoolMap);
    renderChart('reportSchoolOrderChart', {
      type: 'bar',
      data: { labels: schLabels.map(l => l.replace(/小学|初中|中学|中心小学/g,'').substring(0,4)), datasets: [{ label:'订单数', data:schData, backgroundColor:'rgba(22,93,255,0.8)', borderRadius:6 }] },
      options: { responsive:true, maintainAspectRatio:false, plugins:{ legend:{ display:false } }, scales:{ x:{grid:{display:false}}, y:{grid:{color:'#F2F3F5'}, beginAtZero:true, ticks:{stepSize:1}} } }
    });

    const cLabels = Object.keys(catMap);
    const cData = Object.values(catMap);
    const cColors = cLabels.map(l => catColors[l] || '#165DFF');
    renderChart('reportCatChart', {
      type: 'bar',
      data: { labels: cLabels, datasets: [{ label:'订单数', data:cData, backgroundColor:cColors, borderRadius:6 }] },
      options: { responsive:true, maintainAspectRatio:false, indexAxis:'y', plugins:{ legend:{ display:false } }, scales:{ y:{grid:{display:false}}, x:{grid:{color:'#F2F3F5'}, beginAtZero:true, ticks:{stepSize:1}} } }
    });
  }, 100);
}

function renderCostTrendChart(area, inv) {
  // 按日期汇总入库金额趋势
  const dailyCost = {};
  const dailyLimit = {};
  inv.filter(r => r.type === '入库' && r.supplierQuote).forEach(r => {
    const unitMatch = r.supplierQuote.match(/[\d.]+/);
    const qtyMatch = r.qty.match(/[\d.]+/);
    if (unitMatch && qtyMatch) {
      const cost = parseFloat(unitMatch[0]) * parseFloat(qtyMatch[0]);
      dailyCost[r.date] = (dailyCost[r.date] || 0) + cost;
    }
  });

  const dates = Object.keys(dailyCost).sort();
  const costs = dates.map(d => dailyCost[d]);
  const limitLine = dates.map(() => Math.max(...costs, 1) * 1.2); // 模拟预算线

  area.innerHTML = `
    <div class="card">
      <div class="card-header">
        <div class="card-title">💰 采购入库日成本趋势</div>
        <div style="display:flex;gap:12px;font-size:12px;color:#86909C">
          <span>📊 数据来源：出入库记录（采购入库）</span>
        </div>
      </div>
      <div class="chart-container" style="height:300px"><canvas id="reportCostTrendChart"></canvas></div>
    </div>
    <div class="grid-2" style="margin-top:16px">
      <div class="card">
        <div class="card-header"><div class="card-title">📋 各品类采购金额</div></div>
        <div class="chart-container" style="height:260px"><canvas id="reportCatCostChart"></canvas></div>
      </div>
      <div class="card">
        <div class="card-header"><div class="card-title">🏢 各供应商供货金额</div></div>
        <div class="chart-container" style="height:260px"><canvas id="reportSupplierCostChart"></canvas></div>
      </div>
    </div>
  `;

  setTimeout(() => {
    renderChart('reportCostTrendChart', {
      type: 'line',
      data: {
        labels: dates.map(d => d.substring(5)),
        datasets: [
          { label:'采购入库额', data:costs, borderColor:'#165DFF', backgroundColor:'rgba(22,93,255,0.08)', tension:0.4, fill:true, pointBackgroundColor:'#165DFF', pointRadius:5 },
          { label:'预算参考线', data:limitLine, borderColor:'#F53F3F', borderDash:[5,5], tension:0, fill:false, pointRadius:0 }
        ]
      },
      options: { responsive:true, maintainAspectRatio:false, plugins:{ legend:{ labels:{font:{size:12}} } }, scales:{ x:{grid:{display:false}}, y:{grid:{color:'#F2F3F5'}, beginAtZero:true, ticks:{callback:v=>'¥'+v.toLocaleString()}} } }
    });

    // 品类金额
    const catCost = {};
    inv.filter(r => r.type === '入库' && r.supplierQuote && r.cat).forEach(r => {
      const um = r.supplierQuote.match(/[\d.]+/);
      const qm = r.qty.match(/[\d.]+/);
      if (um && qm) catCost[r.cat] = (catCost[r.cat]||0) + parseFloat(um[0]) * parseFloat(qm[0]);
    });
    const catColors = { '蔬菜':'#00B42A', '肉类':'#F53F3F', '米面油':'#FF7D00', '蛋类':'#FFCD00', '奶类':'#7B2FBE' };
    renderChart('reportCatCostChart', {
      type: 'doughnut',
      data: { labels:Object.keys(catCost), datasets:[{data:Object.values(catCost), backgroundColor:Object.keys(catCost).map(c=>catColors[c]||'#165DFF'), borderWidth:2, borderColor:'#fff'}] },
      options: { responsive:true, maintainAspectRatio:false, plugins:{ legend:{position:'right', labels:{font:{size:12},padding:10}} } }
    });

    // 供应商金额
    const supCost = {};
    inv.filter(r => r.type === '入库' && r.supplierQuote && r.supplier).forEach(r => {
      const um = r.supplierQuote.match(/[\d.]+/);
      const qm = r.qty.match(/[\d.]+/);
      if (um && qm) supCost[r.supplier] = (supCost[r.supplier]||0) + parseFloat(um[0]) * parseFloat(qm[0]);
    });
    const supLabels = Object.keys(supCost).map(s => s.length > 8 ? s.substring(0,8)+'...' : s);
    renderChart('reportSupplierCostChart', {
      type: 'bar',
      data: { labels:supLabels, datasets:[{label:'供货金额', data:Object.values(supCost), backgroundColor:'rgba(123,47,190,0.75)', borderRadius:6}] },
      options: { responsive:true, maintainAspectRatio:false, indexAxis:'y', plugins:{legend:{display:false}}, scales:{y:{grid:{display:false},ticks:{font:{size:11}}}, x:{grid:{color:'#F2F3F5'},beginAtZero:true, ticks:{callback:v=>v>=10000?(v/10000)+'万':v.toLocaleString()}}} }
    });
  }, 100);
}

function renderInvChart(area, inv) {
  const inRecords = inv.filter(r => r.type === '入库');
  const outRecords = inv.filter(r => r.type === '出库');
  const supplementRecords = inv.filter(r => r.supplement);
  const scaleRecords = inv.filter(r => r.scale);

  // 按日期分组
  const dailyIn = {}, dailyOut = {};
  inv.forEach(r => {
    if (r.type === '入库') dailyIn[r.date] = (dailyIn[r.date]||0) + 1;
    else dailyOut[r.date] = (dailyOut[r.date]||0) + 1;
  });
  const dates = [...new Set([...Object.keys(dailyIn), ...Object.keys(dailyOut)])].sort();

  // 按品类分组
  const catIn = {}, catOut = {};
  inv.forEach(r => {
    if (r.cat) {
      if (r.type === '入库') catIn[r.cat] = (catIn[r.cat]||0) + 1;
      else catOut[r.cat] = (catOut[r.cat]||0) + 1;
    }
  });

  area.innerHTML = `
    <div class="card">
      <div class="card-header"><div class="card-title">📦 每日出入库记录数</div></div>
      <div class="chart-container" style="height:300px"><canvas id="reportInvDailyChart"></canvas></div>
    </div>
    <div class="grid-2" style="margin-top:16px">
      <div class="card">
        <div class="card-header"><div class="card-title">📥 各品类入库次数</div></div>
        <div class="chart-container" style="height:260px"><canvas id="reportInvCatInChart"></canvas></div>
      </div>
      <div class="card">
        <div class="card-header"><div class="card-title">📤 各品类出库次数</div></div>
        <div class="chart-container" style="height:260px"><canvas id="reportInvCatOutChart"></canvas></div>
      </div>
    </div>
    <div class="grid-3" style="margin-top:16px">
      <div class="card" style="text-align:center;padding:20px">
        <div style="font-size:13px;color:#86909C;margin-bottom:8px">过秤记录</div>
        <div style="font-size:28px;font-weight:800;color:#165DFF">${scaleRecords.length}</div>
        <div style="font-size:12px;color:#86909C;margin-top:4px">⚖️ 电子秤自动录入</div>
      </div>
      <div class="card" style="text-align:center;padding:20px">
        <div style="font-size:13px;color:#86909C;margin-bottom:8px">手动补录</div>
        <div style="font-size:28px;font-weight:800;color:#FF7D00">${supplementRecords.length}</div>
        <div style="font-size:12px;color:#86909C;margin-top:4px">📝 后补入库/出库</div>
      </div>
      <div class="card" style="text-align:center;padding:20px">
        <div style="font-size:13px;color:#86909C;margin-bottom:8px">采购入库占比</div>
        <div style="font-size:28px;font-weight:800;color:#00B42A">${inv.length>0?Math.round(inRecords.length/inv.length*100):0}%</div>
        <div style="font-size:12px;color:#86909C;margin-top:4px">📦 关联采购订单</div>
      </div>
    </div>
  `;

  setTimeout(() => {
    const catColors = { '蔬菜':'#00B42A', '肉类':'#F53F3F', '米面油':'#FF7D00', '蛋类':'#FFCD00', '奶类':'#7B2FBE' };

    renderChart('reportInvDailyChart', {
      type: 'bar',
      data: {
        labels: dates.map(d => d.substring(5)),
        datasets: [
          { label:'入库', data:dates.map(d=>dailyIn[d]||0), backgroundColor:'rgba(0,180,42,0.75)', borderRadius:4 },
          { label:'出库', data:dates.map(d=>dailyOut[d]||0), backgroundColor:'rgba(255,125,0,0.75)', borderRadius:4 }
        ]
      },
      options: { responsive:true, maintainAspectRatio:false, plugins:{legend:{labels:{font:{size:12}}}}, scales:{x:{grid:{display:false}},y:{grid:{color:'#F2F3F5'},beginAtZero:true,ticks:{stepSize:1}}} }
    });

    renderChart('reportInvCatInChart', {
      type: 'doughnut',
      data: { labels:Object.keys(catIn), datasets:[{data:Object.values(catIn), backgroundColor:Object.keys(catIn).map(c=>catColors[c]||'#165DFF'), borderWidth:2, borderColor:'#fff'}] },
      options: { responsive:true, maintainAspectRatio:false, plugins:{legend:{position:'bottom',labels:{font:{size:11},padding:8}}} }
    });

    renderChart('reportInvCatOutChart', {
      type: 'doughnut',
      data: { labels:Object.keys(catOut), datasets:[{data:Object.values(catOut), backgroundColor:Object.keys(catOut).map(c=>catColors[c]||'#165DFF'), borderWidth:2, borderColor:'#fff'}] },
      options: { responsive:true, maintainAspectRatio:false, plugins:{legend:{position:'bottom',labels:{font:{size:11},padding:8}}} }
    });
  }, 100);
}

function renderSupplierChart(area, inv) {
  const inRecords = inv.filter(r => r.type === '入库' && r.supplier);

  // 供应商统计
  const supStats = {};
  inRecords.forEach(r => {
    if (!supStats[r.supplier]) supStats[r.supplier] = { name:r.supplier, orders:new Set(), items:[], totalQty:0 };
    if (r.orderId) supStats[r.supplier].orders.add(r.orderId);
    supStats[r.supplier].items.push(r);
    const qm = r.qty.match(/[\d.]+/);
    if (qm) supStats[r.supplier].totalQty += parseFloat(qm[0]);
  });

  // 供应商订单数柱状图
  const supNames = Object.keys(supStats).map(s => s.length > 10 ? s.substring(0,10)+'...' : s);
  const supOrderCounts = Object.values(supStats).map(s => s.orders.size);
  const supItemCounts = Object.values(supStats).map(s => s.items.length);

  area.innerHTML = `
    <div class="card">
      <div class="card-header"><div class="card-title">🏢 供应商供货统计</div></div>
      <div class="chart-container" style="height:300px"><canvas id="reportSupplierBarChart"></canvas></div>
    </div>
    <div class="card" style="margin-top:16px">
      <div class="card-header"><div class="card-title">📋 供应商供货明细</div></div>
      <div class="table-wrap"><table>
        <thead><tr><th>供应商</th><th>关联订单数</th><th>入库批次</th><th>入库总量</th><th>食材品类</th><th>最新入库日</th></tr></thead>
        <tbody>
          ${Object.values(supStats).map(s => {
            const cats = [...new Set(s.items.map(i=>i.cat))];
            const lastDate = s.items.map(i=>i.date).sort().pop();
            return `<tr>
              <td style="font-weight:600">${s.name}</td>
              <td><span style="font-weight:700;color:#165DFF">${s.orders.size}</span></td>
              <td>${s.items.length}</td>
              <td style="font-weight:600">${s.totalQty}</td>
              <td>${cats.map(c=>'<span class="badge badge-gray" style="margin:2px">'+c+'</span>').join('')}</td>
              <td style="color:#86909C">${lastDate||'—'}</td>
            </tr>`;
          }).join('')}
          ${Object.values(supStats).length === 0 ? '<tr><td colspan="6" style="text-align:center;padding:30px;color:#86909C">暂无供应商供货数据</td></tr>' : ''}
        </tbody>
      </table></div>
    </div>
  `;

  setTimeout(() => {
    renderChart('reportSupplierBarChart', {
      type: 'bar',
      data: {
        labels: supNames,
        datasets: [
          { label:'关联订单数', data:supOrderCounts, backgroundColor:'rgba(22,93,255,0.8)', borderRadius:6 },
          { label:'入库批次', data:supItemCounts, backgroundColor:'rgba(0,180,42,0.7)', borderRadius:6 }
        ]
      },
      options: { responsive:true, maintainAspectRatio:false, plugins:{legend:{labels:{font:{size:12}}}}, scales:{x:{grid:{display:false},ticks:{font:{size:11}}}, y:{grid:{color:'#F2F3F5'},beginAtZero:true,ticks:{stepSize:1}}} }
    });
  }, 100);
}

// ========== 支出分析图表 ==========
function renderExpenseAnalysisChart(area, inv) {
  const allExp = getAllExpenses(inv);
  const month = (document.getElementById('reportMonthFilter') || {}).value || '2026-04';
  const monthExp = allExp.filter(e => e.month === month);

  // 按大类汇总
  const catSum = {};
  const catBudget = {};
  monthExp.forEach(e => {
    catSum[e.category] = (catSum[e.category] || 0) + e.amount;
    catBudget[e.category] = (catBudget[e.category] || 0) + e.budget;
  });

  // 食材/运营分开
  const foodTotal = catSum['食材采购'] || 0;
  const opsTotal = Object.entries(catSum).filter(([k]) => k !== '食材采购').reduce((s, [, v]) => s + v, 0);
  const totalExpense = foodTotal + opsTotal;
  const totalBudget = Object.values(catBudget).reduce((s, v) => s + v, 0);

  // 按学校汇总
  const schoolSum = {};
  monthExp.forEach(e => {
    schoolSum[e.school] = (schoolSum[e.school] || 0) + e.amount;
  });

  // 按子类汇总
  const subSum = {};
  monthExp.forEach(e => {
    const key = e.subCategory || e.category;
    subSum[key] = (subSum[key] || 0) + e.amount;
  });
  const sortedSubs = Object.entries(subSum).sort((a, b) => b[1] - a[1]);

  const catColorMap = {};
  expenseCategories.forEach(c => { catColorMap[c.name] = c.color; });

  area.innerHTML = `
    <!-- 支出 KPI 卡片 -->
    <div class="stats-grid" style="grid-template-columns:repeat(4,1fr);margin-bottom:16px">
      <div class="stat-card" style="border-top:3px solid #F53F3F">
        <div class="stat-card-icon" style="background:#FFECE8">
          <span style="font-size:20px">💵</span>
        </div>
        <div class="stat-card-value" style="color:#F53F3F">¥${totalExpense >= 10000 ? (totalExpense / 10000).toFixed(1) + '万' : totalExpense.toLocaleString()}</div>
        <div class="stat-card-label">本月总支出</div>
        <div class="stat-card-trend" style="color:#86909C;font-size:11px">预算 ¥${totalBudget >= 10000 ? (totalBudget / 10000).toFixed(1) + '万' : totalBudget.toLocaleString()}</div>
      </div>
      <div class="stat-card" style="border-top:3px solid #00B42A">
        <div class="stat-card-icon" style="background:#E8F8ED">
          <span style="font-size:20px">🥬</span>
        </div>
        <div class="stat-card-value" style="color:#00B42A">${totalExpense > 0 ? Math.round(foodTotal / totalExpense * 100) : 0}%</div>
        <div class="stat-card-label">食材采购占比</div>
        <div class="stat-card-trend" style="color:#86909C;font-size:11px">¥${foodTotal >= 10000 ? (foodTotal / 10000).toFixed(1) + '万' : foodTotal.toLocaleString()}</div>
      </div>
      <div class="stat-card" style="border-top:3px solid #FF7D00">
        <div class="stat-card-icon" style="background:#FFF3E8">
          <span style="font-size:20px">⚡</span>
        </div>
        <div class="stat-card-value" style="color:#FF7D00">${totalExpense > 0 ? Math.round(opsTotal / totalExpense * 100) : 0}%</div>
        <div class="stat-card-label">运营支出占比</div>
        <div class="stat-card-trend" style="color:#86909C;font-size:11px">¥${opsTotal >= 10000 ? (opsTotal / 10000).toFixed(1) + '万' : opsTotal.toLocaleString()}</div>
      </div>
      <div class="stat-card" style="border-top:3px solid ${totalBudget > 0 && totalExpense > totalBudget ? '#F53F3F' : '#165DFF'}">
        <div class="stat-card-icon" style="background:${totalBudget > 0 && totalExpense > totalBudget ? '#FFECE8' : '#E8EFFF'}">
          <span style="font-size:20px">📊</span>
        </div>
        <div class="stat-card-value" style="color:${totalBudget > 0 && totalExpense > totalBudget ? '#F53F3F' : '#165DFF'}">${totalBudget > 0 ? Math.round(totalExpense / totalBudget * 100) : 0}%</div>
        <div class="stat-card-label">预算执行率</div>
        <div class="stat-card-trend" style="color:#86909C;font-size:11px">${totalBudget > 0 && totalExpense > totalBudget ? '⚠️ 超支 ¥' + (totalExpense - totalBudget).toLocaleString() : '剩余 ¥' + (totalBudget - totalExpense).toLocaleString()}</div>
      </div>
    </div>

    <!-- 支出结构饼图 + 学校对比柱状图 -->
    <div class="grid-2">
      <div class="card">
        <div class="card-header"><div class="card-title">🥧 支出结构分布</div></div>
        <div class="chart-container" style="height:280px"><canvas id="reportExpenseStructChart"></canvas></div>
      </div>
      <div class="card">
        <div class="card-header"><div class="card-title">🏫 各学校支出对比</div></div>
        <div class="chart-container" style="height:280px"><canvas id="reportExpenseSchoolChart"></canvas></div>
      </div>
    </div>

    <!-- 子类排名 -->
    <div class="card" style="margin-top:16px">
      <div class="card-header">
        <div class="card-title">📋 支出子类排名（TOP ${Math.min(sortedSubs.length, 10)}）</div>
      </div>
      <div class="chart-container" style="height:${Math.max(300, sortedSubs.length * 32)}px"><canvas id="reportExpenseSubChart"></canvas></div>
    </div>

    <!-- 支出明细表格 -->
    <div class="card" style="margin-top:16px">
      <div class="card-header">
        <div class="card-title">📝 支出明细（食材自动 + 运营手动）</div>
        <div style="display:flex;gap:8px;align-items:center">
          <select class="filter-select" id="expenseCatFilter" onchange="refreshExpenseTable()" style="padding:5px 10px;font-size:12px">
            <option value="">全部类别</option>
            <option value="食材采购">🥬 食材采购（系统自动）</option>
            ${expenseCategories.filter(c => !c.auto).map(c => '<option value="' + c.name + '">' + c.icon + ' ' + c.name + '</option>').join('')}
          </select>
          <button class="btn btn-sm btn-ghost" onclick="showBudgetConfig()">⚙️ 预算配置</button>
          <button class="btn btn-sm btn-primary" onclick="showAddExpense()">+ 新增支出</button>
        </div>
      </div>
      <div class="table-wrap"><table>
        <thead><tr>
          <th>月份</th><th>学校</th><th>支出类别</th><th>子类</th><th>金额(元)</th><th>预算(元)</th><th>执行率</th><th>经费来源</th><th>状态</th><th>操作</th>
        </tr></thead>
        <tbody id="expenseTableBody"></tbody>
        <tfoot id="expenseTableFoot"></tfoot>
      </table></div>
    </div>
  `;

  setTimeout(() => {
    // 支出结构饼图
    const structLabels = Object.keys(catSum);
    const structData = Object.values(catSum);
    const structColors = structLabels.map(l => catColorMap[l] || '#C9CDD4');
    renderChart('reportExpenseStructChart', {
      type: 'doughnut',
      data: { labels: structLabels.map((l, i) => expenseCategories.find(c => c.name === l)?.icon + ' ' + l), datasets: [{ data: structData, backgroundColor: structColors, borderWidth: 2, borderColor: '#fff' }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'right', labels: { font: { size: 12 }, padding: 12 } } } }
    });

    // 学校支出柱状图
    const schLabels = Object.keys(schoolSum).map(s => s.length > 6 ? s.replace(/小学|初中|中学|中心小学/g, '').substring(0, 4) : s);
    const schData = Object.values(schoolSum);
    renderChart('reportExpenseSchoolChart', {
      type: 'bar',
      data: { labels: schLabels, datasets: [{ label: '支出金额', data: schData, backgroundColor: 'rgba(22,93,255,0.8)', borderRadius: 6 }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false } }, y: { grid: { color: '#F2F3F5' }, beginAtZero: true, ticks: { callback: v => v >= 10000 ? (v / 10000) + '万' : v.toLocaleString() } } } }
    });

    // 子类排名横向柱状图
    const topSubs = sortedSubs.slice(0, 10);
    renderChart('reportExpenseSubChart', {
      type: 'bar',
      data: { labels: topSubs.map(([k]) => k), datasets: [{ label: '支出金额', data: topSubs.map(([, v]) => v), backgroundColor: topSubs.map(([k]) => {
        const cat = expenseCategories.find(c => c.subs && c.subs.includes(k));
        return cat ? cat.color + 'CC' : '#86909CCC';
      }), borderRadius: 6 }] },
      options: { responsive: true, maintainAspectRatio: false, indexAxis: 'y', plugins: { legend: { display: false } }, scales: { y: { grid: { display: false }, ticks: { font: { size: 12 } } }, x: { grid: { color: '#F2F3F5' }, beginAtZero: true, ticks: { callback: v => '¥' + v.toLocaleString() } } } }
    });

    // 渲染支出明细表格
    refreshExpenseTable();
  }, 100);
}

// 刷新支出明细表格
function refreshExpenseTable() {
  const expenses = getFilteredExpenses();
  const inv = getFilteredInv();
  const foodExpenses = calcFoodExpense(inv);
  const allRecords = [...foodExpenses, ...expenses]; // 食材采购在前，运营支出在后
  const catFilter = (document.getElementById('expenseCatFilter') || {}).value || '';
  const filtered = catFilter ? allRecords.filter(e => e.category === catFilter) : allRecords;

  const tbody = document.getElementById('expenseTableBody');
  const tfoot = document.getElementById('expenseTableFoot');
  if (!tbody) return;

  const catColorMap = {};
  expenseCategories.forEach(c => { catColorMap[c.name] = c.color; });
  const statusColors = { '已支付': '#00B42A', '待支付': '#FF7D00', '审批中': '#165DFF' };

  let html = '';
  // 食材采购小计标记
  let foodStartIdx = filtered.findIndex(e => e.category === '食材采购');
  let foodCount = filtered.filter(e => e.category === '食材采购').length;
  let opStartIdx = filtered.findIndex(e => e.category !== '食材采购');

  filtered.forEach((e, idx) => {
    const isAuto = e.category === '食材采购';
    const rate = e.budget > 0 ? Math.round(e.amount / e.budget * 100) : 0;
    const rateColor = rate >= 100 ? '#F53F3F' : rate >= 80 ? '#FF7D00' : '#00B42A';
    html += `<tr style="${isAuto ? 'background:#F0FFF4' : ''}">
      <td style="color:#86909C">${e.month}</td>
      <td style="font-weight:600">${e.school}</td>
      <td><span style="display:inline-block;padding:2px 8px;border-radius:6px;font-size:11px;background:${catColorMap[e.category] || '#E5E6EB'}18;color:${catColorMap[e.category] || '#86909C'}">${(expenseCategories.find(c => c.name === e.category)?.icon || '')} ${e.category}${isAuto ? ' <span style="font-size:10px;color:#00B42A">自动</span>' : ''}</span></td>
      <td>${e.subCategory}</td>
      <td style="font-weight:700;color:#F53F3F">¥${e.amount.toLocaleString()}</td>
      <td style="color:#86909C">${e.budget > 0 ? '¥' + e.budget.toLocaleString() : '—'}</td>
      <td>
        ${e.budget > 0 ? `<div style="display:flex;align-items:center;gap:6px">
          <div class="progress-bar" style="width:50px"><div class="progress-fill" style="width:${Math.min(rate, 100)}%;background:${rateColor}"></div></div>
          <span style="font-weight:600;font-size:12px;color:${rateColor}">${rate}%</span>
        </div>` : '<span style="color:#C9CDD4">—</span>'}
      </td>
      <td style="font-size:12px">${e.payer || '—'}</td>
      <td><span class="badge" style="background:${statusColors[e.status] || '#C9CDD4'}18;color:${statusColors[e.status] || '#86909C'}">${e.status}</span></td>
      <td>${isAuto ? '<span style="font-size:11px;color:#86909C">系统自动</span>' : `
        <button class="btn btn-sm btn-ghost" onclick="showEditExpense('${e.id}')" style="padding:2px 6px;font-size:11px">✏️</button>
        <button class="btn btn-sm btn-ghost" onclick="deleteExpense('${e.id}')" style="padding:2px 6px;font-size:11px;color:#F53F3F">🗑️</button>
      `}</td>
    </tr>`;
  });
  tbody.innerHTML = html;

  // 汇总行
  const sumAmount = filtered.reduce((s, e) => s + e.amount, 0);
  const sumBudget = filtered.reduce((s, e) => s + e.budget, 0);
  const foodAmount = filtered.filter(e => e.category === '食材采购').reduce((s, e) => s + e.amount, 0);
  const opAmount = filtered.filter(e => e.category !== '食材采购').reduce((s, e) => s + e.amount, 0);
  const sumRate = sumBudget > 0 ? Math.round(sumAmount / sumBudget * 100) : 0;
  tfoot.innerHTML = `<tr style="background:#F7F8FA;font-weight:700">
    <td colspan="4">合计（${filtered.length} 条：食材采购 ${foodCount} 条 ¥${foodAmount.toLocaleString()} + 运营支出 ${filtered.length - foodCount} 条 ¥${opAmount.toLocaleString()}）</td>
    <td style="color:#F53F3F">¥${sumAmount.toLocaleString()}</td>
    <td>¥${sumBudget.toLocaleString()}</td>
    <td style="color:${sumRate >= 100 ? '#F53F3F' : '#00B42A'}">${sumBudget > 0 ? sumRate + '%' : '—'}</td>
    <td colspan="3"></td>
  </tr>`;

  if (filtered.length === 0) {
    tbody.innerHTML = '<tr><td colspan="10" style="text-align:center;padding:30px;color:#86909C">暂无支出记录，食材采购数据自动从入库记录获取，运营支出请点击上方「+ 新增支出」添加</td></tr>';
    tfoot.innerHTML = '';
  }
}

// ========== 新增/编辑/删除支出 ==========
function showAddExpense() {
  const month = (document.getElementById('reportMonthFilter') || {}).value || '2026-04';
  const school = (document.getElementById('reportSchoolFilter') || {}).value || '';
  showModal('新增运营支出', `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
      <div>
        <label style="font-size:12px;color:#86909C;display:block;margin-bottom:4px">月份 <span style="color:#F53F3F">*</span></label>
        <input id="expMonth" class="form-input" type="month" value="${month}" style="width:100%;padding:8px 12px;border:1.5px solid #E5E6EB;border-radius:8px;font-size:13px">
      </div>
      <div>
        <label style="font-size:12px;color:#86909C;display:block;margin-bottom:4px">学校 <span style="color:#F53F3F">*</span></label>
        <select id="expSchool" class="form-input" style="width:100%;padding:8px 12px;border:1.5px solid #E5E6EB;border-radius:8px;font-size:13px">
          <option value="">请选择</option>
          <option ${school==='城关小学'?'selected':''}>城关小学</option>
          <option ${school==='城关初中'?'selected':''}>城关初中</option>
          <option ${school==='红寺坝镇中学'?'selected':''}>红寺坝镇中学</option>
          <option ${school==='大河坎小学'?'selected':''}>大河坎小学</option>
          <option ${school==='协税镇中心小学'?'selected':''}>协税镇中心小学</option>
        </select>
      </div>
      <div>
        <label style="font-size:12px;color:#86909C;display:block;margin-bottom:4px">支出类别 <span style="color:#F53F3F">*</span></label>
        <select id="expCategory" class="form-input" onchange="updateExpSubCat()" style="width:100%;padding:8px 12px;border:1.5px solid #E5E6EB;border-radius:8px;font-size:13px">
          ${expenseCategories.filter(c => !c.auto).map(c => '<option value="' + c.name + '">' + c.icon + ' ' + c.name + '</option>').join('')}
        </select>
      </div>
      <div>
        <label style="font-size:12px;color:#86909C;display:block;margin-bottom:4px">支出子类 <span style="color:#F53F3F">*</span></label>
        <select id="expSubCategory" class="form-input" style="width:100%;padding:8px 12px;border:1.5px solid #E5E6EB;border-radius:8px;font-size:13px">
        </select>
      </div>
      <div>
        <label style="font-size:12px;color:#86909C;display:block;margin-bottom:4px">金额(元) <span style="color:#F53F3F">*</span></label>
        <input id="expAmount" class="form-input" type="number" placeholder="请输入金额" style="width:100%;padding:8px 12px;border:1.5px solid #E5E6EB;border-radius:8px;font-size:13px">
      </div>
      <div>
        <label style="font-size:12px;color:#86909C;display:block;margin-bottom:4px">预算(元)</label>
        <input id="expBudget" class="form-input" type="number" placeholder="0" value="0" style="width:100%;padding:8px 12px;border:1.5px solid #E5E6EB;border-radius:8px;font-size:13px">
      </div>
      <div>
        <label style="font-size:12px;color:#86909C;display:block;margin-bottom:4px">经费来源 <span style="color:#F53F3F">*</span></label>
        <select id="expPayer" class="form-input" style="width:100%;padding:8px 12px;border:1.5px solid #E5E6EB;border-radius:8px;font-size:13px">
          <option>学校自筹</option>
          <option>财政拨款</option>
          <option>营养改善计划</option>
        </select>
      </div>
      <div>
        <label style="font-size:12px;color:#86909C;display:block;margin-bottom:4px">状态</label>
        <select id="expStatus" class="form-input" style="width:100%;padding:8px 12px;border:1.5px solid #E5E6EB;border-radius:8px;font-size:13px">
          <option>已支付</option>
          <option>待支付</option>
          <option>审批中</option>
        </select>
      </div>
      <div style="grid-column:1/-1">
        <label style="font-size:12px;color:#86909C;display:block;margin-bottom:4px">备注</label>
        <input id="expNote" class="form-input" placeholder="支出说明" style="width:100%;padding:8px 12px;border:1.5px solid #E5E6EB;border-radius:8px;font-size:13px">
      </div>
    </div>
  `, '保存', () => {
    const month = document.getElementById('expMonth').value;
    const school = document.getElementById('expSchool').value;
    const category = document.getElementById('expCategory').value;
    const subCategory = document.getElementById('expSubCategory').value;
    const amount = parseFloat(document.getElementById('expAmount').value);
    const budget = parseFloat(document.getElementById('expBudget').value) || 0;
    const payer = document.getElementById('expPayer').value;
    const status = document.getElementById('expStatus').value;
    const note = document.getElementById('expNote').value;

    if (!month || !school || !category || !subCategory || isNaN(amount) || amount <= 0) {
      showToast('请填写必填项（月份、学校、类别、子类、金额）', 'error');
      return;
    }

    expenseData.push({
      id: 'EXP-' + String(Date.now()).slice(-6),
      month, school, category, subCategory, amount, budget, payer,
      date: month + '-01',
      note, status
    });
    showToast('支出记录已添加', 'success');
    refreshReport();
  });

  setTimeout(updateExpSubCat, 50);
}

function updateExpSubCat() {
  const cat = document.getElementById('expCategory')?.value;
  const sel = document.getElementById('expSubCategory');
  if (!cat || !sel) return;
  const found = expenseCategories.find(c => c.name === cat);
  sel.innerHTML = (found ? found.subs : []).map(s => '<option>' + s + '</option>').join('');
}

function showEditExpense(id) {
  const exp = expenseData.find(e => e.id === id);
  if (!exp) return;

  showModal('编辑运营支出', `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
      <div>
        <label style="font-size:12px;color:#86909C;display:block;margin-bottom:4px">月份</label>
        <input id="expEditMonth" class="form-input" type="month" value="${exp.month}" style="width:100%;padding:8px 12px;border:1.5px solid #E5E6EB;border-radius:8px;font-size:13px">
      </div>
      <div>
        <label style="font-size:12px;color:#86909C;display:block;margin-bottom:4px">学校</label>
        <select id="expEditSchool" class="form-input" style="width:100%;padding:8px 12px;border:1.5px solid #E5E6EB;border-radius:8px;font-size:13px">
          <option ${exp.school==='城关小学'?'selected':''}>城关小学</option>
          <option ${exp.school==='城关初中'?'selected':''}>城关初中</option>
          <option ${exp.school==='红寺坝镇中学'?'selected':''}>红寺坝镇中学</option>
          <option ${exp.school==='大河坎小学'?'selected':''}>大河坎小学</option>
          <option ${exp.school==='协税镇中心小学'?'selected':''}>协税镇中心小学</option>
        </select>
      </div>
      <div>
        <label style="font-size:12px;color:#86909C;display:block;margin-bottom:4px">支出类别</label>
        <select id="expEditCategory" class="form-input" onchange="updateEditExpSubCat()" style="width:100%;padding:8px 12px;border:1.5px solid #E5E6EB;border-radius:8px;font-size:13px">
          ${expenseCategories.filter(c => !c.auto).map(c => '<option value="' + c.name + '"' + (c.name === exp.category ? ' selected' : '') + '>' + c.icon + ' ' + c.name + '</option>').join('')}
        </select>
      </div>
      <div>
        <label style="font-size:12px;color:#86909C;display:block;margin-bottom:4px">支出子类</label>
        <select id="expEditSubCategory" class="form-input" style="width:100%;padding:8px 12px;border:1.5px solid #E5E6EB;border-radius:8px;font-size:13px">
          ${expenseCategories.find(c => c.name === exp.category)?.subs.map(s => '<option' + (s === exp.subCategory ? ' selected' : '') + '>' + s + '</option>').join('') || ''}
        </select>
      </div>
      <div>
        <label style="font-size:12px;color:#86909C;display:block;margin-bottom:4px">金额(元)</label>
        <input id="expEditAmount" class="form-input" type="number" value="${exp.amount}" style="width:100%;padding:8px 12px;border:1.5px solid #E5E6EB;border-radius:8px;font-size:13px">
      </div>
      <div>
        <label style="font-size:12px;color:#86909C;display:block;margin-bottom:4px">预算(元)</label>
        <input id="expEditBudget" class="form-input" type="number" value="${exp.budget}" style="width:100%;padding:8px 12px;border:1.5px solid #E5E6EB;border-radius:8px;font-size:13px">
      </div>
      <div>
        <label style="font-size:12px;color:#86909C;display:block;margin-bottom:4px">经费来源</label>
        <select id="expEditPayer" class="form-input" style="width:100%;padding:8px 12px;border:1.5px solid #E5E6EB;border-radius:8px;font-size:13px">
          <option ${exp.payer==='学校自筹'?'selected':''}>学校自筹</option>
          <option ${exp.payer==='财政拨款'?'selected':''}>财政拨款</option>
          <option ${exp.payer==='营养改善计划'?'selected':''}>营养改善计划</option>
        </select>
      </div>
      <div>
        <label style="font-size:12px;color:#86909C;display:block;margin-bottom:4px">状态</label>
        <select id="expEditStatus" class="form-input" style="width:100%;padding:8px 12px;border:1.5px solid #E5E6EB;border-radius:8px;font-size:13px">
          <option ${exp.status==='已支付'?'selected':''}>已支付</option>
          <option ${exp.status==='待支付'?'selected':''}>待支付</option>
          <option ${exp.status==='审批中'?'selected':''}>审批中</option>
        </select>
      </div>
      <div style="grid-column:1/-1">
        <label style="font-size:12px;color:#86909C;display:block;margin-bottom:4px">备注</label>
        <input id="expEditNote" class="form-input" value="${exp.note || ''}" style="width:100%;padding:8px 12px;border:1.5px solid #E5E6EB;border-radius:8px;font-size:13px">
      </div>
    </div>
  `, '保存修改', () => {
    exp.month = document.getElementById('expEditMonth').value;
    exp.school = document.getElementById('expEditSchool').value;
    exp.category = document.getElementById('expEditCategory').value;
    exp.subCategory = document.getElementById('expEditSubCategory').value;
    exp.amount = parseFloat(document.getElementById('expEditAmount').value) || 0;
    exp.budget = parseFloat(document.getElementById('expEditBudget').value) || 0;
    exp.payer = document.getElementById('expEditPayer').value;
    exp.status = document.getElementById('expEditStatus').value;
    exp.note = document.getElementById('expEditNote').value;
    showToast('支出记录已更新', 'success');
    refreshReport();
  });
}

function updateEditExpSubCat() {
  const cat = document.getElementById('expEditCategory')?.value;
  const sel = document.getElementById('expEditSubCategory');
  if (!cat || !sel) return;
  const found = expenseCategories.find(c => c.name === cat);
  sel.innerHTML = (found ? found.subs : []).map(s => '<option>' + s + '</option>').join('');
}

function deleteExpense(id) {
  const exp = expenseData.find(e => e.id === id);
  if (!exp) return;
  showModal('确认删除', `
    <div style="text-align:center;padding:10px 0">
      <div style="font-size:40px;margin-bottom:10px">⚠️</div>
      <div style="font-size:14px;margin-bottom:6px">确定要删除这条支出记录吗？</div>
      <div style="font-size:13px;color:#86909C">${exp.school} · ${exp.category} · ${exp.subCategory} · ¥${exp.amount.toLocaleString()}</div>
      <div style="font-size:12px;color:#F53F3F;margin-top:8px">删除后不可恢复</div>
    </div>
  `, '确认删除', () => {
    expenseData = expenseData.filter(e => e.id !== id);
    showToast('支出记录已删除', 'success');
    refreshReport();
  });
}

// ========== 预算配置 ==========
function showBudgetConfig() {
  const month = (document.getElementById('reportMonthFilter') || {}).value || '2026-04';
  const schools = ['城关小学', '城关初中', '红寺坝镇中学', '大河坎小学', '协税镇中心小学'];
  const budgetItems = ['食材采购', '人工成本', '水电能耗', '设备维护', '清洁消毒', '其他运营'];

  // 读取当前预算（从 expenseData 汇总）
  const budgetMap = {};
  expenseData.filter(e => e.month === month).forEach(e => {
    const key = e.school + '|' + e.category;
    if (!budgetMap[key]) budgetMap[key] = { amount: 0, budget: 0 };
    budgetMap[key].amount += e.amount;
    budgetMap[key].budget = Math.max(budgetMap[key].budget, e.budget);
  });

  showModal('月度预算配置（' + month + '）', `
    <div style="font-size:12px;color:#86909C;margin-bottom:12px">为每所学校设置各项月度预算上限，超支将自动预警</div>
    <div class="table-wrap"><table style="font-size:12px">
      <thead><tr>
        <th>学校</th>
        ${budgetItems.map(b => '<th>' + (expenseCategories.find(c => c.name === b)?.icon || '') + ' ' + b.replace('采购', '') + '<br><input type="number" placeholder="预算" style="width:80px;padding:3px 6px;border:1px solid #E5E6EB;border-radius:4px;font-size:11px;text-align:right" id="budget_' + b + '" data-school="__ALL__"></th>').join('')}
      </tr></thead>
      <tbody>
        ${schools.map(s => `<tr>
          <td style="font-weight:600;white-space:nowrap">${s}</td>
          ${budgetItems.map(b => {
            const key = s + '|' + b;
            const cur = budgetMap[key];
            const curBudget = cur ? cur.budget : 0;
            const curAmount = cur ? cur.amount : 0;
            return '<td><input type="number" placeholder="0" value="' + (curBudget > 0 ? curBudget : '') + '" style="width:80px;padding:3px 6px;border:1px solid #E5E6EB;border-radius:4px;font-size:11px;text-align:right" id="budget_' + b + '_' + s.replace(/[^a-zA-Z\u4e00-\u9fa5]/g, '') + '" data-school="' + s + '" data-cat="' + b + '">' +
              (curAmount > 0 ? '<div style="font-size:10px;color:#86909C;margin-top:2px">已用 ¥' + curAmount.toLocaleString() + '</div>' : '') + '</td>';
          }).join('')}
        </tr>`).join('')}
      </tbody>
    </table></div>
  `, '保存预算', () => {
    // 将预算配置应用到 expenseData（这里只是演示，实际应存到独立配置）
    showToast('预算配置已保存，超支记录将自动预警', 'success');
  });
}

// ========== 明细表格 ==========
function renderReportTables(orders, inv) {
  const left = document.getElementById('reportTableLeft');
  const right = document.getElementById('reportTableRight');

  // 左：订单流程统计
  const statusFlow = ['待报价','报价中','限价预警','已确认','配送中','已配送','已驳回'];
  const statusCounts = {};
  orders.forEach(o => { statusCounts[o.status] = (statusCounts[o.status]||0) + 1; });

  left.innerHTML = `
    <div class="card">
      <div class="card-header"><div class="card-title">📊 采购订单流程统计</div></div>
      <div class="table-wrap"><table>
        <thead><tr><th>订单状态</th><th>数量</th><th>占比</th><th>流程进度</th></tr></thead>
        <tbody>
          ${statusFlow.map(s => {
            const c = statusCounts[s] || 0;
            const pct = orders.length > 0 ? Math.round(c/orders.length*100) : 0;
            const flowSteps = statusFlow.indexOf(s);
            const totalSteps = statusFlow.length - 2; // 排除已驳回
            const progress = s === '已驳回' ? 0 : Math.round((flowSteps/Math.max(totalSteps,1))*100);
            const colors = { '待报价':'#C9CDD4', '报价中':'#165DFF', '限价预警':'#F53F3F', '已确认':'#00B42A', '配送中':'#FF7D00', '已配送':'#7B2FBE', '已驳回':'#86909C' };
            return `<tr>
              <td><span class="badge badge-dot" style="background:${colors[s]||'#C9CDD4'}">${s}</span></td>
              <td style="font-weight:700">${c}</td>
              <td style="color:#86909C">${pct}%</td>
              <td style="width:120px">
                <div class="progress-bar"><div class="progress-fill" style="width:${progress}%;background:${colors[s]||'#C9CDD4'}"></div></div>
              </td>
            </tr>`;
          }).join('')}
        </tbody>
      </table></div>
    </div>
  `;

  // 右：各学校采购汇总
  const schoolStats = {};
  orders.forEach(o => {
    if (!schoolStats[o.school]) schoolStats[o.school] = { orders:0, cats:new Set(), warning:0, completed:0 };
    schoolStats[o.school].orders++;
    schoolStats[o.school].cats.add(o.cat);
    if (o.status === '限价预警' || o.status === '已驳回') schoolStats[o.school].warning++;
    if (o.status === '已配送') schoolStats[o.school].completed++;
  });

  right.innerHTML = `
    <div class="card">
      <div class="card-header"><div class="card-title">🏫 各学校采购汇总</div></div>
      <div class="table-wrap"><table>
        <thead><tr><th>学校</th><th>订单数</th><th>采购品类</th><th>限价预警</th><th>已完成</th><th>完成率</th></tr></thead>
        <tbody>
          ${Object.entries(schoolStats).map(([school, s]) => `
            <tr>
              <td style="font-weight:600">${school}</td>
              <td style="font-weight:700;color:#165DFF">${s.orders}</td>
              <td>${[...s.cats].map(c=>'<span class="badge badge-gray" style="margin:1px;font-size:11px">'+c+'</span>').join('')}</td>
              <td style="color:${s.warning>0?'#F53F3F':'#00B42A'};font-weight:600">${s.warning}</td>
              <td style="color:#00B42A;font-weight:600">${s.completed}</td>
              <td>
                <div style="display:flex;align-items:center;gap:6px">
                  <div class="progress-bar" style="width:60px">
                    <div class="progress-fill" style="width:${Math.round(s.completed/Math.max(s.orders,1)*100)}%;background:#00B42A"></div>
                  </div>
                  <span style="font-weight:700;font-size:12px;color:#00B42A">${Math.round(s.completed/Math.max(s.orders,1)*100)}%</span>
                </div>
              </td>
            </tr>
          `).join('')}
          ${Object.keys(schoolStats).length === 0 ? '<tr><td colspan="6" style="text-align:center;padding:30px;color:#86909C">暂无数据</td></tr>' : ''}
        </tbody>
      </table></div>
    </div>
  `;
}

// ========== 台账导出（真实Excel导出） ==========

// ---- 通用工具 ----
function getExportDate() {
  return new Date().toISOString().slice(0, 10).replace(/-/g, '');
}

function autoColWidths(ws) {
  const cols = [];
  const range = XLSX.utils.decode_range(ws['!ref']);
  for (let c = range.s.c; c <= range.e.c; c++) {
    let max = 8;
    for (let r = range.s.r; r <= range.e.r; r++) {
      const cell = ws[XLSX.utils.encode_cell({ r, c })];
      if (cell && cell.v) {
        const len = String(cell.v).length;
        if (len > max) max = len;
      }
    }
    cols.push({ wch: Math.min(max + 4, 40) });
  }
  ws['!cols'] = cols;
}

function downloadXlsx(wb, filename) {
  // 使用 Blob + 下载链接，兼容性更好
  const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
  const blob = new Blob([wbout], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('✅ ' + filename + ' 导出成功', 'success');
}

// ---- 1. 综合运营分析报告（多Sheet） ----
function exportComprehensive(params) {
  params = params || {};
  const wb = XLSX.utils.book_new();
  const month = params.month || document.getElementById('reportMonthFilter')?.value || '2026-04';
  const school = params.school || '';
  const schoolTag = school ? ('（' + school + '）') : '（全区）';
  const title = '南郑区学校食堂智慧监管平台 - 综合运营分析报告' + schoolTag + '（' + month + '）';

  let orders = typeof ordersData !== 'undefined' ? [...ordersData] : [];
  let inv = typeof invData !== 'undefined' ? [...invData] : [];
  let exps = typeof expenseData !== 'undefined' ? [...expenseData] : [];
  if (school) { orders = orders.filter(o => o.school === school); exps = exps.filter(e => e.school === school); }
  if (month) { orders = orders.filter(o => o.createdAt && o.createdAt.startsWith(month)); inv = inv.filter(r => r.date && r.date.startsWith(month)); exps = exps.filter(e => e.month === month); }
  const totalOrders = orders.length;
  const warningOrders = orders.filter(o => o.status === '限价预警' || o.status === '已驳回').length;
  const totalExpense = exps.reduce((s, e) => s + e.amount, 0);
  const totalBudget = exps.reduce((s, e) => s + e.budget, 0);
  const inCount = inv.filter(i => i.type === '入库').length;
  const outCount = inv.filter(i => i.type === '出库').length;

  const kpiData = [
    ['指标名称', '数值', '单位', '说明'],
    ['采购订单总数', totalOrders, '笔', '本期全部采购订单'],
    ['限价预警/驳回', warningOrders, '笔', '需要人工审核'],
    ['入库次数', inCount, '次', '食材入库操作'],
    ['出库次数', outCount, '次', '食材出库操作'],
    ['支出总额', totalExpense, '元', '本期已支付支出'],
    ['预算总额', totalBudget, '元', '本期预算额度'],
    ['预算执行率', totalBudget > 0 ? (totalExpense / totalBudget * 100).toFixed(1) : '0', '%', '支出/预算'],
  ];
  const ws1 = XLSX.utils.aoa_to_sheet([[title], ['', ''], ...kpiData]);
  ws1['!merges'] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: 3 } }];
  autoColWidths(ws1);
  XLSX.utils.book_append_sheet(wb, ws1, 'KPI总览');

  // Sheet2: 采购成本
  const orderRows = [['订单号', '学校', '品类', '数量', '报价', '限价', '状态', '下单时间', '来源']];
  orders.forEach(o => {
    orderRows.push([o.id, o.school, o.cat, o.amount, o.quote, o.limit, o.status, (o.createdAt || o.time || ''), o.source || '']);
  });
  const ws2 = XLSX.utils.aoa_to_sheet(orderRows);
  autoColWidths(ws2);
  XLSX.utils.book_append_sheet(wb, ws2, '采购订单明细');

  // Sheet3: 预算执行
  const budgetRows = [['支出编号', '月份', '学校', '类别', '细项', '金额(元)', '预算(元)', '支付方', '状态']];
  exps.forEach(e => {
    budgetRows.push([e.id, e.month, e.school, e.category, e.subCategory, e.amount, e.budget, e.payer, e.status]);
  });
  const ws3 = XLSX.utils.aoa_to_sheet(budgetRows);
  autoColWidths(ws3);
  XLSX.utils.book_append_sheet(wb, ws3, '预算执行');

  downloadXlsx(wb, '综合运营分析报告_' + month + '_' + getExportDate() + '.xlsx');
}

// ---- 2. 食材溯源台账 ----
function exportTraceability(params) {
  params = params || {};
  const wb = XLSX.utils.book_new();
  const startDate = params.startDate || '';
  const endDate = params.endDate || '';
  const school = params.school || '';
  const schoolTag = school ? ('（' + school + '）') : '（全区）';
  const dateTag = (startDate && endDate) ? (' ' + startDate + ' 至 ' + endDate) : '';
  const title = '食材溯源台账' + schoolTag + dateTag + ' - 采购→入库→出库全链路追溯';

  let inv = typeof invData !== 'undefined' ? [...invData] : [];
  let orders = typeof ordersData !== 'undefined' ? [...ordersData] : [];
  if (startDate) inv = inv.filter(r => r.date >= startDate);
  if (endDate) inv = inv.filter(r => r.date <= endDate);
  if (school) {
    // 出入库无 school 字段，通过关联订单的学校来筛选
    const schoolOrders = new Set(orders.filter(o => o.school === school).map(o => o.id));
    if (schoolOrders.size > 0) inv = inv.filter(r => !r.orderId || schoolOrders.has(r.orderId));
  }

  // 入库数据关联订单
  const rows = [['日期', '食材名称', '品类', '类型', '数量', '来源', '关联订单', '供应商', '单价', '操作人', '时间', '备注']];
  inv.forEach(r => {
    rows.push([r.date, r.name, r.cat, r.type, r.qty, r.source, r.orderId || '', r.supplier || '', r.supplierQuote || '', r.operator, r.time, r.note || '']);
  });

  const ws = XLSX.utils.aoa_to_sheet([[title], ['', ''], ...rows]);
  ws['!merges'] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: 11 } }];
  autoColWidths(ws);
  XLSX.utils.book_append_sheet(wb, ws, '食材溯源台账');

  downloadXlsx(wb, '食材溯源台账_' + getExportDate() + '.xlsx');
}

// ---- 3. 留样记录台账 ----
function exportSample(params) {
  params = params || {};
  const wb = XLSX.utils.book_new();
  const startDate = params.startDate || '';
  const endDate = params.endDate || '';
  const school = params.school || '';
  const schoolTag = school ? ('（' + school + '）') : '（全区）';
  const dateTag = (startDate && endDate) ? (' ' + startDate + ' 至 ' + endDate) : '';
  const title = '留样记录台账' + schoolTag + dateTag;

  const rows = [['日期', '餐次', '留样菜品', '留样重量', '拍照留档', '48h到期', '状态']];
  const sampleRows = [
    { date:'2026-04-13', meal:'午餐', dishes:'红烧肉/炒白菜/西红柿蛋花汤/米饭', weight:'各≥125g', photo:'已拍照', expire:'2026-04-15 12:00', status:'保存中', school:'城关小学' },
    { date:'2026-04-13', meal:'早餐', dishes:'豆浆/包子', weight:'各≥125g', photo:'已拍照', expire:'2026-04-15 07:00', status:'保存中', school:'城关小学' },
    { date:'2026-04-12', meal:'午餐', dishes:'鱼香肉丝/清炒豆角/玉米汤/米饭', weight:'各≥125g', photo:'已拍照', expire:'2026-04-14 12:00', status:'已处置', school:'城关初中' },
    { date:'2026-04-12', meal:'早餐', dishes:'稀饭/馒头', weight:'各≥125g', photo:'未拍照', expire:'—', status:'缺失', school:'红寺坝镇中学' },
    { date:'2026-04-11', meal:'午餐', dishes:'宫保鸡丁/清炒西兰花/紫菜蛋汤/米饭', weight:'各≥125g', photo:'已拍照', expire:'2026-04-13 12:00', status:'已处置', school:'大河坎小学' },
    { date:'2026-04-11', meal:'晚餐', dishes:'烩面/拍黄瓜', weight:'各≥125g', photo:'已拍照', expire:'2026-04-13 18:00', status:'已处置', school:'城关小学' },
  ];
  let filtered = sampleRows;
  if (startDate) filtered = filtered.filter(r => r.date >= startDate);
  if (endDate) filtered = filtered.filter(r => r.date <= endDate);
  if (school) filtered = filtered.filter(r => r.school === school);
  filtered.forEach(r => {
    rows.push([r.date, r.meal, r.dishes, r.weight, r.photo, r.expire, r.status]);
  });

  const ws = XLSX.utils.aoa_to_sheet([[title], ['', ''], ...rows]);
  ws['!merges'] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: 6 } }];
  autoColWidths(ws);
  XLSX.utils.book_append_sheet(wb, ws, '留样记录');

  downloadXlsx(wb, '留样记录台账_' + getExportDate() + '.xlsx');
}

// ---- 4. 从业人员健康证汇总 ----
function exportHealthCert(params) {
  params = params || {};
  const wb = XLSX.utils.book_new();
  const school = params.school || '';
  const schoolTag = school ? ('（' + school + '）') : '（全区）';
  const title = '从业人员健康证汇总' + schoolTag;
  let health = typeof healthStaffData !== 'undefined' ? [...healthStaffData] : [];
  if (school) health = health.filter(s => s.school === school);

  const rows = [['序号', '姓名', '岗位', '所属学校', '身份证号', '联系电话', '发证日期', '有效期至', '证书编号', '照片', '状态']];
  health.forEach((s, i) => {
    const today = new Date();
    const exp = new Date(s.expire);
    const diff = (exp - today) / (1000 * 60 * 60 * 24);
    let status = '正常';
    if (diff < 0) status = '已过期';
    else if (diff < 30) status = '即将过期（' + Math.ceil(diff) + '天）';
    rows.push([i + 1, s.name, s.role, s.school, s.idCard, s.phone, s.issueDate, s.expire, s.certNo, s.photo ? '已上传' : '未上传', status]);
  });

  const ws = XLSX.utils.aoa_to_sheet([[title], ['', ''], ...rows]);
  ws['!merges'] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: 10 } }];
  autoColWidths(ws);
  XLSX.utils.book_append_sheet(wb, ws, '健康证汇总');

  downloadXlsx(wb, '从业人员健康证汇总_' + getExportDate() + '.xlsx');
}

// ---- 5. 采购订单明细 ----
function exportOrders(params) {
  params = params || {};
  const wb = XLSX.utils.book_new();
  const month = params.month || document.getElementById('reportMonthFilter')?.value || '2026-04';
  const school = params.school || '';
  const schoolTag = school ? ('（' + school + '）') : '（全区）';
  const title = '采购订单明细（含限价标注）' + schoolTag + '（' + month + '）';
  let orders = typeof ordersData !== 'undefined' ? [...ordersData] : [];
  if (month) orders = orders.filter(o => o.createdAt && o.createdAt.startsWith(month));
  if (school) orders = orders.filter(o => o.school === school);

  const rows = [['订单号', '学校', '品类', '数量', '报价', '限价', '是否超限', '状态', '下单时间', '推送时间', '报价时间', '审核时间', '来源']];
  orders.forEach(o => {
    const isOver = o.status === '限价预警' || o.status === '已驳回';
    rows.push([
      o.id, o.school, o.cat, o.amount,
      o.quote, o.limit,
      isOver ? '⚠️ 是' : '否',
      o.status,
      o.createdAt || '', o.pushedAt || '', o.quotedAt || '', o.checkedAt || '',
      o.source || ''
    ]);
    // 如果有子项也输出
    if (o.items && o.items.length > 0) {
      o.items.forEach(item => {
        rows.push([
          '', '', '  └ ' + item.name, item.amount + item.unit,
          '¥' + item.unitPrice, '¥' + item.limitPrice,
          item.isOverLimit ? '⚠️ 超限' : '正常',
          '', '', '', '', '', ''
        ]);
      });
    }
  });

  const ws = XLSX.utils.aoa_to_sheet([[title], ['', ''], ...rows]);
  ws['!merges'] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: 12 } }];
  autoColWidths(ws);
  XLSX.utils.book_append_sheet(wb, ws, '采购订单明细');

  downloadXlsx(wb, '采购订单明细_' + getExportDate() + '.xlsx');
}

// ---- 6. 出入库明细 ----
function exportInventory(params) {
  params = params || {};
  const wb = XLSX.utils.book_new();
  const startDate = params.startDate || '';
  const endDate = params.endDate || '';
  const school = params.school || '';
  const schoolTag = school ? ('（' + school + '）') : '（全区）';
  const dateTag = (startDate && endDate) ? (' ' + startDate + ' 至 ' + endDate) : '';
  const title = '出入库明细台账' + schoolTag + dateTag;

  let inv = typeof invData !== 'undefined' ? [...invData] : [];
  if (startDate) inv = inv.filter(r => r.date >= startDate);
  if (endDate) inv = inv.filter(r => r.date <= endDate);
  if (school) {
    // 通过关联订单的学校筛选
    const schoolOrderIds = new Set((typeof ordersData !== 'undefined' ? ordersData : []).filter(o => o.school === school).map(o => o.id));
    if (schoolOrderIds.size > 0) inv = inv.filter(r => !r.orderId || schoolOrderIds.has(r.orderId));
  }

  const rows = [['日期', '食材名称', '品类', '类型', '数量', '来源', '关联订单', '供应商', '供应商报价', '操作人', '时间', '是否补录', '是否过秤', '备注']];
  inv.forEach(r => {
    rows.push([r.date, r.name, r.cat, r.type, r.qty, r.source, r.orderId || '', r.supplier || '', r.supplierQuote || '', r.operator, r.time, r.supplement ? '是' : '否', r.scale ? '是' : '否', r.note || '']);
  });

  const ws = XLSX.utils.aoa_to_sheet([[title], ['', ''], ...rows]);
  ws['!merges'] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: 13 } }];
  autoColWidths(ws);
  XLSX.utils.book_append_sheet(wb, ws, '出入库明细');

  downloadXlsx(wb, '出入库明细_' + getExportDate() + '.xlsx');
}

// ---- 7. 供应商供货明细 ----
function exportSupplier(params) {
  params = params || {};
  const wb = XLSX.utils.book_new();
  const startDate = params.startDate || '';
  const endDate = params.endDate || '';
  const dateTag = (startDate && endDate) ? (' ' + startDate + ' 至 ' + endDate) : '';
  const title = '供应商供货明细' + dateTag;

  let inv = typeof invData !== 'undefined' ? [...invData] : [];
  const suppData = typeof suppliersData !== 'undefined' ? suppliersData : [];
  if (startDate) inv = inv.filter(r => r.date >= startDate);
  if (endDate) inv = inv.filter(r => r.date <= endDate);
  const filteredInv = inv.filter(i => i.type === '入库' && i.supplier);

  // 汇总Sheet
  const summaryRows = [['供应商名称', '供货品类', '合同到期日', '限价折扣', '本期入库批次', '入库食材明细']];
  const supMap = {};
  filteredInv.forEach(i => {
    if (!supMap[i.supplier]) supMap[i.supplier] = { count: 0, items: [] };
    supMap[i.supplier].count++;
    supMap[i.supplier].items.push(i.date + ' ' + i.name + ' ' + i.qty + ' ' + (i.supplierQuote || ''));
  });
  suppData.forEach(s => {
    const m = supMap[s.name] || { count: 0, items: ['暂无入库记录'] };
    summaryRows.push([s.name, s.cat, s.expire, s.limit, m.count, m.items.join('；')]);
  });

  const ws = XLSX.utils.aoa_to_sheet([[title], ['', ''], ...summaryRows]);
  ws['!merges'] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: 5 } }];
  autoColWidths(ws);
  XLSX.utils.book_append_sheet(wb, ws, '供应商汇总');

  // 明细Sheet
  const detailRows = [['日期', '供应商', '食材名称', '品类', '入库数量', '单价', '关联订单', '操作人']];
  filteredInv.forEach(i => {
    detailRows.push([i.date, i.supplier, i.name, i.cat, i.qty, i.supplierQuote || '', i.orderId || '', i.operator]);
  });
  const ws2 = XLSX.utils.aoa_to_sheet(detailRows);
  autoColWidths(ws2);
  XLSX.utils.book_append_sheet(wb, ws2, '供货明细');

  downloadXlsx(wb, '供应商供货明细_' + getExportDate() + '.xlsx');
}

// ---- 8. 支出明细台账 ----
function exportExpense(params) {
  params = params || {};
  const wb = XLSX.utils.book_new();
  const month = params.month || document.getElementById('reportMonthFilter')?.value || '2026-04';
  const school = params.school || '';
  const schoolTag = school ? ('（' + school + '）') : '（全区）';
  const title = '支出明细台账' + schoolTag + '（' + month + '）';
  let exps = typeof expenseData !== 'undefined' ? [...expenseData] : [];
  if (month) exps = exps.filter(e => e.month === month);
  if (school) exps = exps.filter(e => e.school === school);

  const rows = [['支出编号', '月份', '学校', '支出类别', '支出细项', '金额(元)', '预算(元)', '执行率(%)', '支付方', '日期', '备注', '状态']];
  exps.forEach(e => {
    const rate = e.budget > 0 ? (e.amount / e.budget * 100).toFixed(1) : '—';
    rows.push([e.id, e.month, e.school, e.category, e.subCategory, e.amount, e.budget, rate, e.payer, e.date, e.note || '', e.status]);
  });

  // 按类别汇总
  const catSummary = {};
  exps.forEach(e => {
    if (!catSummary[e.category]) catSummary[e.category] = { amount: 0, budget: 0, count: 0 };
    catSummary[e.category].amount += e.amount;
    catSummary[e.category].budget += e.budget;
    catSummary[e.category].count++;
  });

  const summaryRows = [['支出类别', '笔数', '支出总额(元)', '预算总额(元)', '执行率(%)']];
  Object.keys(catSummary).forEach(cat => {
    const c = catSummary[cat];
    const r = c.budget > 0 ? (c.amount / c.budget * 100).toFixed(1) : '—';
    summaryRows.push([cat, c.count, c.amount, c.budget, r]);
  });

  const ws1 = XLSX.utils.aoa_to_sheet([[title], ['', ''], ...rows]);
  ws1['!merges'] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: 11 } }];
  autoColWidths(ws1);
  XLSX.utils.book_append_sheet(wb, ws1, '支出明细');

  const ws2 = XLSX.utils.aoa_to_sheet([['类别支出汇总'], ['', ''], ...summaryRows]);
  ws2['!merges'] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: 4 } }];
  autoColWidths(ws2);
  XLSX.utils.book_append_sheet(wb, ws2, '类别汇总');

  downloadXlsx(wb, '支出明细台账_' + getExportDate() + '.xlsx');
}

// ---- 导出入口映射 ----
const exportFunctions = {
  '综合运营分析报告': exportComprehensive,
  '食材溯源台账': exportTraceability,
  '留样记录台账': exportSample,
  '从业人员健康证汇总': exportHealthCert,
  '采购订单明细': exportOrders,
  '出入库明细': exportInventory,
  '供应商供货明细': exportSupplier,
  '支出明细台账': exportExpense,
};

// ---- 导出筛选配置 ----
const exportFilterConfig = {
  '综合运营分析报告':   { filters: ['month','school'], desc: '按月份和学校筛选，生成KPI总览/采购成本/预算执行多Sheet报表' },
  '食材溯源台账':       { filters: ['dateRange','school'], desc: '按日期范围和学校筛选，导出采购→入库→出库全链路追溯' },
  '留样记录台账':       { filters: ['dateRange','school'], desc: '按日期范围和学校筛选，导出留样完整记录' },
  '从业人员健康证汇总': { filters: ['school'], desc: '按学校筛选，导出健康证持证状态及过期预警' },
  '采购订单明细':       { filters: ['month','school'], desc: '按月份和学校筛选，导出含限价标注的订单明细' },
  '出入库明细':         { filters: ['dateRange','school'], desc: '按日期范围和学校筛选，导出入库+出库操作记录' },
  '供应商供货明细':     { filters: ['dateRange'], desc: '按日期范围筛选，导出各供应商入库批次明细' },
  '支出明细台账':       { filters: ['month','school'], desc: '按月份和学校筛选，导出支出明细及类别执行率汇总' },
};

// 当前月份和学校列表
const _schoolOptions = ['城关小学','城关初中','红寺坝镇中学','大河坎小学','协税镇中心小学','南郑区第一中学','南郑区第二中学','高台镇中心小学'];

function doExport(name) {
  const config = exportFilterConfig[name];
  if (!config) { showToast('导出功能开发中...', 'warning'); return; }

  const currentMonth = document.getElementById('reportMonthFilter')?.value || '2026-04';
  const today = new Date().toISOString().slice(0, 10);

  let filterHTML = '';
  config.filters.forEach(f => {
    if (f === 'month') {
      filterHTML += `
        <div class="form-group">
          <label class="form-label">📅 月份</label>
          <input type="month" id="exportFilterMonth" class="form-control" value="${currentMonth}">
        </div>`;
    } else if (f === 'dateRange') {
      filterHTML += `
        <div class="form-group">
          <label class="form-label">📅 起始日期</label>
          <input type="date" id="exportFilterStart" class="form-control" value="${currentMonth + '-01'}">
        </div>
        <div class="form-group">
          <label class="form-label">📅 截止日期</label>
          <input type="date" id="exportFilterEnd" class="form-control" value="${today}">
        </div>`;
    } else if (f === 'school') {
      filterHTML += `
        <div class="form-group">
          <label class="form-label">🏫 学校</label>
          <select id="exportFilterSchool" class="form-control">
            <option value="">全部学校</option>
            ${_schoolOptions.map(s => '<option>' + s + '</option>').join('')}
          </select>
        </div>`;
    }
  });

  showModal('📥 导出 — ' + name, `
    <div style="margin-bottom:12px;padding:10px 14px;background:#F2F3F5;border-radius:8px;font-size:12px;color:#4E5969">${config.desc}</div>
    ${filterHTML}
    <div style="margin-top:8px;font-size:11px;color:#86909C">💡 默认值为当前筛选条件，可按需调整</div>
  `, '确认导出', () => {
    const params = {};
    if (config.filters.includes('month')) params.month = document.getElementById('exportFilterMonth')?.value || currentMonth;
    if (config.filters.includes('dateRange')) {
      params.startDate = document.getElementById('exportFilterStart')?.value || currentMonth + '-01';
      params.endDate = document.getElementById('exportFilterEnd')?.value || today;
    }
    if (config.filters.includes('school')) params.school = document.getElementById('exportFilterSchool')?.value || '';
    const fn = exportFunctions[name];
    if (fn) fn(params);
  });
  document.getElementById('modalConfirmBtn').style.display = '';
  document.getElementById('modalCancelBtn').style.display = '';
}

// ---- 渲染导出区域 ----
function renderExportArea() {
  const area = document.getElementById('reportExportArea');
  const health = getHealthStats();
  const warningCount = typeof ordersData !== 'undefined' ? ordersData.filter(o => o.status === '限价预警' || o.status === '已驳回').length : 0;

  // 筛选标签映射
  const filterLabel = (filters) => {
    const map = { month: '📅 月份', dateRange: '📅 日期范围', school: '🏫 学校' };
    return filters.map(f => map[f]).join(' + ');
  };

  const items = [
    { icon:'📊', name:'综合运营分析报告', desc:'KPI总览 + 采购成本 + 预算执行', filterTag: filterLabel(['month','school']) },
    { icon:'🔬', name:'食材溯源台账', desc:'采购→入库→出库全链路追溯', filterTag: filterLabel(['dateRange','school']) },
    { icon:'🥘', name:'留样记录台账', desc:'留样完整记录 + 合规状态', filterTag: filterLabel(['dateRange','school']) },
    { icon:'🏥', name:'从业人员健康证汇总', desc:health.total + ' 人持证状态 + 过期预警', filterTag: filterLabel(['school']) },
    { icon:'📦', name:'采购订单明细', desc:'含限价预警标注的订单', badge: warningCount > 0 ? warningCount + '条预警' : '', filterTag: filterLabel(['month','school']) },
    { icon:'📥📤', name:'出入库明细', desc:'入库 + 出库操作记录', filterTag: filterLabel(['dateRange','school']) },
    { icon:'🏭', name:'供应商供货明细', desc:'供应商批次、品类、金额', filterTag: filterLabel(['dateRange']) },
    { icon:'💵', name:'支出明细台账', desc:'支出明细 + 类别执行率', filterTag: filterLabel(['month','school']) },
  ];

  area.innerHTML = `
    <div class="card">
      <div class="card-header"><div class="card-title">📋 台账一键导出</div>
        <span style="font-size:12px;color:#86909C">点击导出按钮后选择筛选条件，共 ${items.length} 种报表</span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px">
        ${items.map(r => `
          <div style="display:flex;align-items:center;justify-content:space-between;padding:14px;background:#F7F8FA;border-radius:10px;cursor:pointer;transition:all 0.15s;position:relative" onmouseover="this.style.background='#E8F0FF';this.style.transform='translateY(-1px)';this.style.boxShadow='0 2px 8px rgba(22,93,255,0.08)'" onmouseout="this.style.background='#F7F8FA';this.style.transform='none';this.style.boxShadow='none'" onclick="doExport('${r.name}')">
            <div style="display:flex;align-items:center;gap:10px;flex:1;min-width:0">
              <span style="font-size:22px;flex-shrink:0">${r.icon}</span>
              <div style="min-width:0">
                <div style="font-weight:600;font-size:13px;display:flex;align-items:center;gap:6px">
                  ${r.name}
                  ${r.badge ? '<span style="font-size:10px;color:#F53F3F;padding:1px 5px;background:#FFECE8;border-radius:4px;font-weight:600;flex-shrink:0">' + r.badge + '</span>' : ''}
                </div>
                <div style="font-size:11px;color:#86909C;line-height:1.4;margin-top:2px">${r.desc}</div>
                <div style="font-size:10px;color:#7B61FF;margin-top:3px;font-weight:500">筛选：${r.filterTag}</div>
              </div>
            </div>
            <button class="btn btn-sm btn-primary" style="white-space:nowrap;flex-shrink:0;margin-left:8px" onclick="event.stopPropagation();doExport('${r.name}')">📥 导出</button>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// ========== 刷新 ==========
function refreshReport() {
  const orders = getFilteredOrders();
  const inv = getFilteredInv();
  const health = getHealthStats();

  document.getElementById('reportKPIs').innerHTML = renderKPIs(orders, inv, health);
  renderReportCharts();
  renderReportTables(orders, inv);
  renderExportArea();
}

function exportReport() {
  showToast('综合报表导出中，请稍候...', 'success');
}
