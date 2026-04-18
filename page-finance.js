// ===== 财务管理 - 供应商采购结算 =====
// 功能：学校按月核对供应商采购数据，财务统一结算

// 结算单数据存储
let financeSettlements = JSON.parse(localStorage.getItem('financeSettlements') || '[]');

function saveFinanceSettlements() {
  localStorage.setItem('financeSettlements', JSON.stringify(financeSettlements));
}

// 生成结算单ID
function generateSettlementId() {
  return 'SET' + Date.now().toString(36).toUpperCase();
}

// 渲染财务管理主页面
function renderFinance() {
  const el = document.getElementById('page-finance');
  if (!el) {
    console.error('page-finance element not found');
    return;
  }
  
  const now = new Date();
  const defaultMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const currentSchool = '城关小学';
  
  el.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <div class="page-title">供应商采购结算</div>
        <div class="page-subtitle">按月核对采购数据 · 财务统一结算</div>
      </div>
      <div class="page-actions">
        <button class="btn btn-primary" onclick="showCreateSettlementModal()">
          <span style="margin-right:4px">➕</span>新增结算单
        </button>
      </div>
    </div>

    <!-- 月份选择器 -->
    <div class="card" style="margin-bottom:16px">
      <div style="display:flex;align-items:center;gap:16px;padding:16px">
        <div style="display:flex;align-items:center;gap:12px">
          <label style="font-size:14px;font-weight:600;color:#1D2129">结算月份：</label>
          <input type="month" id="financeMonthInput" class="form-control" value="${defaultMonth}" 
            style="width:160px" onchange="updateFinanceSummary()">
        </div>
        <div style="flex:1"></div>
        <div style="display:flex;align-items:center;gap:8px;font-size:13px;color:#86909C">
          <span>当前学校：</span>
          <span style="font-weight:600;color:#165DFF">${currentSchool}</span>
        </div>
      </div>
    </div>

    <!-- 供应商结算列表 -->
    <div class="card">
      <div class="card-header">
        <div class="card-title">📋 供应商结算列表</div>
      </div>
      <div id="financeSupplierList" style="padding:16px">
        <div style="text-align:center;padding:40px;color:#86909C">
          <div style="font-size:32px;margin-bottom:12px">📅</div>
          <div>请选择月份查看结算数据</div>
        </div>
      </div>
    </div>
  `;
  
  setTimeout(() => {
    updateFinanceSummary();
  }, 100);
}

// 更新财务汇总数据
function updateFinanceSummary() {
  const monthInput = document.getElementById('financeMonthInput');
  const yearMonth = monthInput ? monthInput.value : '';
  if (!yearMonth) return;
  
  const currentSchool = '城关小学';
  
  // 获取该月份的结算单
  const monthSettlements = financeSettlements.filter(s => 
    s.yearMonth === yearMonth && s.schoolName === currentSchool
  );
  
  const supplierList = document.getElementById('financeSupplierList');
  
  // 渲染结算列表
  if (supplierList) {
    const listHtml = monthSettlements.length === 0 
      ? `<div style="text-align:center;padding:40px;color:#86909C">
          <div style="font-size:32px;margin-bottom:12px">📦</div>
          <div>${yearMonth} 月暂无结算单</div>
          <div style="font-size:13px;margin-top:8px">点击右上角「新增结算单」创建</div>
        </div>`
      : renderSettlementList(monthSettlements);
    supplierList.innerHTML = listHtml;
  }
}

// 渲染结算列表
function renderSettlementList(settlements) {
  const statusConfig = {
    'pending': { label: '待核对', class: 'badge-warning', color: '#FF7D00' },
    'confirmed': { label: '已核对', class: 'badge-success', color: '#00B42A' },
    'paid': { label: '已结算', class: 'badge-primary', color: '#165DFF' }
  };
  
  return `
    <div style="display:flex;flex-direction:column;gap:12px">
      ${settlements.map(item => {
        const status = statusConfig[item.status] || statusConfig['pending'];
        const supplier = typeof suppliersData !== 'undefined' ? suppliersData.find(s => s.id === item.supplierId) : null;
        return `
          <div style="background:#FAFBFC;border:1px solid #E5E6EB;border-radius:12px;padding:16px;transition:all 0.2s" 
               onmouseover="this.style.borderColor='#C9D4FF'" onmouseout="this.style.borderColor='#E5E6EB'">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
              <div style="display:flex;align-items:center;gap:12px">
                <div style="width:44px;height:44px;border-radius:10px;background:${supplier ? (supplier.cat==='米面油'?'#EBF0FF':supplier.cat==='蔬菜'?'#E8F8ED':supplier.cat==='肉类'?'#FFECEC':supplier.cat==='蛋类'?'#FFF3E8':'#F2E8FF') : '#F7F8FA'};display:flex;align-items:center;justify-content:center;font-size:20px">
                  ${supplier ? ({'米面油':'🌾','蔬菜':'🥦','肉类':'🥩','蛋类':'🥚','奶类':'🥛'}[supplier.cat]||'📦') : '📦'}
                </div>
                <div>
                  <div style="font-size:15px;font-weight:700;color:#1D2129">${item.supplierName}</div>
                  <div style="font-size:12px;color:#86909C;margin-top:4px">${item.totalBatches} 笔入库 · ${item.orders.length} 个订单 · 结算单号: ${item.id}</div>
                </div>
              </div>
              <span class="badge ${status.class}" style="font-size:12px;padding:4px 12px">${status.label}</span>
            </div>
            
            <div style="display:flex;align-items:center;justify-content:space-between;padding:12px;background:#F7F8FA;border-radius:8px;margin-bottom:12px">
              <div>
                <div style="font-size:12px;color:#86909C;margin-bottom:2px">应付金额</div>
                <div style="font-size:22px;font-weight:800;color:#F53F3F">¥${item.totalAmount.toLocaleString('zh-CN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
              </div>
              <div style="text-align:right">
                <div style="font-size:12px;color:#86909C;margin-bottom:2px">结算方式</div>
                <div style="font-size:14px;font-weight:600;color:#1D2129">${item.settlementMethod || '月结'}</div>
              </div>
            </div>
            
            <div style="display:flex;gap:10px">
              <button class="btn btn-sm btn-primary" onclick="showSettlementDetail('${item.id}')">
                查看明细
              </button>
              <button class="btn btn-sm btn-secondary" onclick="exportSettlement('${item.id}')">
                导出对账单
              </button>
              ${item.status === 'pending' ? `
                <button class="btn btn-sm btn-success" onclick="confirmSettlement('${item.id}')">
                  标记已核对
                </button>
              ` : ''}
              ${item.status === 'confirmed' ? `
                <button class="btn btn-sm btn-ghost" style="color:#165DFF" onclick="markSettlementPaid('${item.id}')">
                  标记已结算
                </button>
              ` : ''}
              <button class="btn btn-sm btn-danger" onclick="deleteSettlement('${item.id}')">
                删除
              </button>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

// 显示新增结算单弹窗
function showCreateSettlementModal() {
  if (typeof suppliersData === 'undefined' || suppliersData.length === 0) {
    showToast('暂无供应商数据', 'warning');
    return;
  }
  
  const yearMonth = document.getElementById('financeMonthInput')?.value || new Date().toISOString().slice(0, 7);
  
  const html = `
    <div style="max-height:520px;overflow-y:auto;padding-right:8px">
      <div class="form-group">
        <label class="form-label">选择供应商 <span style="color:#F53F3F">*</span></label>
        <select class="form-control" id="settlementSupplier" onchange="onSupplierChange()">
          <option value="">请选择供应商</option>
          ${suppliersData.map(s => `<option value="${s.id}">${s.name}</option>`).join('')}
        </select>
      </div>
      
      <div class="form-group">
        <label class="form-label">结算月份</label>
        <input type="month" class="form-control" id="settlementMonth" value="${yearMonth}">
      </div>
      
      <div class="form-group">
        <label class="form-label">结算方式</label>
        <select class="form-control" id="settlementMethod">
          <option value="月结">月结</option>
          <option value="现结">现结</option>
          <option value="季结">季结</option>
        </select>
      </div>
      
      <div class="form-group">
        <label class="form-label">备注</label>
        <textarea class="form-control" id="settlementRemark" rows="2" placeholder="选填"></textarea>
      </div>
      
      <div id="availableOrdersSection" style="display:none">
        <div style="font-size:14px;font-weight:600;color:#1D2129;margin-bottom:12px">📋 可选采购订单</div>
        <div id="availableOrdersList" style="display:flex;flex-direction:column;gap:8px;max-height:300px;overflow-y:auto">
          <!-- 动态加载 -->
        </div>
      </div>
    </div>
  `;
  
  showModal(
    '新增结算单',
    html,
    '创建结算单',
    () => {
      createSettlement();
    }
  );
}

// 供应商选择变化时加载可选订单
function onSupplierChange() {
  const supplierId = document.getElementById('settlementSupplier')?.value;
  const ordersSection = document.getElementById('availableOrdersSection');
  const ordersList = document.getElementById('availableOrdersList');
  
  if (!supplierId || !ordersList) {
    if (ordersSection) ordersSection.style.display = 'none';
    return;
  }
  
  const supplier = suppliersData.find(s => s.id === supplierId);
  if (!supplier) return;
  
  // 获取该供应商的入库记录
  const yearMonth = document.getElementById('settlementMonth')?.value;
  const availableOrders = getAvailableOrdersForSupplier(supplierId, yearMonth);
  
  if (availableOrders.length === 0) {
    ordersList.innerHTML = `
      <div style="text-align:center;padding:20px;color:#86909C;background:#F7F8FA;border-radius:8px">
        <div style="font-size:24px;margin-bottom:8px">📭</div>
        <div>该供应商暂无未结算的采购订单</div>
      </div>
    `;
  } else {
    ordersList.innerHTML = availableOrders.map(order => `
      <label style="display:block;padding:12px;background:#F7F8FA;border-radius:8px;cursor:pointer;border:2px solid transparent;transition:all 0.2s" 
             onmouseover="this.style.borderColor='#C9D4FF'" onmouseout="this.style.borderColor='transparent'">
        <div style="display:flex;align-items:flex-start;gap:10px">
          <input type="checkbox" name="selectedOrders" value="${order.orderId}" data-order='${JSON.stringify(order).replace(/'/g, "&#39;")}' style="width:18px;height:18px;margin-top:2px">
          <div style="flex:1">
            <!-- 订单头部 -->
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
              <span style="font-family:monospace;font-size:13px;font-weight:600;color:#165DFF">${order.orderId}</span>
              <span style="font-size:12px;color:#86909C">${order.date}</span>
            </div>
            
            <!-- 食材明细表格 -->
            <table style="width:100%;border-collapse:collapse;font-size:11px;margin-bottom:8px;background:#fff;border-radius:6px;overflow:hidden">
              <thead>
                <tr style="background:#F2F3F5">
                  <th style="padding:6px 8px;text-align:left;font-weight:600;color:#4E5969">食材</th>
                  <th style="padding:6px 8px;text-align:center;font-weight:600;color:#4E5969">规格</th>
                  <th style="padding:6px 8px;text-align:right;font-weight:600;color:#4E5969">数量</th>
                  <th style="padding:6px 8px;text-align:right;font-weight:600;color:#4E5969">单价</th>
                  <th style="padding:6px 8px;text-align:right;font-weight:600;color:#4E5969">金额</th>
                </tr>
              </thead>
              <tbody>
                ${order.items.map(item => `
                  <tr style="border-bottom:1px solid #F2F3F5">
                    <td style="padding:6px 8px">
                      <div style="display:flex;align-items:center;gap:4px">
                        <span style="font-size:9px;background:${item.category === '肉类' ? '#FFF2F0' : item.category === '蔬菜' ? '#F0FFF4' : item.category === '粮油' ? '#FFF7E6' : '#F0F5FF'};color:${item.category === '肉类' ? '#FF4D4F' : item.category === '蔬菜' ? '#00B42A' : item.category === '粮油' ? '#FA8C16' : '#165DFF'};padding:1px 4px;border-radius:2px">${item.category || '其他'}</span>
                        <span style="color:#1D2129">${item.name}</span>
                      </div>
                    </td>
                    <td style="padding:6px 8px;text-align:center;color:#86909C">${item.spec || '-'}</td>
                    <td style="padding:6px 8px;text-align:right;color:#1D2129">${item.qty}</td>
                    <td style="padding:6px 8px;text-align:right;color:#86909C">${item.supplierQuote || '-'}</td>
                    <td style="padding:6px 8px;text-align:right;font-weight:600;color:#F53F3F">¥${(item.calculatedAmount || 0).toFixed(2)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
            
            <!-- 订单底部汇总 -->
            <div style="display:flex;justify-content:space-between;align-items:center;padding-top:8px;border-top:1px dashed #E5E6EB">
              <div style="font-size:11px;color:#86909C">
                <span>入库单: <span style="color:#4E5969;font-family:monospace">${order.batchNo || '-'}</span></span>
                <span style="margin-left:12px">入库时间: <span style="color:#4E5969">${order.inTime || '-'}</span></span>
              </div>
              <div style="font-size:13px;font-weight:700;color:#F53F3F">¥${order.totalAmount.toFixed(2)}</div>
            </div>
          </div>
        </div>
      </label>
    `).join('');
  }
  
  ordersSection.style.display = 'block';
}

// 获取供应商可用的采购订单
function getAvailableOrdersForSupplier(supplierId, yearMonth) {
  if (typeof invData === 'undefined' || typeof suppliersData === 'undefined') return [];
  
  const supplier = suppliersData.find(s => s.id === supplierId);
  if (!supplier) return [];
  
  // 获取已结算的订单ID列表
  const settledOrderIds = new Set();
  financeSettlements.forEach(settlement => {
    settlement.orders.forEach(order => {
      settledOrderIds.add(order.orderId);
    });
  });
  
  // 筛选该供应商的入库记录
  const records = invData.filter(r => {
    if (r.type !== '入库') return false;
    if (r.supplier !== supplier.name) return false;
    if (yearMonth && !r.date?.startsWith(yearMonth)) return false;
    return true;
  });
  
  // 按订单分组
  const orderMap = {};
  records.forEach(r => {
    const orderId = r.orderId || '未关联订单';
    if (settledOrderIds.has(orderId)) return; // 跳过已结算的
    
    if (!orderMap[orderId]) {
      orderMap[orderId] = {
        orderId: orderId,
        date: r.date,
        items: [],
        totalAmount: 0,
        batchNo: null,  // 入库单号
        inTime: null    // 入库时间
      };
    }
    
    let amount = 0;
    if (r.supplierQuote) {
      const match = r.supplierQuote.match(/¥([\d.]+)/);
      if (match) {
        const unitPrice = parseFloat(match[1]);
        const qtyMatch = r.qty.match(/([\d.]+)/);
        if (qtyMatch) {
          amount = unitPrice * parseFloat(qtyMatch[1]);
        }
      }
    }
    
    // 生成入库单号（格式：RK + 日期 + 序号）
    const batchNo = `RK${r.date.replace(/-/g, '')}${r.time?.replace(/:/g, '') || '0000'}`;
    // 入库时间
    const inTime = `${r.date} ${r.time || '00:00'}`;
    
    orderMap[orderId].items.push({
      ...r, 
      calculatedAmount: amount,
      batchNo: batchNo,
      inTime: inTime
    });
    orderMap[orderId].totalAmount += amount;
    
    // 记录该订单的入库单号和入库时间（使用第一个食材的信息）
    if (!orderMap[orderId].batchNo) {
      orderMap[orderId].batchNo = batchNo;
      orderMap[orderId].inTime = inTime;
    }
  });
  
  return Object.values(orderMap).sort((a, b) => b.date.localeCompare(a.date));
}

// 创建结算单
function createSettlement() {
  const supplierId = document.getElementById('settlementSupplier')?.value;
  const yearMonth = document.getElementById('settlementMonth')?.value;
  const settlementMethod = document.getElementById('settlementMethod')?.value;
  const remark = document.getElementById('settlementRemark')?.value || '';
  
  if (!supplierId) {
    showToast('请选择供应商', 'warning');
    return;
  }
  
  const supplier = suppliersData.find(s => s.id === supplierId);
  if (!supplier) {
    showToast('供应商信息错误', 'error');
    return;
  }
  
  // 获取选中的订单
  const checkedBoxes = document.querySelectorAll('input[name="selectedOrders"]:checked');
  const selectedOrders = Array.from(checkedBoxes).map(cb => {
    try {
      return JSON.parse(cb.getAttribute('data-order'));
    } catch (e) {
      return null;
    }
  }).filter(o => o !== null);
  
  if (selectedOrders.length === 0) {
    showToast('请至少选择一个采购订单', 'warning');
    return;
  }
  
  // 计算汇总
  const totalBatches = selectedOrders.reduce((sum, o) => sum + o.items.length, 0);
  const totalAmount = selectedOrders.reduce((sum, o) => sum + o.totalAmount, 0);
  
  // 创建结算单
  const settlement = {
    id: generateSettlementId(),
    supplierId: supplierId,
    supplierName: supplier.name,
    schoolName: '城关小学',
    yearMonth: yearMonth,
    settlementMethod: settlementMethod,
    remark: remark,
    orders: selectedOrders,
    totalBatches: totalBatches,
    totalAmount: totalAmount,
    status: 'pending',
    createdAt: new Date().toISOString(),
    confirmedAt: null,
    paidAt: null
  };
  
  financeSettlements.push(settlement);
  saveFinanceSettlements();
  
  showToast('结算单创建成功', 'success');
  closeModal();
  updateFinanceSummary();
}

// 查看结算明细
function showSettlementDetail(settlementId) {
  const settlement = financeSettlements.find(s => s.id === settlementId);
  if (!settlement) return;
  
  const supplier = typeof suppliersData !== 'undefined' ? suppliersData.find(s => s.id === settlement.supplierId) : null;
  const statusConfig = {
    'pending': { label: '待核对', class: 'badge-warning' },
    'confirmed': { label: '已核对', class: 'badge-success' },
    'paid': { label: '已结算', class: 'badge-primary' }
  };
  const status = statusConfig[settlement.status] || statusConfig['pending'];
  
  const detailHtml = `
    <div style="max-height:520px;overflow-y:auto;padding-right:8px">
      <!-- 供应商信息 -->
      <div style="background:linear-gradient(135deg,#F0F5FF,#E8EDFF);border-radius:12px;padding:16px;margin-bottom:16px">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
          <div style="font-size:17px;font-weight:800;color:#1D2129">${settlement.supplierName}</div>
          <span class="badge ${status.class}" style="font-size:12px">${status.label}</span>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;font-size:13px">
          <div><span style="color:#86909C">结算单号：</span>${settlement.id}</div>
          <div><span style="color:#86909C">结算月份：</span>${settlement.yearMonth}</div>
          <div><span style="color:#86909C">结算方式：</span>${settlement.settlementMethod}</div>
          <div><span style="color:#86909C">创建时间：</span>${new Date(settlement.createdAt).toLocaleString('zh-CN')}</div>
        </div>
        ${settlement.remark ? `<div style="margin-top:8px"><span style="color:#86909C">备注：</span>${settlement.remark}</div>` : ''}
      </div>
      
      <!-- 银行账户信息 -->
      ${supplier && supplier.bankInfo ? `
        <div style="background:#FFF7E8;border:1px solid #FFE4BA;border-radius:12px;padding:14px;margin-bottom:16px">
          <div style="font-size:13px;font-weight:600;color:#FF7D00;margin-bottom:10px">🏦 付款账户信息</div>
          <div style="font-size:13px;line-height:1.8">
            <div><span style="color:#86909C">开户银行：</span>${supplier.bankInfo.bankName}</div>
            <div><span style="color:#86909C">开户名称：</span>${supplier.bankInfo.accountName}</div>
            <div><span style="color:#86909C">银行账号：</span><span style="font-family:monospace">${supplier.bankInfo.accountNumber}</span></div>
          </div>
        </div>
      ` : ''}
      
      <!-- 汇总信息 -->
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:16px">
        <div style="background:#F7F8FA;border-radius:10px;padding:14px;text-align:center">
          <div style="font-size:12px;color:#86909C;margin-bottom:4px">入库批次</div>
          <div style="font-size:24px;font-weight:800;color:#165DFF">${settlement.totalBatches}</div>
        </div>
        <div style="background:#F7F8FA;border-radius:10px;padding:14px;text-align:center">
          <div style="font-size:12px;color:#86909C;margin-bottom:4px">采购订单</div>
          <div style="font-size:24px;font-weight:800;color:#00B42A">${settlement.orders.length}</div>
        </div>
        <div style="background:#F7F8FA;border-radius:10px;padding:14px;text-align:center">
          <div style="font-size:12px;color:#86909C;margin-bottom:4px">应付总额</div>
          <div style="font-size:24px;font-weight:800;color:#F53F3F">¥${settlement.totalAmount.toLocaleString('zh-CN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
        </div>
      </div>
      
      <!-- 采购订单列表 -->
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
        <div style="font-size:14px;font-weight:600;color:#1D2129">📋 采购订单明细</div>
        ${settlement.status === 'pending' ? `
          <div style="display:flex;gap:8px">
            <button class="btn btn-sm btn-primary" onclick="showAddOrdersToSettlement('${settlement.id}')">
              ➕ 添加订单
            </button>
            <button class="btn btn-sm btn-danger" onclick="deleteSelectedOrdersFromSettlement('${settlement.id}')">
              🗑️ 删除选中
            </button>
          </div>
        ` : ''}
      </div>
      <div style="display:flex;flex-direction:column;gap:12px" id="settlementOrdersList">
        ${settlement.status === 'pending' ? 
          // 待核对状态：显示可勾选的订单
          settlement.orders.map(order => `
            <div style="background:#FAFBFC;border:1px solid #E5E6EB;border-radius:12px;padding:14px" data-order-id="${order.orderId}">
              <div style="display:flex;align-items:flex-start;gap:10px">
                <input type="checkbox" name="orderCheckbox" value="${order.orderId}" style="width:18px;height:18px;margin-top:2px;cursor:pointer">
                <div style="flex:1">
                  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;padding-bottom:8px;border-bottom:1px dashed #E5E6EB">
                    <div style="display:flex;align-items:center;gap:8px">
                      <span style="font-family:monospace;font-size:13px;font-weight:700;color:#165DFF;background:#F0F5FF;padding:4px 10px;border-radius:6px">${order.orderId}</span>
                      <span style="font-size:12px;color:#86909C">${order.date}</span>
                    </div>
                    <span style="font-size:12px;color:#4E5969;font-weight:500">${order.items.length} 种食材</span>
                  </div>
                  
                  <table style="width:100%;border-collapse:collapse;font-size:12px;margin-bottom:10px">
                    <thead>
                      <tr style="background:#F2F3F5">
                        <th style="padding:6px 8px;text-align:left;font-weight:600;color:#4E5969;border-radius:4px 0 0 4px">食材名称</th>
                        <th style="padding:6px 8px;text-align:center;font-weight:600;color:#4E5969">规格</th>
                        <th style="padding:6px 8px;text-align:right;font-weight:600;color:#4E5969">数量</th>
                        <th style="padding:6px 8px;text-align:right;font-weight:600;color:#4E5969">单价</th>
                        <th style="padding:6px 8px;text-align:right;font-weight:600;color:#4E5969;border-radius:0 4px 4px 0">金额</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${order.items.map((item, idx) => `
                        <tr style="border-bottom:1px solid #F2F3F5;${idx === order.items.length - 1 ? 'border-bottom:none' : ''}">
                          <td style="padding:6px 8px">
                            <div style="display:flex;align-items:center;gap:4px">
                              <span style="font-size:10px;background:${item.category === '肉类' ? '#FFF2F0' : item.category === '蔬菜' ? '#F0FFF4' : item.category === '粮油' ? '#FFF7E6' : '#F0F5FF'};color:${item.category === '肉类' ? '#FF4D4F' : item.category === '蔬菜' ? '#00B42A' : item.category === '粮油' ? '#FA8C16' : '#165DFF'};padding:1px 4px;border-radius:2px;font-size:9px">${item.category || '其他'}</span>
                              <span style="font-weight:500;color:#1D2129;font-size:12px">${item.name}</span>
                            </div>
                          </td>
                          <td style="padding:6px 8px;text-align:center;color:#86909C;font-size:11px">${item.spec || '-'}</td>
                          <td style="padding:6px 8px;text-align:right;color:#1D2129;font-size:11px">${item.qty}</td>
                          <td style="padding:6px 8px;text-align:right;color:#86909C;font-size:11px">${item.supplierQuote || '-'}</td>
                          <td style="padding:6px 8px;text-align:right;font-weight:600;color:#F53F3F;font-size:11px">¥${(item.calculatedAmount || 0).toFixed(2)}</td>
                        </tr>
                      `).join('')}
                    </tbody>
                  </table>
                  
                  <div style="display:flex;justify-content:space-between;align-items:center;background:#FFF7E8;border-radius:8px;padding:8px 12px">
                    <div style="font-size:11px;color:#86909C">
                      入库单: <span style="color:#4E5969;font-family:monospace">${order.batchNo || '-'}</span>
                      <span style="margin-left:12px">入库时间: <span style="color:#4E5969">${order.inTime || '-'}</span></span>
                    </div>
                    <div style="display:flex;align-items:center;gap:8px">
                      <span style="font-size:12px;color:#86909C">订单金额</span>
                      <span style="font-size:16px;font-weight:700;color:#F53F3F">¥${order.totalAmount.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          `).join('')
          :
          // 已核对/已结算状态：只读显示
          settlement.orders.map(order => `
            <div style="background:#FAFBFC;border:1px solid #E5E6EB;border-radius:12px;padding:14px">
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;padding-bottom:10px;border-bottom:1px dashed #E5E6EB">
                <div style="display:flex;align-items:center;gap:8px">
                  <span style="font-family:monospace;font-size:13px;font-weight:700;color:#165DFF;background:#F0F5FF;padding:4px 10px;border-radius:6px">${order.orderId}</span>
                  <span style="font-size:12px;color:#86909C">${order.date}</span>
                </div>
                <span style="font-size:12px;color:#4E5969;font-weight:500">${order.items.length} 种食材</span>
              </div>
              
              <table style="width:100%;border-collapse:collapse;font-size:12px;margin-bottom:12px">
                <thead>
                  <tr style="background:#F2F3F5">
                    <th style="padding:8px 6px;text-align:left;font-weight:600;color:#4E5969;border-radius:4px 0 0 4px">食材名称</th>
                    <th style="padding:8px 6px;text-align:center;font-weight:600;color:#4E5969">规格</th>
                    <th style="padding:8px 6px;text-align:right;font-weight:600;color:#4E5969">数量</th>
                    <th style="padding:8px 6px;text-align:right;font-weight:600;color:#4E5969">单价</th>
                    <th style="padding:8px 6px;text-align:right;font-weight:600;color:#4E5969;border-radius:0 4px 4px 0">金额</th>
                  </tr>
                </thead>
                <tbody>
                  ${order.items.map((item, idx) => `
                    <tr style="border-bottom:1px solid #F2F3F5;${idx === order.items.length - 1 ? 'border-bottom:none' : ''}">
                      <td style="padding:8px 6px">
                        <div style="display:flex;align-items:center;gap:6px">
                          <span style="font-size:11px;background:${item.category === '肉类' ? '#FFF2F0' : item.category === '蔬菜' ? '#F0FFF4' : item.category === '粮油' ? '#FFF7E6' : '#F0F5FF'};color:${item.category === '肉类' ? '#FF4D4F' : item.category === '蔬菜' ? '#00B42A' : item.category === '粮油' ? '#FA8C16' : '#165DFF'};padding:2px 6px;border-radius:3px;font-size:10px">${item.category || '其他'}</span>
                          <span style="font-weight:500;color:#1D2129">${item.name}</span>
                        </div>
                      </td>
                      <td style="padding:8px 6px;text-align:center;color:#86909C">${item.spec || '-'}</td>
                      <td style="padding:8px 6px;text-align:right;color:#1D2129">${item.qty}</td>
                      <td style="padding:8px 6px;text-align:right;color:#86909C">${item.supplierQuote || '-'}</td>
                      <td style="padding:8px 6px;text-align:right;font-weight:600;color:#F53F3F">¥${(item.calculatedAmount || 0).toFixed(2)}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
              
              <div style="display:flex;justify-content:space-between;align-items:center;background:#FFF7E8;border-radius:8px;padding:10px 12px">
                <div style="font-size:11px;color:#86909C">
                  入库单号: <span style="color:#4E5969;font-family:monospace">${order.batchNo || '-'}</span>
                  <span style="margin-left:12px">入库时间: <span style="color:#4E5969">${order.inTime || '-'}</span></span>
                </div>
                <div style="display:flex;align-items:center;gap:8px">
                  <span style="font-size:12px;color:#86909C">订单金额</span>
                  <span style="font-size:18px;font-weight:800;color:#F53F3F">¥${order.totalAmount.toFixed(2)}</span>
                </div>
              </div>
            </div>
          `).join('')
        }
      </div>
      
      <!-- 操作按钮 -->
      <div style="display:flex;gap:10px;margin-top:16px;padding-top:14px;border-top:1px solid #E5E6EB">
        <button class="btn btn-secondary" onclick="exportSettlement('${settlement.id}')">
          <span style="margin-right:4px">📥</span>导出对账单
        </button>
        ${settlement.status === 'pending' ? `
          <button class="btn btn-success" onclick="closeModal();setTimeout(()=>confirmSettlement('${settlement.id}'),100)">
            ✓ 标记已核对
          </button>
        ` : ''}
        ${settlement.status === 'confirmed' ? `
          <button class="btn btn-primary" onclick="closeModal();setTimeout(()=>markSettlementPaid('${settlement.id}'),100)">
            💰 标记已结算
          </button>
        ` : ''}
      </div>
    </div>
  `;
  
  showModal(
    `<div style="display:flex;align-items:center;gap:8px"><span style="font-size:18px">📄</span> 结算明细</div>`,
    detailHtml,
    '关闭', null
  );
  document.getElementById('modalConfirmBtn').style.display = 'none';
}

// 显示添加订单到结算单弹窗
function showAddOrdersToSettlement(settlementId) {
  const settlement = financeSettlements.find(s => s.id === settlementId);
  if (!settlement) return;
  
  const supplier = suppliersData.find(s => s.id === settlement.supplierId);
  if (!supplier) return;
  
  // 获取当前已选订单ID
  const currentOrderIds = new Set(settlement.orders.map(o => o.orderId));
  
  // 获取该供应商可用订单（排除已选的）
  const availableOrders = getAvailableOrdersForSupplier(settlement.supplierId, settlement.yearMonth)
    .filter(o => !currentOrderIds.has(o.orderId));
  
  if (availableOrders.length === 0) {
    showToast('该供应商暂无其他可添加的采购订单', 'warning');
    return;
  }
  
  const html = `
    <div style="max-height:520px;overflow-y:auto;padding-right:8px">
      <div style="background:#F0F5FF;border-radius:8px;padding:12px;margin-bottom:16px;font-size:13px;color:#1D2129">
        <div>供应商：<strong>${supplier.name}</strong></div>
        <div style="margin-top:4px">当前已有 <strong>${settlement.orders.length}</strong> 个订单，还可添加 <strong>${availableOrders.length}</strong> 个</div>
      </div>
      
      <div style="display:flex;flex-direction:column;gap:10px">
        ${availableOrders.map(order => `
          <label style="display:block;padding:12px;background:#F7F8FA;border-radius:8px;cursor:pointer;border:2px solid transparent;transition:all 0.2s" 
                 onmouseover="this.style.borderColor='#C9D4FF'" onmouseout="this.style.borderColor='transparent'">
            <div style="display:flex;align-items:flex-start;gap:10px">
              <input type="checkbox" name="addOrderCheckbox" value="${order.orderId}" data-order='${JSON.stringify(order).replace(/'/g, "&#39;")}' style="width:18px;height:18px;margin-top:2px">
              <div style="flex:1">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
                  <span style="font-family:monospace;font-size:13px;font-weight:600;color:#165DFF">${order.orderId}</span>
                  <span style="font-size:12px;color:#86909C">${order.date}</span>
                </div>
                
                <table style="width:100%;border-collapse:collapse;font-size:11px;margin-bottom:8px;background:#fff;border-radius:6px;overflow:hidden">
                  <thead>
                    <tr style="background:#F2F3F5">
                      <th style="padding:6px 8px;text-align:left;font-weight:600;color:#4E5969">食材</th>
                      <th style="padding:6px 8px;text-align:center;font-weight:600;color:#4E5969">规格</th>
                      <th style="padding:6px 8px;text-align:right;font-weight:600;color:#4E5969">数量</th>
                      <th style="padding:6px 8px;text-align:right;font-weight:600;color:#4E5969">金额</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${order.items.map(item => `
                      <tr style="border-bottom:1px solid #F2F3F5">
                        <td style="padding:6px 8px">
                          <span style="font-size:10px;background:${item.category === '肉类' ? '#FFF2F0' : item.category === '蔬菜' ? '#F0FFF4' : item.category === '粮油' ? '#FFF7E6' : '#F0F5FF'};color:${item.category === '肉类' ? '#FF4D4F' : item.category === '蔬菜' ? '#00B42A' : item.category === '粮油' ? '#FA8C16' : '#165DFF'};padding:1px 4px;border-radius:2px">${item.category || '其他'}</span>
                          <span style="color:#1D2129;margin-left:4px">${item.name}</span>
                        </td>
                        <td style="padding:6px 8px;text-align:center;color:#86909C">${item.spec || '-'}</td>
                        <td style="padding:6px 8px;text-align:right;color:#1D2129">${item.qty}</td>
                        <td style="padding:6px 8px;text-align:right;font-weight:600;color:#F53F3F">¥${(item.calculatedAmount || 0).toFixed(2)}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
                
                <div style="display:flex;justify-content:space-between;align-items:center;padding-top:8px;border-top:1px dashed #E5E6EB">
                  <span style="font-size:11px;color:#86909C">${order.items.length} 种食材</span>
                  <span style="font-size:13px;font-weight:700;color:#F53F3F">¥${order.totalAmount.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </label>
        `).join('')}
      </div>
    </div>
  `;
  
  showModal(
    '添加采购订单',
    html,
    '确认添加',
    () => {
      addOrdersToSettlement(settlementId);
    }
  );
}

// 添加订单到结算单
function addOrdersToSettlement(settlementId) {
  const settlement = financeSettlements.find(s => s.id === settlementId);
  if (!settlement) return;
  
  const checkedBoxes = document.querySelectorAll('input[name="addOrderCheckbox"]:checked');
  const selectedOrders = Array.from(checkedBoxes).map(cb => {
    try {
      return JSON.parse(cb.getAttribute('data-order'));
    } catch (e) {
      return null;
    }
  }).filter(o => o !== null);
  
  if (selectedOrders.length === 0) {
    showToast('请至少选择一个采购订单', 'warning');
    return;
  }
  
  // 添加新订单
  settlement.orders = [...settlement.orders, ...selectedOrders];
  settlement.totalBatches = settlement.orders.reduce((sum, o) => sum + o.items.length, 0);
  settlement.totalAmount = settlement.orders.reduce((sum, o) => sum + o.totalAmount, 0);
  
  saveFinanceSettlements();
  showToast(`成功添加 ${selectedOrders.length} 个采购订单`, 'success');
  closeModal();
  
  // 刷新明细弹窗
  setTimeout(() => {
    showSettlementDetail(settlementId);
  }, 200);
}

// 删除选中的订单
function deleteSelectedOrdersFromSettlement(settlementId) {
  const settlement = financeSettlements.find(s => s.id === settlementId);
  if (!settlement) return;
  
  const checkedBoxes = document.querySelectorAll('input[name="orderCheckbox"]:checked');
  const selectedOrderIds = Array.from(checkedBoxes).map(cb => cb.value);
  
  if (selectedOrderIds.length === 0) {
    showToast('请先勾选要删除的采购订单', 'warning');
    return;
  }
  
  if (selectedOrderIds.length >= settlement.orders.length) {
    showToast('至少保留一个采购订单', 'warning');
    return;
  }
  
  showModal(
    '确认删除',
    `
      <div style="text-align:center;padding:20px">
        <div style="font-size:48px;margin-bottom:16px">⚠️</div>
        <div style="font-size:15px;font-weight:600;color:#1D2129;margin-bottom:8px">确认删除选中的 ${selectedOrderIds.length} 个采购订单？</div>
        <div style="font-size:13px;color:#86909C">删除后将从结算单中移除这些订单</div>
      </div>
    `,
    '确认删除',
    () => {
      // 过滤掉选中的订单
      settlement.orders = settlement.orders.filter(o => !selectedOrderIds.includes(o.orderId));
      settlement.totalBatches = settlement.orders.reduce((sum, o) => sum + o.items.length, 0);
      settlement.totalAmount = settlement.orders.reduce((sum, o) => sum + o.totalAmount, 0);
      
      saveFinanceSettlements();
      showToast(`已删除 ${selectedOrderIds.length} 个采购订单`, 'success');
      closeModal();
      
      // 刷新明细弹窗
      setTimeout(() => {
        showSettlementDetail(settlementId);
      }, 200);
    }
  );
}

// 编辑结算单订单（保留原函数用于兼容）
function editSettlementOrders(settlementId) {
  const settlement = financeSettlements.find(s => s.id === settlementId);
  if (!settlement) return;
  
  const supplier = suppliersData.find(s => s.id === settlement.supplierId);
  if (!supplier) return;
  
  // 获取当前已选订单ID
  const currentOrderIds = new Set(settlement.orders.map(o => o.orderId));
  
  // 获取该供应商所有可用订单（包括已选中的）
  const allOrders = getAvailableOrdersForSupplier(settlement.supplierId, settlement.yearMonth);
  
  // 补充已选中的订单（可能不在可用列表中，因为是已结算的）
  settlement.orders.forEach(order => {
    if (!allOrders.find(o => o.orderId === order.orderId)) {
      allOrders.push(order);
    }
  });
  
  allOrders.sort((a, b) => b.date.localeCompare(a.date));
  
  const html = `
    <div style="max-height:520px;overflow-y:auto;padding-right:8px">
      <div style="background:#F0F5FF;border-radius:8px;padding:12px;margin-bottom:16px;font-size:13px;color:#1D2129">
        <div>供应商：<strong>${supplier.name}</strong></div>
        <div style="margin-top:4px">已选择 <span id="selectedCount" style="color:#165DFF;font-weight:700">${settlement.orders.length}</span> 个订单</div>
      </div>
      
      <div style="display:flex;flex-direction:column;gap:8px">
        ${allOrders.map(order => {
          const isChecked = currentOrderIds.has(order.orderId);
          return `
            <label style="display:flex;align-items:center;gap:10px;padding:12px;background:${isChecked ? '#F0F5FF' : '#F7F8FA'};border-radius:8px;cursor:pointer;border:2px solid ${isChecked ? '#165DFF' : 'transparent'};transition:all 0.2s">
              <input type="checkbox" name="editOrders" value="${order.orderId}" data-order='${JSON.stringify(order).replace(/'/g, "&#39;")}' ${isChecked ? 'checked' : ''} 
                style="width:18px;height:18px" onchange="updateSelectedCount()">
              <div style="flex:1">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
                  <span style="font-family:monospace;font-size:13px;font-weight:600;color:#165DFF">${order.orderId}</span>
                  <span style="font-size:12px;color:#86909C">${order.date}</span>
                </div>
                <div style="font-size:12px;color:#4E5969">${order.items.length} 种食材 · 金额 ¥${order.totalAmount.toFixed(2)}</div>
              </div>
            </label>
          `;
        }).join('')}
      </div>
    </div>
  `;
  
  showModal(
    '编辑采购订单',
    html,
    '保存修改',
    () => {
      saveSettlementOrdersEdit(settlementId);
    }
  );
}

// 更新选中数量显示
function updateSelectedCount() {
  const count = document.querySelectorAll('input[name="editOrders"]:checked').length;
  const countEl = document.getElementById('selectedCount');
  if (countEl) countEl.textContent = count;
}

// 保存订单编辑
function saveSettlementOrdersEdit(settlementId) {
  const settlement = financeSettlements.find(s => s.id === settlementId);
  if (!settlement) return;
  
  const checkedBoxes = document.querySelectorAll('input[name="editOrders"]:checked');
  const selectedOrders = Array.from(checkedBoxes).map(cb => {
    try {
      return JSON.parse(cb.getAttribute('data-order'));
    } catch (e) {
      return null;
    }
  }).filter(o => o !== null);
  
  if (selectedOrders.length === 0) {
    showToast('请至少保留一个采购订单', 'warning');
    return;
  }
  
  // 更新结算单
  settlement.orders = selectedOrders;
  settlement.totalBatches = selectedOrders.reduce((sum, o) => sum + o.items.length, 0);
  settlement.totalAmount = selectedOrders.reduce((sum, o) => sum + o.totalAmount, 0);
  
  saveFinanceSettlements();
  showToast('订单修改已保存', 'success');
  closeModal();
  updateFinanceSummary();
}

// 标记已核对
function confirmSettlement(settlementId) {
  const settlement = financeSettlements.find(s => s.id === settlementId);
  if (!settlement) return;
  
  showModal(
    '确认核对',
    `
      <div style="text-align:center;padding:20px">
        <div style="font-size:48px;margin-bottom:16px">✅</div>
        <div style="font-size:15px;font-weight:600;color:#1D2129;margin-bottom:8px">确认核对完成？</div>
        <div style="font-size:13px;color:#86909C">${settlement.yearMonth} · ${settlement.supplierName}</div>
        <div style="font-size:12px;color:#86909C;margin-top:8px">核对后数据将提交财务进行付款</div>
      </div>
    `,
    '确认核对',
    () => {
      settlement.status = 'confirmed';
      settlement.confirmedAt = new Date().toISOString();
      saveFinanceSettlements();
      showToast(`${settlement.supplierName} 对账已确认`, 'success');
      closeModal();
      updateFinanceSummary();
    }
  );
}

// 标记已结算
function markSettlementPaid(settlementId) {
  const settlement = financeSettlements.find(s => s.id === settlementId);
  if (!settlement) return;
  
  showModal(
    '确认已结算',
    `
      <div style="text-align:center;padding:20px">
        <div style="font-size:48px;margin-bottom:16px">💰</div>
        <div style="font-size:15px;font-weight:600;color:#1D2129;margin-bottom:8px">确认已完成付款？</div>
        <div style="font-size:13px;color:#86909C">${settlement.yearMonth} · ${settlement.supplierName}</div>
        <div style="font-size:14px;color:#F53F3F;margin-top:12px;font-weight:600">应付金额：¥${settlement.totalAmount.toFixed(2)}</div>
        <div class="form-group" style="margin-top:16px;text-align:left">
          <label class="form-label">付款备注（选填）</label>
          <input class="form-control" id="paymentRemark" placeholder="如：转账单号、付款日期等">
        </div>
      </div>
    `,
    '确认已结算',
    () => {
      const remark = document.getElementById('paymentRemark')?.value || '';
      settlement.status = 'paid';
      settlement.paidAt = new Date().toISOString();
      settlement.paymentRemark = remark;
      saveFinanceSettlements();
      showToast(`${settlement.supplierName} 已标记为已结算`, 'success');
      closeModal();
      updateFinanceSummary();
    }
  );
}

// 删除结算单
function deleteSettlement(settlementId) {
  const settlement = financeSettlements.find(s => s.id === settlementId);
  if (!settlement) return;
  
  showModal(
    '确认删除',
    `
      <div style="text-align:center;padding:20px">
        <div style="font-size:48px;margin-bottom:16px">⚠️</div>
        <div style="font-size:15px;font-weight:600;color:#1D2129;margin-bottom:8px">确认删除该结算单？</div>
        <div style="font-size:13px;color:#86909C">${settlement.yearMonth} · ${settlement.supplierName}</div>
        <div style="font-size:14px;color:#F53F3F;margin-top:12px">应付金额：¥${settlement.totalAmount.toFixed(2)}</div>
        <div style="font-size:12px;color:#86909C;margin-top:12px">删除后不可恢复，关联的采购订单将恢复为未结算状态</div>
      </div>
    `,
    '确认删除',
    () => {
      financeSettlements = financeSettlements.filter(s => s.id !== settlementId);
      saveFinanceSettlements();
      showToast('结算单已删除', 'success');
      closeModal();
      updateFinanceSummary();
    }
  );
}

// 导出结算单
function exportSettlement(settlementId) {
  const settlement = financeSettlements.find(s => s.id === settlementId);
  if (!settlement) return;
  
  const supplier = typeof suppliersData !== 'undefined' ? suppliersData.find(s => s.id === settlement.supplierId) : null;
  
  let csvContent = '\uFEFF';
  csvContent += `供应商对账单\n`;
  csvContent += `结算单号,${settlement.id}\n`;
  csvContent += `对账月份,${settlement.yearMonth}\n`;
  csvContent += `学校名称,${settlement.schoolName}\n`;
  csvContent += `供应商名称,${settlement.supplierName}\n`;
  csvContent += `统一社会信用代码,${supplier ? supplier.creditCode : '-'}\n`;
  csvContent += `联系人,${supplier ? supplier.contactName : '-'}\n`;
  csvContent += `联系电话,${supplier ? supplier.contactPhone : '-'}\n`;
  csvContent += `结算方式,${settlement.settlementMethod}\n`;
  csvContent += `结算状态,${settlement.status === 'pending' ? '待核对' : settlement.status === 'confirmed' ? '已核对' : '已结算'}\n`;
  csvContent += `\n`;
  
  if (supplier && supplier.bankInfo) {
    csvContent += `开户银行,${supplier.bankInfo.bankName}\n`;
    csvContent += `开户名称,${supplier.bankInfo.accountName}\n`;
    csvContent += `银行账号,${supplier.bankInfo.accountNumber}\n`;
    csvContent += `\n`;
  }
  
  csvContent += `采购订单明细\n`;
  csvContent += `订单号,日期,食材明细,金额\n`;
  
  settlement.orders.forEach(order => {
    const items = order.items.map(i => `${i.name}${i.qty}`).join('；');
    csvContent += `${order.orderId},${order.date},"${items}",${order.totalAmount.toFixed(2)}\n`;
  });
  
  csvContent += `\n合计,,,${settlement.totalAmount.toFixed(2)}\n`;
  
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `对账单_${settlement.yearMonth}_${settlement.supplierName}_${settlement.id}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
  
  showToast('对账单已导出', 'success');
}
