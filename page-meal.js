// ===== 周期对账（银行账单驱动版 v7）=====
// 数据流：银行账单导入 → 消费明细 → 收支对账（按日期范围）

// ========== 全局数据 ==========
let bankBillData = [];
let billImportRecords = [];

// 对账用支出分类配置（独立变量，避免与 page-report.js 的 expenseCategories 冲突）
var reconExpenseCategories = [
  { name: '食材采购', icon: '🥬', checked: true },
  { name: '采购支出', icon: '🛒', checked: true },
  { name: '人工成本', icon: '👨‍🍳', checked: true },
  { name: '水电能耗', icon: '⚡', checked: true },
  { name: '设备维护', icon: '🔧', checked: true },
  { name: '清洁消毒', icon: '🧹', checked: true },
  { name: '其他运营', icon: '📦', checked: true }
];

// 日期范围
var reconDateStart = '';
var reconDateEnd = '';

// ========== 获取勾选账单的交易数据 ==========
function getCheckedBillData() {
  var checkedIds = billImportRecords.filter(function(r) { return r.checked; }).map(function(r) { return r.batchId; });
  return bankBillData.filter(function(b) { return !b.batchId || checkedIds.indexOf(b.batchId) >= 0; });
}

// ========== 勾选操作 ==========
function toggleBillCheck(idx, checked) {
  billImportRecords[idx].checked = checked;
  // 更新全选状态
  var allBox = document.getElementById('checkAllBills');
  if (allBox) allBox.checked = billImportRecords.length > 0 && billImportRecords.every(function(r) { return r.checked; });
  renderMeal();
}

function toggleAllBills(checked) {
  billImportRecords.forEach(function(r) { r.checked = checked; });
  renderMeal();
}

// ========== 日期工具 ==========
function fmtDate(d) {
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
function parseDate(s) {
  var p = s.split('-');
  return new Date(parseInt(p[0]), parseInt(p[1]) - 1, parseInt(p[2]));
}
function addDays(d, n) {
  var r = new Date(d);
  r.setDate(r.getDate() + n);
  return r;
}
function genDateList(start, end) {
  var list = [];
  var cur = parseDate(start);
  var last = parseDate(end);
  while (cur <= last) {
    list.push(fmtDate(cur));
    cur = addDays(cur, 1);
  }
  return list;
}

// ========== 主渲染 ==========
function renderMeal() {
  var el = document.getElementById('page-meal');
  var checkedData = getCheckedBillData();
  var hasData = checkedData.length > 0;
  var currentSchool = '城关小学';

  // 自动调整日期范围以覆盖勾选账单的数据
  if (hasData) {
    var checkedDates = checkedData.map(function(b) { return b.transDate; });
    var minDate = checkedDates.reduce(function(a, b) { return a < b ? a : b; });
    var maxDate = checkedDates.reduce(function(a, b) { return a > b ? a : b; });
    if (reconDateStart > minDate) reconDateStart = minDate;
    if (reconDateEnd < maxDate) reconDateEnd = maxDate;
  }

  // 初始化默认日期范围（只在第一次）
  if (!window._reconDateInit) {
    window._reconDateInit = true;
    if (!reconDateStart || !reconDateEnd) {
      var now = new Date();
      reconDateEnd = fmtDate(now);
      reconDateStart = fmtDate(new Date(now.getFullYear(), now.getMonth(), 1));
    }
  }

  // 对账状态（从勾选的导入记录汇总）
  var checkedRecords = billImportRecords.filter(function(r) { return r.checked; });
  var allConfirmed = checkedRecords.length > 0 && checkedRecords.every(function(r) { return r.reconcileStatus === '已核对'; });
  var status = checkedRecords.length === 0 ? '待核对' : allConfirmed ? '已核对' : '待核对';
  var sBadge = status === '已核对' ? 'badge-success' : 'badge-warning';

  // 消费记录汇总（仅勾选账单）
  var recordSummary = '';
  if (hasData) {
    var allConsume = checkedData.filter(function(b) { return b.transType === '消费'; });
    var allRefunds = checkedData.filter(function(b) { return b.transType === '退款'; });
    var totalC = allConsume.reduce(function(s, b) { return s + (parseFloat(b.transAmount) || 0); }, 0);
    var totalR = allRefunds.reduce(function(s, b) { return s + Math.abs(parseFloat(b.transAmount) || 0); }, 0);
    recordSummary = '<div style="display:flex;justify-content:space-between;align-items:center;padding:12px 16px;background:#F7F8FA;border-radius:0 0 12px 12px;font-size:12px;color:#4E5969">' +
      '<span>共 <b>' + checkedData.length + '</b> 条记录（已勾选）</span>' +
      '<div style="display:flex;gap:16px">' +
      '<span>消费：<b style="color:#00B42A">¥' + totalC.toFixed(2) + '</b>（' + allConsume.length + '笔）</span>' +
      '<span>退款：<b style="color:#F53F3F">¥' + totalR.toFixed(2) + '</b>（' + allRefunds.length + '笔）</span>' +
      '<span>净收入：<b style="color:#165DFF">¥' + (totalC - totalR).toFixed(2) + '</b></span>' +
      '</div></div>';
  }

  el.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <div class="page-title">学生消费对账</div>
        <div class="page-subtitle">银行账单导入 · 学生消费明细 · 收支对账</div>
      </div>
    </div>

    <!-- 账单导入记录 -->
    <div class="card" style="margin-bottom:16px">
      <div class="card-header">
        <div class="card-title">📁 账单导入记录${billImportRecords.length > 0 ? '（' + billImportRecords.length + ' 批次）' : ''}</div>
        <button class="btn btn-sm btn-primary" onclick="showImportBill()">📥 导入新账单</button>
      </div>
      <div class="table-wrap"><table>
        <thead><tr>
          <th style="width:40px"><input type="checkbox" id="checkAllBills" onchange="toggleAllBills(this.checked)" style="margin:0;cursor:pointer"></th>
          <th>账单号</th><th>导入时间</th><th>对账周期</th><th>银行</th>
          <th>交易笔数</th><th>消费总额</th><th>退款</th><th>净收入</th><th>对账状态</th><th>操作</th>
        </tr></thead>
        <tbody>
          ${billImportRecords.map(function(r, i) { r._origIdx = i; return r; }).sort(function(a, b) { return a.month.localeCompare(b.month); }).map(function(r) { return `
            <tr style="${!r.checked ? 'opacity:0.5' : ''}">
              <td><input type="checkbox" ${r.checked ? 'checked' : ''} onchange="toggleBillCheck(${r._origIdx}, this.checked)" style="margin:0;cursor:pointer"></td>
              <td style="font-family:monospace;font-weight:600;color:#165DFF;font-size:12px">${r.billNo || '—'}</td>
              <td style="color:#86909C;font-size:12px">${r.importTime}</td>
              <td style="font-weight:600">${r.month}</td>
              <td>${r.bank}</td>
              <td style="font-weight:700;color:#165DFF">${r.count}</td>
              <td style="font-weight:700;color:#00B42A">¥${r.consumeAmount.toLocaleString()}</td>
              <td style="color:#F53F3F;font-size:12px">${r.refundCount > 0 ? r.refundCount + '笔 ¥' + r.refundAmount.toLocaleString() : '—'}</td>
              <td style="font-weight:700;color:#00B42A">¥${r.netAmount.toLocaleString()}</td>
              <td><span class="badge badge-${r.reconcileStatus === '已核对' ? 'success' : 'warning'} badge-dot">${r.reconcileStatus}</span></td>
              <td>
                ${r.reconcileStatus === '已核对'
                  ? '<button class="btn btn-sm btn-success" onclick="exportReconcileDetail()" style="font-size:11px">📄 导出明细</button>' +
                    '<button class="btn btn-sm btn-ghost" onclick="markReconcile(' + r._origIdx + ',\'待核对\')">撤销</button>'
                  : '<button class="btn btn-sm btn-primary" onclick="markReconcile(' + r._origIdx + ',\'已核对\')">确认对账</button>'}
                <button class="btn btn-sm btn-ghost" style="color:#F53F3F" onclick="deleteBillImport(${r._origIdx})">删除</button>
              </td>
            </tr>`;
          }).join('')}
          ${billImportRecords.length === 0 ? '<tr><td colspan="10" style="text-align:center;padding:24px;color:#86909C">暂无导入记录，点击右上角「导入新账单」开始</td></tr>' : ''}
        </tbody>
      </table></div>
    </div>

    ${hasData ? `
    <!-- 收支对账区 -->
    <div class="card" style="margin-bottom:16px">
      <div class="card-header">
        <div class="card-title">📊 收支对账 — ${currentSchool}</div>
        <span class="badge ${sBadge} badge-dot" style="font-size:12px">${status}</span>
      </div>

      <!-- 日期范围选择 -->
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;flex-wrap:wrap">
        <span style="font-size:13px;font-weight:700;color:#1D2129">📅 对账日期范围</span>
        <div style="display:flex;align-items:center;gap:8px">
          <input class="filter-select" type="date" id="reconStart" value="${reconDateStart}" onchange="updateDateRange()" style="padding:8px 12px;border:1.5px solid #E5E6EB;border-radius:10px;font-size:13px">
          <span style="color:#86909C">至</span>
          <input class="filter-select" type="date" id="reconEnd" value="${reconDateEnd}" onchange="updateDateRange()" style="padding:8px 12px;border:1.5px solid #E5E6EB;border-radius:10px;font-size:13px">
        </div>
        <button class="btn btn-sm btn-ghost" onclick="quickDateRange('thisMonth')" style="font-size:11px;padding:5px 12px;border:1.5px solid #E5E6EB;border-radius:8px">本月</button>
        <button class="btn btn-sm btn-ghost" onclick="quickDateRange('lastMonth')" style="font-size:11px;padding:5px 12px;border:1.5px solid #E5E6EB;border-radius:8px">上月</button>
        <button class="btn btn-sm btn-ghost" onclick="quickDateRange('last3')" style="font-size:11px;padding:5px 12px;border:1.5px solid #E5E6EB;border-radius:8px">近3个月</button>
        <button class="btn btn-sm btn-primary" onclick="updateDateRange()" style="font-size:11px;padding:5px 12px">查询</button>
      </div>

      <div id="reconcileContent">
        <!-- 由 updateDateRange() 渲染 -->
        <div style="text-align:center;padding:30px;color:#86909C">选择日期范围后点击「查询」开始对账</div>
      </div>

      <!-- 数据来源 -->
      <div style="margin-top:12px;display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#86909C;padding:10px 14px;background:#FFF7E8;border-radius:8px">
        <span>收入来源：${billImportRecords.map(function(r) { return r.bank + ' ' + r.fileName; }).join('、')}</span>
        <span>支出来源：数据分析 → 支出分析模块</span>
      </div>
    </div>

    <!-- 消费明细 -->
    <div class="card">
      <div class="card-header">
        <div class="card-title">📝 消费明细记录${hasData ? '' : ' <span style="color:#86909C;font-weight:400;font-size:12px">（勾选账单后显示）</span>'}</div>
      </div>
      <div class="search-bar">
        <input class="filter-select" type="date" style="padding:8px 12px;border:1.5px solid #E5E6EB;border-radius:10px;font-size:13px" id="mealDateFilter" onchange="filterMealRecords()">
        <select class="filter-select" id="mealTypeFilter" onchange="filterMealRecords()">
          <option value="">全部类型</option>
          <option value="消费">消费</option>
          <option value="退款">退款</option>
        </select>
        <select class="filter-select" id="mealMealFilter" onchange="filterMealRecords()">
          <option value="">全部餐次</option>
          <option value="早餐">早餐</option>
          <option value="午餐">午餐</option>
          <option value="晚餐">晚餐</option>
        </select>
        <input class="filter-select" type="text" placeholder="搜索卡号/账户名" style="padding:8px 12px;border:1.5px solid #E5E6EB;border-radius:10px;font-size:13px;min-width:160px" id="mealSearchInput" oninput="filterMealRecords()">
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr>
            <th>交易日期</th><th>时间</th><th>餐次</th>
            <th>卡号后四位</th><th>账户名称</th><th>类型</th><th>金额(元)</th>
            <th>余额(元)</th><th>终端编号</th><th>参考号</th>
          </tr></thead>
          <tbody id="mealRecordBody">${renderMealRecordRows(checkedData)}</tbody>
        </table>
      </div>
      ${recordSummary}
    </div>
    ` : `
    <!-- 无数据提示 -->
    <div class="card">
      <div style="text-align:center;padding:60px 20px;color:#86909C">
        <div style="font-size:48px;margin-bottom:16px">📊</div>
        <div style="font-size:16px;font-weight:600;color:#1D2129;margin-bottom:8px">开始周期对账</div>
        <div style="margin-bottom:20px">导入银行账单后，系统将自动汇总消费收入并与运营支出进行对账</div>
      </div>
    </div>
    `}
  `;

  // 自动渲染一次对账内容（使用默认日期范围）
  if (hasData) {
    setTimeout(function() { updateDateRange(); }, 50);
  }
}

// ========== 日期范围操作 ==========
function quickDateRange(type) {
  var now = new Date();
  if (type === 'thisMonth') {
    reconDateStart = fmtDate(new Date(now.getFullYear(), now.getMonth(), 1));
    reconDateEnd = fmtDate(now);
  } else if (type === 'lastMonth') {
    reconDateStart = fmtDate(new Date(now.getFullYear(), now.getMonth() - 1, 1));
    reconDateEnd = fmtDate(new Date(now.getFullYear(), now.getMonth(), 0));
  } else if (type === 'last3') {
    reconDateStart = fmtDate(new Date(now.getFullYear(), now.getMonth() - 2, 1));
    reconDateEnd = fmtDate(now);
  }
  var s = document.getElementById('reconStart');
  var e = document.getElementById('reconEnd');
  if (s) s.value = reconDateStart;
  if (e) e.value = reconDateEnd;
  updateDateRange();
}

function updateDateRange() {
  var s = document.getElementById('reconStart');
  var e = document.getElementById('reconEnd');
  if (s) reconDateStart = s.value;
  if (e) reconDateEnd = e.value;
  if (!reconDateStart || !reconDateEnd) return;
  renderReconcileContent();
}

// ========== 收支对账内容渲染 ==========
function renderReconcileContent() {
  var container = document.getElementById('reconcileContent');
  if (!container) return;

  var dates = genDateList(reconDateStart, reconDateEnd);
  if (dates.length === 0) {
    container.innerHTML = '<div style="text-align:center;padding:30px;color:#86909C">日期范围无效，请重新选择</div>';
    return;
  }

  var currentSchool = '城关小学';

  // 获取选中类别的支出（按日期范围过滤）
  var selectedCats = reconExpenseCategories.filter(function(c) { return c.checked; }).map(function(c) { return c.name; });
  var expenses = (typeof expenseData !== 'undefined' && Array.isArray(expenseData))
    ? expenseData.filter(function(ex) {
        return ex.school === currentSchool &&
               selectedCats.indexOf(ex.category) >= 0 &&
               ex.date >= reconDateStart &&
               ex.date <= reconDateEnd;
      })
    : [];

  // 按日期过滤账单收入（仅勾选账单）
  var checkedBills = getCheckedBillData();
  var filteredBills = checkedBills.filter(function(b) {
    return b.transDate >= reconDateStart && b.transDate <= reconDateEnd;
  });
  var hasCheckedBills = checkedBills.length > 0;
  var rangeConsume = filteredBills.filter(function(b) { return b.transType === '消费'; });
  var rangeRefunds = filteredBills.filter(function(b) { return b.transType === '退款'; });
  var rangeIncome = rangeConsume.reduce(function(s, b) { return s + (parseFloat(b.transAmount) || 0); }, 0);
  var rangeRefundAmt = rangeRefunds.reduce(function(s, b) { return s + Math.abs(parseFloat(b.transAmount) || 0); }, 0);
  var rangeNetIncome = rangeIncome - rangeRefundAmt;

  // 总支出（只计算勾选类别的支出）
  var rangeExpense = expenses.reduce(function(s, e) { return s + (e.amount || 0); }, 0);
  var balance = rangeNetIncome - rangeExpense;
  var balColor = balance >= 0 ? '#00B42A' : '#F53F3F';
  var balLabel = balance >= 0 ? '结余' : '超支';

  // 支出分类汇总
  var expByCategory = {};
  expenses.forEach(function(e) {
    if (!expByCategory[e.category]) expByCategory[e.category] = 0;
    expByCategory[e.category] += (e.amount || 0);
  });

  // 支出分类勾选HTML
  var catCheckboxes = '<div style="display:flex;flex-wrap:wrap;gap:6px 14px">';
  reconExpenseCategories.forEach(function(cat, i) {
    var amt = expByCategory[cat.name] || 0;
    catCheckboxes += '<label style="display:flex;align-items:center;gap:6px;font-size:12px;cursor:pointer;user-select:none;padding:5px 10px;border-radius:8px;' +
      (cat.checked ? 'background:#E8EFFF;color:#165DFF;font-weight:600;border:1.5px solid #165DFF' : 'background:#F7F8FA;color:#86909C;border:1.5px solid transparent') +
      '">' +
      '<input type="checkbox" ' + (cat.checked ? 'checked' : '') + ' onchange="toggleReconExpenseCat(' + i + ')" style="margin:0;width:14px;height:14px;cursor:pointer">' +
      '<span>' + cat.icon + ' ' + cat.name + '</span>' +
      (amt > 0 ? ' <span style="opacity:0.8;font-size:11px">¥' + amt.toLocaleString() + '</span>' : '') +
      '</label>';
  });
  catCheckboxes += '</div>';

  // 每日收支明细
  var dailyRows = '';
  var cumIncome = 0, cumExpense = 0;
  dates.forEach(function(date) {
    var dayBills = filteredBills.filter(function(b) { return b.transDate === date; });
    var dayConsume = dayBills.filter(function(b) { return b.transType === '消费'; });
    var dayRefunds = dayBills.filter(function(b) { return b.transType === '退款'; });
    var dayIncome = dayConsume.reduce(function(s, b) { return s + (parseFloat(b.transAmount) || 0); }, 0);
    var dayRefund = dayRefunds.reduce(function(s, b) { return s + Math.abs(parseFloat(b.transAmount) || 0); }, 0);
    var dayNet = dayIncome - dayRefund;

    // 当日真实支出（按日期过滤）
    var dayExp = expenses.filter(function(e) { return e.date === date; })
      .reduce(function(s, e) { return s + (e.amount || 0); }, 0);

    cumIncome += dayNet;
    cumExpense += dayExp;
    var cumBal = cumIncome - cumExpense;

    var weekday = ['日', '一', '二', '三', '四', '五', '六'][parseDate(date).getDay()];
    var isWeekend = weekday === '六' || weekday === '日';
    var rowBg = isWeekend ? 'background:#FAFBFC' : '';

    dailyRows += '<tr style="' + rowBg + '">' +
      '<td style="font-weight:600;font-size:12px">' + date + ' <span style="color:#86909C;font-weight:400">周' + weekday + '</span></td>' +
      '<td style="color:#00B42A;font-weight:600;font-size:12px">¥' + dayNet.toFixed(2) + '</td>' +
      '<td style="font-size:11px;color:#86909C">' + dayConsume.length + '笔 / ¥' + dayIncome.toFixed(2) + '</td>' +
      '<td style="font-size:11px;color:#86909C">' + (dayRefunds.length > 0 ? dayRefunds.length + '笔 / -¥' + dayRefund.toFixed(2) : '—') + '</td>' +
      '<td style="color:#F53F3F;font-weight:600;font-size:12px">¥' + dayExp.toFixed(2) + '</td>' +
      '<td style="font-weight:700;font-size:12px;color:' + (cumBal >= 0 ? '#00B42A' : '#F53F3F') + '">' + (cumBal >= 0 ? '+' : '') + '¥' + cumBal.toFixed(2) + '</td>' +
      '</tr>';
  });

  container.innerHTML = `
    <!-- 收入 vs 支出 核心对比 -->
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:16px">
      <div style="background:#E8F8ED;border-radius:12px;padding:20px">
        <div style="font-size:13px;color:#86909C;margin-bottom:6px">💵 银行净收入（${dates[0]} ~ ${dates[dates.length - 1]}）</div>
        <div style="font-size:28px;font-weight:800;color:#00B42A">¥${rangeNetIncome.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
        <div style="margin-top:10px;display:flex;gap:16px;font-size:12px;color:#4E5969">
          <span>消费：<b>${rangeConsume.length}</b> 笔 / ¥${rangeIncome.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
          <span>退款：<b>${rangeRefunds.length}</b> 笔 / ¥${rangeRefundAmt.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
        </div>
      </div>
      <div style="background:#FFECE8;border-radius:12px;padding:20px">
        <div style="font-size:13px;color:#86909C;margin-bottom:6px">📋 已选支出合计</div>
        <div style="font-size:28px;font-weight:800;color:#F53F3F">¥${rangeExpense.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
        <div style="margin-top:10px;font-size:12px;color:#4E5969">
          <span>已选 <b>${selectedCats.length}</b> 个类别，共 ${Object.keys(expByCategory).length} 个有数据</span>
        </div>
        <div style="margin-top:6px;font-size:11px;color:#86909C">收支比率：${rangeExpense > 0 ? (rangeNetIncome / rangeExpense * 100).toFixed(1) + '%' : '—'}</div>
      </div>
    </div>

    <!-- 支出分类勾选 -->
    <div style="margin-bottom:16px">
      <div style="font-size:13px;font-weight:700;margin-bottom:8px;color:#1D2129">支出分类（勾选参与对账的类别）</div>
      ${catCheckboxes}
    </div>

    <!-- 结余 -->
    <div style="display:flex;justify-content:space-between;align-items:center;padding:16px 20px;border-radius:12px;background:${balance >= 0 ? '#E8F8ED' : '#FFECE8'};margin-bottom:16px">
      <div>
        <span style="font-size:16px;font-weight:700;color:${balColor}">${balance >= 0 ? '✅ 结余' : '⚠️ 超支'}</span>
        <div style="font-size:11px;color:#86909C;margin-top:2px">银行净收入 ¥${rangeNetIncome.toFixed(2)} - 已选支出 ¥${rangeExpense.toFixed(2)}</div>
      </div>
      <span style="font-size:24px;font-weight:800;color:${balColor}">${balance >= 0 ? '+' : ''}¥${balance.toFixed(2)}</span>
    </div>

    <!-- 每日收支明细 -->
    <div style="font-size:14px;font-weight:700;margin-bottom:10px;color:#1D2129">📅 每日收支明细（${dates.length} 天）</div>
    <div class="table-wrap" style="max-height:420px;overflow-y:auto;border-radius:10px;border:1px solid #E5E6EB">
      <table style="position:sticky;top:0;z-index:1">
        <thead style="position:sticky;top:0;background:#fff;z-index:2">
          <tr>
            <th style="min-width:140px">日期</th>
            <th>当日净收入</th>
            <th>消费</th>
            <th>退款</th>
            <th>日均支出</th>
            <th>累计结余</th>
          </tr>
        </thead>
        <tbody>${dailyRows}</tbody>
      </table>
    </div>
  `;
}

// ========== 支出类别勾选切换 ==========
function toggleReconExpenseCat(idx) {
  reconExpenseCategories[idx].checked = !reconExpenseCategories[idx].checked;
  renderReconcileContent();
}

// ========== 消费记录行渲染 ==========
function renderMealRecordRows(data) {
  return data.map(function(b) {
    var isRefund = b.transType === '退款';
    var amtColor = isRefund ? '#F53F3F' : '#00B42A';
    var amtPrefix = isRefund ? '-' : '';
    var mealBadge = b.mealType === '早餐' ? 'badge-warning' : b.mealType === '晚餐' ? 'badge-purple' : 'badge-blue';
    var rowBg = isRefund ? 'background:#FFF5F5' : '';
    return '<tr style="' + rowBg + '">' +
      '<td>' + b.transDate + '</td>' +
      '<td style="color:#86909C;font-size:12px">' + b.transTime + '</td>' +
      '<td>' + (b.mealType ? '<span class="badge ' + mealBadge + '" style="font-size:11px">' + b.mealType + '</span>' : '—') + '</td>' +
      '<td style="font-family:monospace;font-weight:600;color:#165DFF">****' + b.cardNo + '</td>' +
      '<td style="font-weight:600">' + b.accountName + '</td>' +
      '<td><span class="badge ' + (isRefund ? 'badge-danger' : 'badge-success') + ' badge-dot">' + b.transType + '</span></td>' +
      '<td style="font-weight:700;color:' + amtColor + '">' + amtPrefix + '¥' + Math.abs(parseFloat(b.transAmount) || 0).toFixed(2) + '</td>' +
      '<td style="color:#86909C;font-size:12px">' + (b.balance ? '¥' + parseFloat(b.balance).toFixed(2) : '—') + '</td>' +
      '<td style="color:#86909C;font-size:11px;font-family:monospace">' + (b.terminalNo || '—') + '</td>' +
      '<td style="color:#86909C;font-size:11px;font-family:monospace">' + (b.refNo || '—') + '</td>' +
    '</tr>';
  }).join('');
}

// ========== 对账操作 ==========
function markReconcile(recordIdx, status) {
  var r = billImportRecords[recordIdx];
  if (r) r.reconcileStatus = status;
  if (status === '待核对') {
    showToast('对账状态已重置为「待核对」', 'success');
  } else if (status === '已核对') {
    showToast('✅ 对账已确认，可点击「导出明细」下载报告', 'success');
  }
  renderMeal();
}

function exportReconcileDetail() {
  showToast('📄 对账明细报告导出成功（模拟）', 'success');
}

// ========== 导入银行账单弹窗 ==========
function showImportBill() {
  showModal('📥 导入银行账单', `
    <div style="background:#E8EFFF;border-radius:10px;padding:14px;margin-bottom:14px">
      <div style="font-size:13px;color:#165DFF;font-weight:600;margin-bottom:6px">操作步骤</div>
      <div style="font-size:13px;color:#4E5969;line-height:1.8">
        1. 登录银行企业网银，导出交易流水明细（Excel/CSV）<br>
        2. 填写账单号并上传账单文件<br>
        3. 系统自动识别列名并解析生成消费记录
      </div>
    </div>

    <div class="form-row" style="margin-bottom:14px">
      <div class="form-group">
        <label class="form-label">账单号 <span style="color:#F53F3F">*</span></label>
        <input class="form-control" type="text" id="billNoInput" placeholder="请输入银行账单编号" style="font-size:13px">
      </div>
      <div class="form-group">
        <label class="form-label">账单周期（开始）<span style="color:#F53F3F">*</span></label>
        <input class="form-control" type="date" id="billPeriodStart" value="2026-04-01">
      </div>
      <div class="form-group">
        <label class="form-label">账单周期（结束）<span style="color:#F53F3F">*</span></label>
        <input class="form-control" type="date" id="billPeriodEnd" value="2026-04-30">
      </div>
      <div class="form-group">
        <label class="form-label">开户银行 <span style="color:#F53F3F">*</span></label>
        <select class="form-control" id="billBankInput">
          <option>中国农业银行</option><option>中国工商银行</option><option>中国建设银行</option><option>中国银行</option><option>陕西省农村信用社</option><option>招商银行</option><option>其他</option>
        </select>
      </div>
    </div>

    <div style="border:2px dashed #C9CDD4;border-radius:12px;padding:32px;text-align:center;cursor:pointer;transition:all 0.2s" onmouseover="this.style.borderColor='#165DFF';this.style.background='#F7F9FF'" onmouseout="this.style.borderColor='#C9CDD4';this.style.background=''" onclick="simulateBillImport()">
      <div style="font-size:32px;margin-bottom:8px">📂</div>
      <div style="font-weight:600;color:#1D2129;margin-bottom:4px">点击上传账单文件</div>
      <div style="font-size:12px;color:#86909C">支持 .xlsx / .xls / .csv，单次最大 10MB</div>
      <div style="font-size:11px;color:#86909C;margin-top:6px">点击此区域可直接使用模拟数据导入</div>
    </div>
  `, '确认导入', function() { simulateBillImport(); }, '取消');
}

// ========== 模拟导入 ==========
function simulateBillImport() {
  var billNoEl = document.getElementById('billNoInput');
  var startEl = document.getElementById('billPeriodStart');
  var endEl = document.getElementById('billPeriodEnd');
  var bankEl = document.getElementById('billBankInput');

  var billNo = billNoEl ? billNoEl.value.trim() : '';
  if (!billNo) {
    showToast('请填写账单号', 'warning');
    if (billNoEl) billNoEl.focus();
    return;
  }

  var startVal = startEl ? startEl.value : '2026-04-01';
  var endVal = endEl ? endEl.value : '2026-04-30';
  var bankName = bankEl ? bankEl.value : '中国农业银行';

  // 生成账单周期标签
  var sParts = startVal.split('-'), eParts = endVal.split('-');
  var periodLabel = sParts[1] + '/' + sParts[2] + ' ~ ' + eParts[1] + '/' + eParts[2];
  var fileLabel = startVal.replace(/-/g, '') + '-' + endVal.replace(/-/g, '');

  // 生成日期范围内的模拟数据
  var billDates = genDateList(startVal, endVal);
  if (billDates.length === 0) {
    showToast('账单周期无效，请检查日期', 'warning');
    return;
  }

  var names = ['张三','李四','王五','赵六','钱七','孙八','周九','吴十','郑芳','冯娜','陈明','杨柳','朱磊','秦刚','许红','何丽','吕强','施洋','张伟','李娜'];
  var newBills = [];
  var batchId = 'batch_' + Date.now();

  billDates.forEach(function(date) {
    var dayCount = 10 + Math.floor(Math.random() * 10);
    for (var i = 0; i < dayCount; i++) {
      var hour = Math.random() < 0.3 ? (7 + Math.floor(Math.random() * 2)) : Math.random() < 0.85 ? (11 + Math.floor(Math.random() * 2)) : (17 + Math.floor(Math.random() * 2));
      var min = Math.floor(Math.random() * 60);
      var sec = Math.floor(Math.random() * 60);
      var isRefund = Math.random() < 0.04;
      var amount = isRefund ? -(3 + Math.random() * 10) : (3 + Math.random() * 15);
      var mealType = hour < 10 ? '早餐' : hour < 15 ? '午餐' : '晚餐';
      newBills.push({
        transDate: date,
        transTime: String(hour).padStart(2, '0') + ':' + String(min).padStart(2, '0') + ':' + String(sec).padStart(2, '0'),
        mealType: mealType,
        cardNo: String(1000 + Math.floor(Math.random() * 9000)),
        accountName: names[Math.floor(Math.random() * names.length)],
        transType: isRefund ? '退款' : '消费',
        transAmount: amount.toFixed(2),
        balance: (500 + Math.random() * 2000).toFixed(2),
        terminalNo: 'POS-001',
        refNo: String(100000000 + Math.floor(Math.random() * 900000000)),
        summary: '城关小学食堂' + mealType,
        batchId: batchId
      });
    }
  });

  // 追加到全局数据
  bankBillData = bankBillData.concat(newBills);
  bankBillData.sort(function(a, b) { return a.transDate.localeCompare(b.transDate); });

  var consume = newBills.filter(function(b) { return b.transType === '消费'; });
  var refunds = newBills.filter(function(b) { return b.transType === '退款'; });
  var cAmount = consume.reduce(function(s, b) { return s + (parseFloat(b.transAmount) || 0); }, 0);
  var rAmount = refunds.reduce(function(s, b) { return s + Math.abs(parseFloat(b.transAmount) || 0); }, 0);

  billImportRecords.push({
    billNo: billNo,
    importTime: new Date().toLocaleString('zh-CN'),
    month: periodLabel,
    bank: bankName,
    fileName: bankName + '_交易流水_' + fileLabel + '.xlsx',
    count: newBills.length,
    consumeAmount: Math.round(cAmount),
    refundCount: refunds.length,
    refundAmount: Math.round(rAmount),
    netAmount: Math.round(cAmount - rAmount),
    reconcileStatus: '待核对',
    checked: true,
    batchId: batchId
  });

  closeModal();
  showToast('账单导入成功，新增 ' + newBills.length + ' 条交易记录（' + periodLabel + '）', 'success');
  renderMeal();
}

// ========== 删除导入记录 ==========
function deleteBillImport(idx) {
  var r = billImportRecords[idx];
  if (!r) return;
  if (confirm('确认删除账单「' + r.billNo + '」？删除后对应数据也会被清除，此操作不可恢复。')) {
    billImportRecords.splice(idx, 1);
    bankBillData = [];
    reconDateStart = '';
    reconDateEnd = '';
    showToast('导入记录已删除', 'success');
    renderMeal();
  }
}

// ========== 筛选 ==========
function filterMealRecords() {
  var data = getCheckedBillData().slice();
  var dateVal = document.getElementById('mealDateFilter').value;
  var typeVal = document.getElementById('mealTypeFilter').value;
  var mealVal = document.getElementById('mealMealFilter').value;
  var search = document.getElementById('mealSearchInput').value.trim().toLowerCase();

  if (dateVal) data = data.filter(function(b) { return b.transDate === dateVal; });
  if (typeVal) data = data.filter(function(b) { return b.transType === typeVal; });
  if (mealVal) data = data.filter(function(b) { return b.mealType === mealVal; });
  if (search) data = data.filter(function(b) { return b.cardNo.includes(search) || b.accountName.toLowerCase().includes(search); });

  document.getElementById('mealRecordBody').innerHTML = renderMealRecordRows(data);
}
