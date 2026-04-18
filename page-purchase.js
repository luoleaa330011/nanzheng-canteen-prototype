// ===== 供应商档案管理系统（政府级标准） =====
// 功能：完整的供应商资质管理、合同管理、资质证书上传
// 符合：《食品安全法》《学校食品安全与营养健康管理规定》《政府采购法》等法规要求
// 使用角色：教体局管理员 / 学校管理员

// ============================================================
// 一、供应商数据库结构（完整版）
// ============================================================
let suppliersData = [
  {
    id: 'SUP001',
    name: '汉中粮食供应有限公司',
    creditCode: '91610700MA6Y8X2K1P',
    
    // 企业基本信息
    enterpriseType: '有限责任公司',
    establishDate: '2015-03-15',
    registeredCapital: '500万元',
    businessScope: '粮食收购、加工、销售；食用油批发零售；农副产品购销',
    businessStatus: '在业',
    
    // 法人信息
    legalPerson: '张建国',
    legalIdCard: '610702********1234',
    legalPhone: '139****5678',
    legalPosition: '执行董事',
    
    // 联系信息
    address: '陕西省汉中市南郑区大河坎镇工业园区88号',
    contactName: '李明',
    contactPhone: '13800138001',
    email: 'lzm@hanzhong-grain.com',
    companyPhone: '0916-8888888',
    
    // 资质证书
    certificates: [
      { type: 'businessLicense', name: '营业执照', number: '91610700MA6Y8X2K1P', issueDate: '2015-03-15', expireDate: '2035-03-14', issuer: '汉中市市场监督管理局', status: 'valid', fileUrl: '' },
      { type: 'foodBusinessLicense', name: '食品经营许可证', number: 'JY16107020012345', issueDate: '2024-01-10', expireDate: '2027-01-09', issuer: '汉中市市场监督管理局', status: 'valid', fileUrl: '' },
      { type: 'foodProductionLicense', name: '食品生产许可证', number: 'SC10161070001234', issueDate: '2023-06-20', expireDate: '2026-06-19', issuer: '陕西省市场监督管理局', status: 'valid', fileUrl: '' },
    ],
    
    // 合同信息
    contract: {
      contractNo: 'HT-NZ-2026-MMY-001',
      startDate: '2026-01-01',
      endDate: '2026-12-31',
      contractType: '年度框架合同',
      maxAmount: 120,
      discountRate: 1.0,
      settlementMethod: '月结',
      paymentTerm: 30,
      status: '有效',
    },
    
    // 供应信息
    supplyCategories: ['米面油'],
    deliveryRange: '南郑区全境',
    deliveryMode: ['自有车辆配送'],
    responseTime: '24小时内',
    minOrderAmount: 500,
    
    // 银行账户
    bankInfo: {
      bankName: '中国农业银行汉中分行南郑支行',
      accountName: '汉中粮食供应有限公司',
      accountNumber: '622848 298765 4321876',
    },
    
    // 其他
    employeeCount: 45,
    factoryArea: '8000平方米',
    coldStorageCapacity: '500吨',
    vehicleCount: 8,
    description: '专业从事粮油生产配送15年，拥有现代化加工车间和完善的物流体系。',
    
    // 统计与状态
    cat: '米面油',
    expire: '2026-12-31',
    limit: '合同价（无折扣）',
    supply: '28次',
    status: '正常',
    createTime: '2025-12-01 10:00',
    updateTime: '2026-04-13 14:30'
  },
  {
    id: 'SUP002',
    name: '南郑绿源蔬菜配送中心',
    creditCode: '91610721MA6YT3L8M2N',
    enterpriseType: '个体工商户',
    establishDate: '2018-06-20',
    registeredCapital: '50万元',
    businessScope: '蔬菜种植、收购、配送；新鲜水果销售；农产品初加工服务',
    businessStatus: '在业',
    legalPerson: '王秀兰',
    legalIdCard: '610721********5678',
    legalPhone: '137****9012',
    legalPosition: '负责人',
    address: '陕西省汉中市南郑区梁山镇前丰村蔬菜基地',
    contactName: '王秀兰',
    contactPhone: '13709162345',
    email: '',
    companyPhone: '',
    certificates: [
      { type: 'businessLicense', name: '营业执照', number: '91610721MA6YT3L8M2N', issueDate: '2018-06-20', expireDate: '长期', issuer: '南郑区市场监督管理局', status: 'valid', fileUrl: '' },
      { type: 'foodBusinessLicense', name: '食品经营许可证', number: 'JY16107210067890', issueDate: '2024-08-15', expireDate: '2027-08-14', issuer: '南郑区市场监督管理局', status: 'valid', fileUrl: '' },
      { type: 'healthLicense', name: '卫生许可证', number: 'WS2024001234', issueDate: '2024-01-01', expireDate: '2025-12-31', issuer: '南郑区卫生健康局', status: 'expiring_soon', fileUrl: '' },
    ],
    contract: { contractNo: 'HT-NZ-2026-SC-002', startDate: '2026-01-01', endDate: '2026-12-31', contractType: '年度框架合同', maxAmount: 80, discountRate: 0.9, settlementMethod: '月结', paymentTerm: 30, status: '有效' },
    supplyCategories: ['蔬菜'], deliveryRange: '南郑区及汉台区', deliveryMode: ['自有车辆配送'], responseTime: '当日达', minOrderAmount: 200,
    bankInfo: { bankName: '陕西信合南郊信用社', accountName: '王秀兰', accountNumber: '270101 0101 2012 3456' },
    employeeCount: 18, factoryArea: '2000平方米', coldStorageCapacity: '50吨', vehicleCount: 4, description: '本地蔬菜基地直供，日配送能力覆盖全区40余所学校。',
    cat: '蔬菜', expire: '2026-12-31', limit: '合同价×0.9', supply: '91次', status: '正常', createTime: '2025-11-15 09:00', updateTime: '2026-04-13 14:30'
  },
  {
    id: 'SUP003',
    name: '汉中顺康肉食品公司',
    creditCode: '91610700MA6X9N5K6Q',
    enterpriseType: '有限责任公司',
    establishDate: '2016-09-10',
    registeredCapital: '300万元',
    businessScope: '生猪屠宰加工；生鲜肉品销售；肉制品加工销售；冷链配送',
    businessStatus: '在业',
    legalPerson: '赵德强',
    legalIdCard: '610702********9012',
    legalPhone: '136****3456',
    legalPosition: '总经理',
    address: '陕西省汉中市南郑区阳春镇陈村工业园12号',
    contactName: '赵丽华',
    contactPhone: '13688889999',
    email: 'skmeat@163.com',
    companyPhone: '0916-5556666',
    certificates: [
      { type: 'businessLicense', name: '营业执照', number: '91610700MA6X9N5K6Q', issueDate: '2016-09-10', expireDate: '2036-09-09', issuer: '汉中市市场监督管理局', status: 'valid', fileUrl: '' },
      { type: 'foodBusinessLicense', name: '食品经营许可证', number: 'JY16107020098765', issueDate: '2025-05-10', expireDate: '2026-05-09', issuer: '汉中市市场监督管理局', status: 'expiring_soon', fileUrl: '' },
      { type: 'animalQuarantineLicense', name: '动物防疫条件合格证', number: 'DWFY-SH-2024-0088', issueDate: '2024-03-01', expireDate: '2027-02-28', issuer: '汉中市农业农村局', status: 'valid', fileUrl: '' },
      { type: 'slaughterLicense', name: '生猪定点屠宰许可证', number: 'SZTZ-610700-0056', issueDate: '2024-01-15', expireDate: '2026-01-14', issuer: '汉中市农业农村局', status: 'expiring_soon', fileUrl: '' },
    ],
    contract: { contractNo: 'HT-NZ-2026-R-003', startDate: '2026-01-01', endDate: '2026-12-31', contractType: '年度框架合同', maxAmount: 150, discountRate: 0.9, settlementMethod: '月结', paymentTerm: 45, status: '有效' },
    supplyCategories: ['肉类'], deliveryRange: '汉中市全域', deliveryMode: ['冷链运输', '自有车辆配送'], responseTime: '次日达', minOrderAmount: 1000,
    bankInfo: { bankName: '中国建设银行汉中分行', accountName: '汉中顺康肉食品公司', accountNumber: '6217 0042 0000 1234 567' },
    employeeCount: 35, factoryArea: '6000平方米', coldStorageCapacity: '200吨', vehicleCount: 6, description: '具备A类屠宰资质，配备标准化分割车间和全程温控冷链系统。',
    cat: '肉类', expire: '2026-12-31', limit: '合同价×0.9', supply: '62次', status: '预警', createTime: '2025-10-20 14:00', updateTime: '2026-04-13 14:30'
  },
  {
    id: 'SUP004',
    name: '南郑区禽蛋供应商',
    creditCode: '91610721MA6YU2P4R5T',
    enterpriseType: '农民专业合作社',
    establishDate: '2019-04-01',
    registeredCapital: '100万元',
    businessScope: '蛋鸡养殖；鲜鸡蛋销售；有机肥生产销售；养殖技术服务',
    businessStatus: '在业',
    legalPerson: '刘福贵',
    legalIdCard: '610721********3456',
    legalPhone: '135****7890',
    legalPosition: '理事长',
    address: '陕西省汉中市南郑区新集镇岳岭村',
    contactName: '刘小芳',
    contactPhone: '13577778888',
    email: '',
    companyPhone: '',
    certificates: [
      { type: 'businessLicense', name: '营业执照', number: '91610721MA6YU2P4R5T', issueDate: '2019-04-01', expireDate: '长期', issuer: '南郑区市场监督管理局', status: 'valid', fileUrl: '' },
      { type: 'foodBusinessLicense', name: '食品经营许可证', number: 'JY16107210011122', issueDate: '2024-02-20', expireDate: '2027-02-19', issuer: '南郑区市场监督管理局', status: 'valid', fileUrl: '' },
      { type: 'animalEpidemicPrevent', name: '动物防疫条件合格证', number: 'DWFY-NZ-2024-0033', issueDate: '2024-01-10', expireDate: '2027-01-09', issuer: '南郑区农业农村局', status: 'valid', fileUrl: '' },
    ],
    contract: { contractNo: 'HT-NZ-2026-D-004', startDate: '2026-01-01', endDate: '2026-09-30', contractType: '年度框架合同', maxAmount: 40, discountRate: 1.0, settlementMethod: '月结', paymentTerm: 30, status: '有效' },
    supplyCategories: ['蛋类'], deliveryRange: '南郑区', deliveryMode: ['供应商自送'], responseTime: '当日达', minOrderAmount: 100,
    bankInfo: { bankName: '中国邮政储蓄银行南郑支行', accountName: '南郑区福贵家禽养殖专业合作社', accountNumber: '6217 9961 0001 2345 678' },
    employeeCount: 12, factoryArea: '3500平方米', coldStorageCapacity: '10吨', vehicleCount: 2, description: '规模化蛋鸡养殖基地，日产鲜蛋8000枚以上，通过无公害农产品认证。',
    cat: '蛋类', expire: '2026-09-30', limit: '合同价（无折扣）', supply: '44次', status: '正常', createTime: '2025-12-10 11:00', updateTime: '2026-04-13 14:30'
  },
  {
    id: 'SUP005',
    name: '蒙牛汉中区域经销商',
    creditCode: '91610700MA6XL8W3E2S',
    enterpriseType: '有限责任公司',
    establishDate: '2020-07-01',
    registeredCapital: '200万元',
    businessScope: '预包装食品（含乳制品）批发兼零售；乳制品推广服务；普通货物运输',
    businessStatus: '在业',
    legalPerson: '周文斌',
    legalIdCard: '610702********7890',
    legalPhone: '158****1234',
    legalPosition: '执行董事兼总经理',
    address: '陕西省汉中市汉台区铺镇工业园区食品大道28号',
    contactName: '周文斌',
    contactPhone: '15829876543',
    email: 'hzmengniu@126.com',
    companyPhone: '0916-2223333',
    certificates: [
      { type: 'businessLicense', name: '营业执照', number: '91610700MA6XL8W3E2S', issueDate: '2020-07-01', expireDate: '2040-06-30', issuer: '汉中市市场监督管理局', status: 'valid', fileUrl: '' },
      { type: 'foodBusinessLicense', name: '食品经营许可证', number: 'JY16107020055667', issueDate: '2024-06-01', expireDate: '2027-05-31', issuer: '汉中市市场监督管理局', status: 'valid', fileUrl: '' },
      { type: 'distributorAuth', name: '品牌授权经销书', number: 'MQ-HZ-2024-0123', issueDate: '2024-01-01', expireDate: '2026-12-31', issuer: '蒙牛集团股份有限公司', status: 'valid', fileUrl: '' },
      { type: 'coldChainCert', name: '冷链物流运输证明', number: 'LL-HZ-2024-0078', issueDate: '2024-03-15', expireDate: '2027-03-14', issuer: '汉中市交通运输局', status: 'valid', fileUrl: '' },
    ],
    contract: { contractNo: 'HT-NZ-2026-N-005', startDate: '2026-01-01', endDate: '2026-12-31', contractType: '年度框架合同', maxAmount: 60, discountRate: 1.0, settlementMethod: '月结', paymentTerm: 30, status: '有效' },
    supplyCategories: ['奶类'], deliveryRange: '汉中市及周边县区', deliveryMode: ['冷链运输', '第三方物流'], responseTime: '48小时内', minOrderAmount: 300,
    bankInfo: { bankName: '中国工商银行汉中分行', accountName: '蒙牛汉中区域经销商', accountNumber: '6202 0003 4567 8901 234' },
    employeeCount: 25, factoryArea: '1500平方米', coldStorageCapacity: '100吨', vehicleCount: 5, description: '蒙牛集团官方授权经销商，拥有专业化冷链配送团队和恒温仓储设施。',
    cat: '奶类', expire: '2026-12-31', limit: '合同价（无折扣）', supply: '31次', status: '正常', createTime: '2025-11-01 16:00', updateTime: '2026-04-13 14:30'
  }
];

// 资质证书类型配置（用于新增/编辑时动态生成表单）
const CERTIFICATE_TYPES = {
  businessLicense:        { name: '营业执照', required: true, fields: ['number','issueDate','expireDate','issuer'] },
  foodBusinessLicense:    { name: '食品经营许可证', required: true, forCategories: ['蔬菜','肉类','蛋类','奶类','米面油'], fields: ['number','issueDate','expireDate','issuer','scope'] },
  foodProductionLicense:  { name: '食品生产许可证', required: false, forCategories: ['米面油','肉类'], fields: ['number','issueDate','expireDate','issuer','productCategory'] },
  healthLicense:          { name: '卫生许可证', required: false, fields: ['number','issueDate','expireDate','issuer'] },
  animalQuarantineLicense:{ name: '动物防疫条件合格证', required: true, forCategories: ['肉类','蛋类'], fields: ['number','issueDate','expireDate','issuer'] },
  slaughterLicense:       { name: '生猪定点屠宰许可证', required: true, forCategories: ['肉类'], fields: ['number','issueDate','expireDate','issuer'] },
  animalEpidemicPrevent:  { name: '动物防疫条件合格证（养殖）', required: true, forCategories: ['蛋类'], fields: ['number','issueDate','expireDate','issuer'] },
  inspectionQuarantine:   { name: '检验检疫许可证', required: false, forCategories: [], fields: ['number','issueDate','expireDate','issuer'] },
  bankAccountLicense:     { name: '开户许可证', required: false, fields: ['number','issueDate','expireDate','issuer','bankName','accountNumber'] },
  isoCertification:       { name: 'ISO质量管理体系认证', required: false, fields: ['number','issueDate','expireDate','issuer','certLevel'] },
  greenFoodCert:         { name: '绿色食品认证', required: false, fields: ['number','issueDate','expireDate','issuer','productList'] },
  haccpCert:             { name: 'HACCP危害分析关键控制点认证', required: false, fields: ['number','issueDate','expireDate','issuer'] },
  organicCert:           { name: '有机产品认证', required: false, fields: ['number','issueDate','expireDate','issuer'] },
  distributorAuth:       { name: '品牌授权经销书', required: false, fields: ['number','issueDate','expireDate','issuer','brand','authScope'] },
  coldChainCert:         { name: '冷链物流运营证明', required: false, forCategories: ['肉类','奶类'], fields: ['number','issueDate','expireDate','issuer'] },
};

// 企业类型选项
const ENTERPRISE_TYPES = [
  '有限责任公司', '股份有限公司', '个体工商户', '个人独资企业',
  '合伙企业', '农民专业合作社', '国有独资公司', '外商投资企业', '其他'
];

// 供货品类选项
const SUPPLY_CATEGORY_OPTIONS = [
  { value: '米面油', label: '🌾 米面油' },
  { value: '蔬菜', label: '🥦 蔬菜' },
  { value: '肉类', label: '🥩 肉类' },
  { value: '蛋类', label: '🥚 蛋类' },
  { value: '奶类', label: '🥛 奶类' },
  { value: '调味品', label: '🧂 调味品' },
  { value: '水果', label: '🍎 水果' },
  { value: '其他', label: '📦 其他' }
];

// 配送方式选项
const DELIVERY_MODE_OPTIONS = [
  '自有车辆配送', '冷链运输', '第三方物流', '供应商自送', '专车配送'
];

// 结算方式选项
const SETTLEMENT_METHODS = [
  '现结（货到付款）', '周结', '半月结', '月结', '季结', '账期结算'
];


// ============================================================
// 二、主渲染函数 - 供应商管理页面
// ============================================================
function renderPurchase() {
  const el = document.getElementById('page-purchase');
  
  // 计算统计指标
  const total = suppliersData.length;
  const validContract = suppliersData.filter(s => s.contract && new Date(s.contract.endDate) >= new Date()).length;
  
  // 资质预警检测（证书即将过期或已过期）
  let warnCount = 0;
  suppliersData.forEach(s => {
    if (s.certificates) {
      s.certificates.forEach(c => {
        const daysLeft = c.expireDate === '长期' ? 999 : Math.ceil((new Date(c.expireDate) - new Date()) / 86400000);
        if (daysLeft < 30 || c.status === 'expired') warnCount++;
      });
    }
    if (s.status === '预警') warnCount++;
  });
  
  // 从 invData 实时计算供货次数
  var supplyTotal = 0;
  if (typeof invData !== 'undefined') {
    invData.forEach(function(inv) {
      if (inv.type === '入库' && inv.supplier) supplyTotal++;
    });
  }
  if (supplyTotal === 0) {
    supplyTotal = suppliersData.reduce(function(sum, s) { return sum + parseInt(s.supply); }, 0);
  }

  const nextExpire = suppliersData.map(s=>s.contract?s.contract.endDate:s.expire).sort()[0];
  const warnedSuppliers = suppliersData.filter(s => s.status === '预警');

  el.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <div class="page-title">供应商档案管理</div>
        <div class="page-subtitle">供应商资质审核 · 档案管理 · 合同管理 · 证照监控</div>
      </div>
      <div class="page-actions">
        <button class="btn btn-secondary" onclick="showSupplierSchoolMatrix()">
          <span style="margin-right:4px">🏫</span>学校关联矩阵
        </button>
        <button class="btn btn-secondary" onclick="exportSupplierData()">
          <span style="margin-right:4px">📤</span>导出档案
        </button>
        <button class="btn btn-primary" onclick="showAddSupplierFull()">
          <span style="margin-right:4px">+</span>新增供应商
        </button>
      </div>
    </div>

    <!-- 政府合规提示条 -->
    <div style="background:linear-gradient(135deg,#F0F5FF,#E8EDFF);border:1px solid #C9D4FF;border-radius:10px;padding:12px 16px;margin-bottom:16px;display:flex;align-items:center;gap:10px">
      <div style="width:36px;height:36px;border-radius:8px;background:#165DFF;display:flex;align-items:center;justify-content:center;flex-shrink:0">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="white"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/></svg>
      </div>
      <div style="flex:1">
        <div style="font-size:13px;font-weight:700;color:#165DFF">政府级合规要求</div>
        <div style="font-size:12px;color:#4E5969;margin-top:2px">依据《食品安全法》《学校食品安全与营养健康管理规定》，所有供应商须持有有效的<span class="required">营业执照</span>和<span class="required">食品经营许可证</span>。系统将自动监控证照有效期。</div>
      </div>
      ${warnCount > 0 ? `<span class="badge badge-danger badge-dot">${warnCount}项预警</span>` : '<span class="badge badge-success badge-dot">全部合规</span>'}
    </div>

    <!-- 统计卡片 -->
    <div id="supplierStatCards" style="display:grid;grid-template-columns:repeat(5,1fr);gap:14px;margin-bottom:16px"></div>

    <!-- 功能快捷入口 -->
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:16px">
      <div class="card" style="padding:14px;cursor:pointer;border-left:4px solid #165DFF;text-align:center" onclick="showCertificateExpiryMonitor()">
        <span style="font-size:24px">📋</span>
        <div style="font-size:13px;font-weight:700;color:#1D2129;margin-top:6px">证照到期监控</div>
        <div style="font-size:11px;color:#86909C;margin-top:4px">自动提醒 · 过期预警</div>
      </div>
      <div class="card" style="padding:14px;cursor:pointer;border-left:4px solid #00B42A;text-align:center" onclick="showContractManagement()">
        <span style="font-size:24px">📄</span>
        <div style="font-size:13px;font-weight:700;color:#1D2129;margin-top:6px">合同管理中心</div>
        <div style="font-size:11px;color:#86909C;margin-top:4px">${validContract}份有效合同</div>
      </div>
      <div class="card" style="padding:14px;cursor:pointer;border-left:4px solid #FF7D00;text-align:center" onclick="showSupplierQualificationReview()">
        <span style="font-size:24px">✅</span>
        <div style="font-size:13px;font-weight:700;color:#1D2129;margin-top:6px">资质审核</div>
        <div style="font-size:11px;color:#86909C;margin-top:4px">准入审核 · 年度复核</div>
      </div>
      <div class="card" style="padding:14px;cursor:pointer;border-left:4px solid #7B2FBE;text-align:center" onclick="showSupplierRiskAssessment()">
        <span style="font-size:24px">⚠️</span>
        <div style="font-size:13px;font-weight:700;color:#1D2129;margin-top:6px">风险评估</div>
        <div style="font-size:11px;color:#86909C;margin-top:4px">${warnedSuppliers.length}家待关注</div>
      </div>
    </div>

    <!-- 供应商列表 -->
    <div class="card">
      <div class="card-header">
        <div class="card-title">供应商档案列表</div>
        <div style="display:flex;gap:8px;align-items:center">
          <select class="filter-select" onchange="filterSupplierByCategory(this.value)">
            <option value="">全部品类</option>
            ${['米面油','蔬菜','肉类','蛋类','奶类'].map(c=>`<option value="${c}">${c}</option>`).join('')}
          </select>
          <select class="filter-select" onchange="filterSupplierByStatus(this.value)">
            <option value="">全部状态</option>
            <option value="正常">正常</option>
            <option value="预警">预警</option>
            <option value="停用">停用</option>
          </select>
          <input class="filter-select" type="text" placeholder="搜索供应商..." oninput="filterSupplierByName(this.value)" style="width:160px;padding:6px 10px">
        </div>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>供应商名称</th><th>统一社会信用代码</th><th>主营品类</th>
              <th>联系人</th><th>合同有效期</th><th>资质证书</th><th>状态</th><th>操作</th>
            </tr>
          </thead>
          <tbody id="supplierTbody">${renderSupplierRows()}</tbody>
        </table>
      </div>
    </div>
  `;
  renderSupplierStatCards();
}


// ============================================================
// 三、统计卡片渲染
// ============================================================
function renderSupplierStatCards() {
  const total = suppliersData.length;
  const validContract = suppliersData.filter(s => s.contract && new Date(s.contract.endDate) >= new Date()).length;
  
  let warnCount = 0;
  let certExpiringSoon = 0;
  suppliersData.forEach(s => {
    if (s.status === '预警') warnCount++;
    if (s.certificates) {
      s.certificates.forEach(c => {
        if (c.status === 'expiring_soon' || c.status === 'expired') certExpiringSoon++;
      });
    }
  });

  var supplyTotal = 0;
  if (typeof invData !== 'undefined') {
    invData.forEach(function(inv) { if (inv.type === '入库' && inv.supplier) supplyTotal++; });
  }
  if (supplyTotal === 0) {
    supplyTotal = suppliersData.reduce(function(sum, s) { return sum + parseInt(s.supply); }, 0);
  }

  const nextExpire = suppliersData.map(s=>s.contract?s.contract.endDate:s.expire).sort()[0];
  const warnedNames = suppliersData.filter(s=>s.status==='预警').map(s=>s.name).slice(0,2).join('、') || '无';

  const container = document.getElementById('supplierStatCards');
  if (!container) return;
  container.innerHTML = `
    <div class="stat-card" onclick="showSupplierListDetail()">
      <div class="stat-card-icon" style="background:#E8EFFF"><svg viewBox="0 0 24 24" width="22" height="22" fill="#165DFF"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg></div>
      <div class="stat-card-value" style="color:#165DFF">${total}</div>
      <div class="stat-card-label">合作供应商</div>
      <div class="stat-card-trend" style="color:#86909C">覆盖 ${[...new Set(suppliersData.flatMap(s=>s.supplyCategories))].length} 个品类</div>
    </div>
    <div class="stat-card" onclick="showContractManagement()">
      <div class="stat-card-icon" style="background:#E8F8ED"><svg viewBox="0 0 24 24" width="22" height="22" fill="#00B42A"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg></div>
      <div class="stat-card-value" style="color:#00B42A">${validContract}</div>
      <div class="stat-card-label">有效合同</div>
      <div class="stat-card-trend" style="color:#86909C">最近到期 ${nextExpire}</div>
    </div>
    <div class="stat-card" onclick="${certExpiringSoon > 0 ? 'showCertificateExpiryMonitor()' : ''}" style="cursor:${certExpiringSoon > 0 ? 'pointer' : 'default'}">
      <div class="stat-card-icon" style="background:${certExpiringSoon > 0 ? '#FFF3E8' : '#F7F8FA'}"><svg viewBox="0 0 24 24" width="22" height="22" fill="${certExpiringSoon > 0 ? '#FF7D00' : '#86909C'}"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/></svg></div>
      <div class="stat-card-value" style="color:${certExpiringSoon > 0 ? '#FF7D00' : '#86909C'}">${certExpiringSoon}</div>
      <div class="stat-card-label">证照预警</div>
      <div class="stat-card-trend" style="color:${certExpiringSoon > 0 ? '#FF7D00' : '#86909C'}">${certExpiringSoon > 0 ? '需及时处理' : '全部正常'}</div>
    </div>
    <div class="stat-card" onclick="${warnCount > 0 ? 'showSupplierRiskAssessment()' : ''}" style="cursor:${warnCount > 0 ? 'pointer' : 'default'}">
      <div class="stat-card-icon" style="background:${warnCount > 0 ? '#FFECEC' : '#F7F8FA'}"><svg viewBox="0 0 24 24" width="22" height="22" fill="${warnCount > 0 ? '#F53F3F' : '#86909C'}"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg></div>
      <div class="stat-card-value" style="color:${warnCount > 0 ? '#F53F3F' : '#86909C'}${warnCount}</div>
      <div class="stat-card-label">风险预警</div>
      <div class="stat-card-trend" style="color:${warnCount > 0 ? '#F53F3F' : '#86909C'}">${warnedNames}</div>
    </div>
    <div class="stat-card" onclick="showSupplyDetail()">
      <div class="stat-card-icon" style="background:#F0F5FF"><svg viewBox="0 0 24 24" width="22" height="22" fill="#165DFF"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg></div>
      <div class="stat-card-value">${supplyTotal}</div>
      <div class="stat-card-label">本月供货批次</div>
      <div class="stat-card-trend trend-up">↑ 数据来源：出入库记录</div>
    </div>
  `;
}


// ============================================================
// 四、供应商列表行渲染
// ============================================================
function renderSupplierRows(data) {
  const list = data || suppliersData;
  return list.map(s => {
    // 分析资质证书状态
    let certValid = 0, certWarning = 0, certExpired = 0;
    if (s.certificates) {
      s.certificates.forEach(c => {
        if (c.status === 'valid') certValid++;
        else if (c.status === 'expiring_soon') certWarning++;
        else if (c.status === 'expired') certExpired++;
      });
    }
    const totalCerts = certValid + certWarning + certExpired;
    
    // 状态样式映射
    const statusMap = {
      '正常': { cls: 'badge-success', dot: true, text: '正常' },
      '预警': { cls: 'badge-danger', dot: true, text: '预警' },
      '停用': { cls: 'badge-gray', dot: false, text: '停用' },
    };
    const st = statusMap[s.status] || statusMap['正常'];

    return `
      <tr>
        <td>
          <div style="display:flex;align-items:center;gap:10px">
            <div style="width:32px;height:32px;border-radius:8px;background:${s.cat==='米面油'?'#EBF0FF':s.cat==='蔬菜'?'#E8F8ED':s.cat==='肉类'?'#FFECEC':s.cat==='蛋类'?'#FFF3E8':'#F2E8FF'};display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0">
              ${{'米面油':'🌾','蔬菜':'🥦','肉类':'🥩','蛋类':'🥚','奶类':'🥛'}[s.cat]||'📦'}
            </div>
            <div>
              <div style="font-weight:600;color:#1D2129">${s.name}</div>
              <div style="font-size:11px;color:#86909C">${s.enterpriseType||''}</div>
            </div>
          </div>
        </td>
        <td><span style="font-family:monospace;font-size:12px;color:#4E5969">${s.creditCode||'—'}</span></td>
        <td>${s.supplyCategories.map(c => `<span class="badge badge-primary" style="margin-right:4px;font-size:11px">${c}</span>`).join('')}</td>
        <td>
          <div style="font-size:13px">${s.contactName||'—'}</div>
          <div style="font-size:11px;color:#86909C">${s.contactPhone||'—'}</div>
        </td>
        <td>
          <div style="font-size:13px">${s.contract?s.contract.startDate+' ~ '+s.contract.endDate:'—'}</div>
          <div style="font-size:11px;color:${new Date(s.contract?s.contract.endDate:s.expire)<new Date()?'#F53F3F':new Date(s.contract?s.contract.endDate:s.expire)<=new Date(Date.now()+90*86400000)?'#FF7D00':'#00B42A'}">
            ${getDaysRemainingText(s.contract?s.contract.endDate:s.expire)}
          </div>
        </td>
        <td>
          <div style="display:flex;align-items:center;gap:6px">
            <span style="font-size:13px;font-weight:600;color:#00B42A">${totalCerts}项</span>
            ${certExpired > 0 ? `<span class="badge badge-danger" style="font-size:10px">${certExpired}过期</span>` : ''}
            ${certWarning > 0 ? `<span class="badge badge-warning" style="font-size:10px">${certWarning}临期</span>` : ''}
          </div>
        </td>
        <td><span class="badge ${st.cls}${st.dot?' badge-dot':''}">${st.text}</span></td>
        <td>
          <div style="display:flex;flex-wrap:wrap;gap:4px">
            <button class="btn btn-sm btn-primary" onclick="showSupplierProfile('${s.id}')">档案</button>
            <button class="btn btn-sm btn-ghost" onclick="showSupplierCertificates('${s.id}')">资质</button>
            <button class="btn btn-sm btn-ghost" onclick="showSupplierContractDetail('${s.id}')">合同</button>
            <button class="btn btn-sm btn-secondary" onclick="editSupplier('${s.id}')">编辑</button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function getDaysRemainingText(dateStr) {
  if (!dateStr || dateStr === '长期') return dateStr || '—';
  const days = Math.ceil((new Date(dateStr) - new Date()) / 86400000);
  if (days < 0) return `已过期 ${Math.abs(days)} 天`;
  if (days <= 30) return `${days}天后到期 ⚠️`;
  if (days <= 90) return `剩余 ${days} 天`;
  return `剩余 ${days} 天`;
}


// ============================================================
// 五、筛选功能
// ============================================================
function filterSupplierByCategory(val) {
  const filtered = val ? suppliersData.filter(s => s.supplyCategories.includes(val)) : suppliersData;
  document.getElementById('supplierTbody').innerHTML = renderSupplierRows(filtered);
}
function filterSupplierByStatus(val) {
  const filtered = val ? suppliersData.filter(s => s.status === val) : suppliersData;
  document.getElementById('supplierTbody').innerHTML = renderSupplierRows(filtered);
}
function filterSupplierByName(keyword) {
  if (!keyword.trim()) { document.getElementById('supplierTbody').innerHTML = renderSupplierRows(); return; }
  const kw = keyword.toLowerCase();
  const filtered = suppliersData.filter(s => 
    s.name.toLowerCase().includes(kw) || 
    (s.creditCode && s.creditCode.toLowerCase().includes(kw)) ||
    (s.contactName && s.contactName.toLowerCase().includes(kw))
  );
  document.getElementById('supplierTbody').innerHTML = renderSupplierRows(filtered);
}


// ============================================================
// 六、新增供应商（完整版 - 政府级）
// ============================================================
function showAddSupplierFull() {
  showModal(
    `<div style="display:flex;align-items:center;gap:8px"><span style="font-size:20px">🏭</span> 新增供应商档案</div>`,
    getSupplierFormHTML(),
    '提交审核',
    submitNewSupplier
  );
  
  setTimeout(() => initSupplierFormInteractions(), 100);
}

function getSupplierFormHTML(isEdit, supplierId) {
  const s = isEdit ? suppliersData.find(x => x.id === supplierId) : null;
  
  return `
    <!-- 步骤指示器 -->
    <div style="display:flex;justify-content:center;gap:0;margin-bottom:20px">
      ${[
        ['step1','基本信息'],['step2','法人联系'],['step3','资质证书'],['step4','合同信息'],['step5','供应账户']
      ].map(([id,label],i)=>`
        <div id="${id}" class="supplier-form-step" data-step="${i+1}" style="padding:8px 16px;background:${i===0?'#165DFF':'#F2F3F5'};color:${i===0?'#fff':'#86909C'};border-radius:20px 20px 0 0;font-size:12px;font-weight:600;cursor:pointer;transition:all 0.3s" onclick="switchSupplierFormStep(${i+1})">
          ${i+1}. ${label}
        </div>
      `).join('<div style="width:1px;height:20px;background:#E5E6EB;margin:auto 4px"></div>')}
    </div>

    <!-- 表单内容容器 -->
    <div id="supplierFormContent" style="max-height:420px;overflow-y:auto;padding-right:8px">
      <!-- Step 1: 基本信息 -->
      <div id="formStep1" class="supplier-form-panel">
        <div style="font-size:14px;font-weight:700;color:#1D2129;margin-bottom:12px;padding-bottom:8px;border-bottom:2px solid #165DFF">📋 第一步：企业基本信息</div>
        
        <div class="form-group">
          <label class="form-label">供应商名称（企业全称）<span class="required">*</span></label>
          <input class="form-control" id="sf_name" placeholder="请输入营业执照上的企业全称" value="${s?s.name:''}">
          <div style="font-size:11px;color:#86909C;margin-top:4px">须与营业执照完全一致</div>
        </div>
        
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">统一社会信用代码<span class="required">*</span></label>
            <input class="form-control" id="sf_creditCode" placeholder="18位统一社会信用代码" maxlength="18" value="${s?s.creditCode:''}">
          </div>
          <div class="form-group">
            <label class="form-label">企业类型<span class="required">*</span></label>
            <select class="form-control" id="sf_enterpriseType">
              <option value="">请选择</option>
              ${ENTERPRISE_TYPES.map(t=>`<option value="${t}" ${s&&s.enterpriseType===t?'selected':''}>${t}</option>`).join('')}
            </select>
          </div>
        </div>
        
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">成立/注册日期<span class="required">*</span></label>
            <input class="form-control" id="sf_establishDate" type="date" value="${s?s.establishDate:''}">
          </div>
          <div class="form-group">
            <label class="form-label">注册资金</label>
            <input class="form-control" id="sf_registeredCapital" placeholder="如：500万元" value="${s?s.registeredCapital:''}">
          </div>
        </div>
        
        <div class="form-group">
          <label class="form-label">经营范围</label>
          <textarea class="form-control" id="sf_businessScope" rows="2" placeholder="按营业执照填写经营范围" value="${s?s.businessScope:''}" style="resize:none"></textarea>
        </div>
        
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">经营状态</label>
            <select class="form-control" id="sf_businessStatus">
              <option value="在业" ${(!s||s.businessStatus==='在业')?'selected':''}>在业</option>
              <option value="存续" ${(s&&s.businessStatus==='存续')?'selected':''}>存续</option>
              <option value="歇业" ${(s&&s.businessStatus==='歇业')?'selected':''}>歇业</option>
              <option value="注销" ${(s&&s.businessStatus==='注销')?'selected':''}>注销</option>
              <option value="吊销" ${(s&&s.businessStatus==='吊销')?'selected':''}>吊销</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">从业人数</label>
            <input class="form-control" id="sf_employeeCount" type="number" placeholder="企业员工总数" value="${s?s.employeeCount:''}">
          </div>
        </div>
        
        <div class="form-group">
          <label class="form-label">公司注册地址<span class="required">*</span></label>
          <textarea class="form-control" id="sf_address" rows="2" placeholder="省/市/区/街道/门牌号，详细到门牌号" value="${s?s.address:''}" style="resize:none"></textarea>
        </div>
      </div>

      <!-- Step 2: 法人与联系信息 -->
      <div id="formStep2" class="supplier-form-panel" style="display:none">
        <div style="font-size:14px;font-weight:700;color:#1D2129;margin-bottom:12px;padding-bottom:8px;border-bottom:2px solid #00B42A">👤 第二步：法人代表 & 联系信息</div>
        
        <div style="background:#FFF7E8;border-radius:8px;padding:10px 14px;margin-bottom:14px;font-size:12px;color:#FF7D00">
          ⚠️ 法定代表人信息用于法律责任追溯，请确保准确无误
        </div>
        
        <div class="form-group">
          <label class="form-label">法定代表人姓名<span class="required">*</span></label>
          <input class="form-control" id="sf_legalPerson" placeholder="身份证件上姓名" value="${s?s.legalPerson:''}">
        </div>
        
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">法定代表人身份证号<span class="required">*</span></label>
            <input class="form-control" id="sf_legalIdCard" placeholder="18位身份证号" maxlength="18" value="${s?s.legalIdCard:''}">
          </div>
          <div class="form-group">
            <label class="form-label">法人联系电话<span class="required">*</span></label>
            <input class="form-control" id="sf_legalPhone" type="tel" placeholder="11位手机号" maxlength="11" value="${s?s.legalPhone:''}">
          </div>
        </div>
        
        <div class="form-group">
          <label class="form-label">法人职务</label>
          <input class="form-control" id="sf_legalPosition" placeholder="如：执行董事 / 总经理 / 负责人" value="${s?s.legalPosition:''}">
        </div>
        
        <div style="height:1px;background:#E5E6EB;margin:18px 0"></div>
        <div style="font-size:13px;font-weight:600;color:#4E5969;margin-bottom:10px">📞 业务联系方式</div>
        
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">业务联系人<span class="required">*</span></label>
            <input class="form-control" id="sf_contactName" placeholder="日常对接联系人姓名" value="${s?s.contactName:''}">
          </div>
          <div class="form-group">
            <label class="form-label">联系电话<span class="required">*</span></label>
            <input class="form-control" id="sf_contactPhone" type="tel" placeholder="11位手机号" maxlength="11" value="${s?s.contactPhone:''}">
          </div>
        </div>
        
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">电子邮箱</label>
            <input class="form-control" id="sf_email" type="email" placeholder="接收电子合同和通知" value="${s?s.email:''}">
          </div>
          <div class="form-group">
            <label class="form-label">公司座机</label>
            <input class="form-control" id="sf_companyPhone" placeholder="区号-电话号码" value="${s?s.companyPhone:''}">
          </div>
        </div>
      </div>

      <!-- Step 3: 资质证书 -->
      <div id="formStep3" class="supplier-form-panel" style="display:none">
        <div style="font-size:14px;font-weight:700;color:#1D2129;margin-bottom:12px;padding-bottom:8px;border-bottom:2px solid #FF7D00">📜 第三步：资质证书上传</div>
        
        <div style="background:#E8F5E9;border-radius:8px;padding:10px 14px;margin-bottom:14px;font-size:12px;color:#00B42A">
          ✅ 根据《食品安全法》规定，食品经营者必须持有有效的营业执照和食品经营许可证
        </div>
        
        <!-- 营业执照（必填）-->
        <div class="cert-upload-section" data-cert-type="businessLicense">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">
            <span style="font-size:18px">📄</span>
            <span style="font-size:14px;font-weight:700">营业执照</span>
            <span class="badge badge-danger" style="font-size:10px">必填</span>
          </div>
          <div class="form-row">
            <div class="form-group"><label class="form-label">统一社会信用代码<span class="required">*</span></label><input class="form-control cert-input" data-field="number" placeholder="与基本信息一致" value="${s?getExistingCertValue(s,'businessLicense','number'):''}"></div>
            <div class="form-group"><label class="form-label">注册资本</label><input class="form-control cert-input" data-field="registeredCap" placeholder="如：500万元人民币"></div>
          </div>
          <div class="form-row">
            <div class="form-group"><label class="form-label">成立日期</label><input class="form-control cert-input" data-field="issueDate" type="date"></div>
            <div class="form-group"><label class="form-label">营业期限至</label><input class="form-control cert-input" data-field="expireDate" type="date" placeholder="长期请留空"></div>
          </div>
          <div class="form-group"><label class="form-label">发证机关</label><input class="form-control cert-input" data-field="issuer" placeholder="如：XX市市场监督管理局" value="${s?getExistingCertValue(s,'businessLicense','issuer'):''}"></div>
          <div class="form-group">
            <label class="form-label">营业执照照片/扫描件</label>
            <div class="file-upload-zone" id="uploadZone_businessLicense" onclick="triggerFileUpload('businessLicense')">
              <div style="text-align:center;padding:20px">
                <div style="font-size:32px;margin-bottom:8px">📷</div>
                <div style="font-size:13px;color:#4E5969">点击上传或拖拽文件至此</div>
                <div style="font-size:11px;color:#86909C;margin-top:4px">支持 JPG/PNG/PDF，最大 10MB</div>
              </div>
              <input type="file" id="fileInput_businessLicense" accept=".jpg,.jpeg,.png,.pdf" style="display:none" onchange="handleFileUpload(this,'businessLicense')">
            </div>
            <div id="filePreview_businessLicense" class="file-preview-area"></div>
          </div>
        </div>

        <!-- 食品经营许可证（必填）-->
        <div class="cert-upload-section" data-cert-type="foodBusinessLicense" style="margin-top:16px;border-top:1px dashed #E5E6EB;padding-top:16px">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">
            <span style="font-size:18px">🍽️</span>
            <span style="font-size:14px;font-weight:700">食品经营许可证</span>
            <span class="badge badge-danger" style="font-size:10px">必填</span>
          </div>
          <div class="form-row">
            <div class="form-group"><label class="form-label">许可证编号<span class="required">*</span></label><input class="form-control cert-input" data-type="foodBusinessLicense" data-field="number" placeholder="JY开头" value="${s?getExistingCertValue(s,'foodBusinessLicense','number'):''}"></div>
            <div class="form-group"><label class="form-label">经营项目</label><input class="form-control cert-input" data-field="scope" placeholder="预包装食品销售/餐饮服务等"></div>
          </div>
          <div class="form-row">
            <div class="form-group"><label class="form-label">发证日期</label><input class="form-control cert-input" data-field="issueDate" type="date" value="${s?getExistingCertValue(s,'foodBusinessLicense','issueDate'):''}"></div>
            <div class="form-group"><label class="form-label">有效期至<span class="required">*</span></label><input class="form-control cert-input" data-field="expireDate" type="date" value="${s?getExistingCertValue(s,'foodBusinessLicense','expireDate'):''}"></div>
          </div>
          <div class="form-group"><label class="form-label">发证机关</label><input class="form-control cert-input" data-field="issuer" placeholder="如：XX市市场监督管理局" value="${s?getExistingCertValue(s,'foodBusinessLicense','issuer'):''}"></div>
          <div class="form-group">
            <label class="form-label">许可证照片/扫描件</label>
            <div class="file-upload-zone" id="uploadZone_foodBusinessLicense" onclick="triggerFileUpload('foodBusinessLicense')">
              <div style="text-align:center;padding:16px"><div style="font-size:28px;margin-bottom:6px">📷</div><div style="font-size:12px;color:#4E5969">点击上传许可证图片</div></div>
              <input type="file" id="fileInput_foodBusinessLicense" accept=".jpg,.jpeg,.png,.pdf" style="display:none" onchange="handleFileUpload(this,'foodBusinessLicense')">
            </div>
            <div id="filePreview_foodBusinessLicense" class="file-preview-area"></div>
          </div>
        </div>

        <!-- 其他可选证书 -->
        <div style="margin-top:16px;border-top:1px dashed #E5E6EB;padding-top:16px">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
            <span style="font-size:14px;font-weight:700;color:#4E5969">➕ 其他资质证书（选填）</span>
            <button class="btn btn-sm btn-ghost" onclick="addOptionalCertRow()">+ 添加证书</button>
          </div>
          <div id="optionalCertContainer">
            ${s ? s.certificates.filter(c => !['businessLicense','foodBusinessLicense'].includes(c.type)).map((c, idx) => `
              <div class="optional-cert-row" style="background:#F7F8FA;border-radius:8px;padding:12px;margin-bottom:10px">
                <div class="form-row" style="margin-bottom:8px">
                  <select class="form-control opt-cert-type" style="flex:1">
                    ${Object.entries(CERTIFICATE_TYPES).filter(([k,v])=>!['businessLicense','foodBusinessLicense'].includes(k)).map(([k,v])=>`<option value="${k}" ${c.type===k?'selected':''}>${v.name}</option>`).join('')}
                  </select>
                  <button class="btn btn-sm btn-ghost" style="color:#F53F3F" onclick="this.closest('.optional-cert-row').remove()">✕</button>
                </div>
                <div class="form-row">
                  <div class="form-group" style="flex:1"><label class="form-label">证书编号</label><input class="form-control" value="${c.number}"></div>
                  <div class="form-group" style="flex:1"><label class="form-label">有效期至</label><input class="form-control" type="date" value="${c.expireDate}"></div>
                  <div class="form-group" style="flex:1"><label class="form-label">发证机关</label><input class="form-control" value="${c.issuer}"></div>
                </div>
              </div>
            `).join('') : ''}
          </div>
        </div>
      </div>

      <!-- Step 4: 合同信息 -->
      <div id="formStep4" class="supplier-form-panel" style="display:none">
        <div style="font-size:14px;font-weight:700;color:#1D2129;margin-bottom:12px;padding-bottom:8px;border-bottom:2px solid #7B2FBE">📄 第四步：采购合同信息</div>
        
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">合同编号<span class="required">*</span></label>
            <input class="form-control" id="sf_contractNo" placeholder="系统自动生成或手动输入" value="${s?(s.contract?s.contractNo:''):'HT-'+generateContractNo()}">
          </div>
          <div class="form-group">
            <label class="form-label">合同类型<span class="required">*</span></label>
            <select class="form-control" id="sf_contractType">
              <option value="年度框架合同" ${(s&&s.contract&&s.contract.contractType==='年度框架合同')?'selected':''}>年度框架合同</option>
              <option value="季度合同" ${(s&&s.contract&&s.contract.contractType==='季度合同')?'selected':''}>季度合同</option>
              <option value="单次采购合同" ${(s&&s.contract&&s.contract.contractType==='单次采购合同')?'selected':''}>单次采购合同</option>
              <option value="补充协议" ${(s&&s.contract&&s.contract.contractType==='补充协议')?'selected':''}>补充协议</option>
            </select>
          </div>
        </div>
        
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">合同起始日期<span class="required">*</span></label>
            <input class="form-control" id="sf_contractStart" type="date" value="${s?(s.contract?s.contract.startDate:''):''}">
          </div>
          <div class="form-group">
            <label class="form-label">合同截止日期<span class="required">*</span></label>
            <input class="form-control" id="sf_contractEnd" type="date" value="${s?(s.contract?s.contract.endDate:''):''}">
          </div>
        </div>
        
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">合同金额上限（万元）</label>
            <input class="form-control" id="sf_maxAmount" type="number" step="0.01" min="0" value="${s?(s.contract?s.contract.maxAmount:''):''}" placeholder="本合同最高采购额度">
          </div>
          <div class="form-group">
            <label class="form-label">限价折扣系数<span class="required">*</span></label>
            <input class="form-control" id="sf_discountRate" type="number" step="0.01" min="0.5" max="1.0" value="${s?(s.contract?s.contract.discountRate:'1.0'):1.0}" placeholder="1.0=无折扣，0.9=9折">
            <div style="font-size:11px;color:#86909C;margin-top:2px">报价限价 = 合同基准价 × 折扣系数</div>
          </div>
        </div>
        
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">结算方式</label>
            <select class="form-control" id="sf_settlementMethod">
              ${SETTLEMENT_METHODS.map(m=>`<option value="${m}" ${(s&&s.contract&&s.settlementMethod===m)?'selected':''}>${m}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">付款账期（天）</label>
            <input class="form-control" id="sf_paymentTerm" type="number" min="0" max="180" value="${s?(s.contract?s.contract.paymentTerm:'30'):30}" placeholder="发票后多少天付款">
          </div>
        </div>
        
        <div class="form-group">
          <label class="form-label">供货品类（多选）<span class="required">*</span></label>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:6px" id="sf_categoryCheckboxes">
            ${SUPPLY_CATEGORY_OPTIONS.map(opt => `
              <label style="display:flex;align-items:center;gap:4px;padding:6px 12px;background:${s&&s.supplyCategories.includes(opt.value)?'#E8F5FF':'#F7F8FA'};border:1px solid ${s&&s.supplyCategories.includes(opt.value)?'#165DFF':'#E5E6EB'};border-radius:6px;cursor:pointer;font-size:13px">
                <input type="checkbox" value="${opt.value}" ${s&&s.supplyCategories.includes(opt.value)?'checked':''} onchange="toggleCatCheckbox(this)" style="accent-color:#165DFF"> ${opt.label}
              </label>
            `).join('')}
          </div>
        </div>
        
        <div class="form-group">
          <label class="form-label">合同文件/扫描件</label>
          <div class="file-upload-zone" onclick="triggerFileUpload('contractFile')">
            <div style="text-align:center;padding:14px"><div style="font-size:24px;margin-bottom:4px">📄</div><div style="font-size:12px;color:#4E5969">点击上传合同扫描件</div></div>
            <input type="file" id="fileInput_contractFile" accept=".jpg,.jpeg,.png,.pdf" style="display:none" onchange="handleFileUpload(this,'contractFile')">
          </div>
        </div>
      </div>

      <!-- Step 5: 供应信息 & 银行账户 -->
      <div id="formStep5" class="supplier-form-panel" style="display:none">
        <div style="font-size:14px;font-weight:700;color:#1D2129;margin-bottom:12px;padding-bottom:8px;border-bottom:2px solid #00B42A">🚛 第五步：供应能力 & 银行账户</div>
        
        <div style="font-size:13px;font-weight:600;color:#4E5969;margin-bottom:10px">📍 供应信息</div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">配送范围</label>
            <input class="form-control" id="sf_deliveryRange" placeholder="如：南郑区全境" value="${s?s.deliveryRange:''}">
          </div>
          <div class="form-group">
            <label class="form-label">供货响应时间</label>
            <input class="form-control" id="sf_responseTime" placeholder="如：24小时内 / 当日达 / 次日达" value="${s?s.responseTime:''}">
          </div>
        </div>
        
        <div class="form-group">
          <label class="form-label">配送方式</label>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:6px">
            ${DELIVERY_MODE_OPTIONS.map(m => `
              <label style="display:flex;align-items:center;gap:4px;padding:6px 12px;background:${s&&s.deliveryMode.includes(m)?'#E8F5FF':'#F7F8FA'};border:1px solid ${s&&s.deliveryMode.includes(m)?'#165DFF':'#E5E6EB'};border-radius:6px;cursor:pointer;font-size:13px">
                <input type="checkbox" value="${m}" ${s&&s.deliveryMode.includes(m)?'checked':''} onchange="toggleDeliveryCheckbox(this)" style="accent-color:#165DFF"> ${m}
              </label>
            `).join('')}
          </div>
        </div>
        
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">最低起订金额（元）</label>
            <input class="form-control" id="sf_minOrderAmount" type="number" min="0" value="${s?s.minOrderAmount:''}" placeholder="单次最低采购金额">
          </div>
          <div class="form-group">
            <label class="form-label">厂房/场地面积</label>
            <input class="form-control" id="sf_factoryArea" placeholder="如：5000平方米" value="${s?s.factoryArea:''}">
          </div>
        </div>
        
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">冷库容量</label>
            <input class="form-control" id="sf_coldStorage" placeholder="如：200吨" value="${s?s.coldStorageCapacity:''}">
          </div>
          <div class="form-group">
            <label class="form-label">配送车辆数</label>
            <input class="form-control" id="sf_vehicleCount" type="number" min="0" value="${s?s.vehicleCount:''}">
          </div>
        </div>

        <div style="height:1px;background:#E5E6EB;margin:18px 0"></div>
        <div style="font-size:13px;font-weight:600;color:#4E5969;margin-bottom:10px">🏦 银行账户信息</div>
        <div style="background:#F0F5FF;border-radius:8px;padding:10px 14px;margin-bottom:14px;font-size:12px;color:#165DFF">
          💡 银行账户信息用于财务对公转账，开户名称必须与企业名称一致
        </div>
        
        <div class="form-group">
          <label class="form-label">开户银行<span class="required">*</span></label>
          <input class="form-control" id="sf_bankName" placeholder="如：中国农业银行XX支行" value="${s?s.bankInfo.bankName:''}">
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">开户名称<span class="required">*</span></label>
            <input class="form-control" id="sf_accountName" placeholder="须与企业名称完全一致" value="${s?s.bankInfo.accountName:''}">
          </div>
          <div class="form-group">
            <label class="form-label">银行账号<span class="required">*</span></label>
            <input class="form-control" id="sf_accountNumber" placeholder="完整的银行卡号" value="${s?s.bankInfo.accountNumber:''}">
          </div>
        </div>

        <div style="height:1px;background:#E5E6EB;margin:18px 0"></div>
        <div class="form-group">
          <label class="form-label">企业简介 / 备注信息</label>
          <textarea class="form-control" id="sf_description" rows="3" placeholder="企业优势、生产能力、特色说明等" style="resize:none">${s?s.description:''}</textarea>
        </div>
      </div>
    </div>
    
    <!-- 底部操作按钮 -->
    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;padding-top:14px;border-top:1px solid #E5E6EB">
      <button class="btn btn-secondary" id="prevStepBtn" onclick="prevSupplierFormStep()" style="display:none">← 上一步</button>
      <div style="flex:1"></div>
      <button class="btn btn-primary" id="nextStepBtn" onclick="nextSupplierFormStep()">下一步 →</button>
    </div>
  `;
}

// 辅助函数：获取已有证书值
function getExistingCertValue(supplier, certType, field) {
  const cert = supplier.certificates ? supplier.certificates.find(c => c.type === certType) : null;
  return cert ? (cert[field] || '') : '';
}

// 生成合同编号
function generateContractNo() {
  const now = new Date();
  return now.getFullYear() + String(now.getMonth()+1).padStart(2,'0') + String(now.getDate()).padStart(2,'0') + '-' + Math.floor(Math.random()*9000+1000);
}

// 步骤切换
let currentFormStep = 1;
function switchSupplierFormStep(step) { goToSupplierFormStep(step); }
function nextSupplierFormStep() {
  if (currentFormStep < 5) goToSupplierFormStep(currentFormStep + 1);
  else { /* 最后一步，提交 */ }
}
function prevSupplierFormStep() {
  if (currentFormStep > 1) goToSupplierFormStep(currentFormStep - 1);
}

function goToSupplierFormStep(step) {
  currentFormStep = step;
  // 切换面板显示
  for (let i = 1; i <= 5; i++) {
    const panel = document.getElementById('formStep'+i);
    if (panel) panel.style.display = i === step ? 'block' : 'none';
    const stepEl = document.getElementById('step'+i);
    if (stepEl) {
      stepEl.style.background = i <= step ? '#165DFF' : '#F2F3F5';
      stepEl.style.color = i <= step ? '#fff' : '#86909C';
    }
  }
  // 更新按钮状态
  const prevBtn = document.getElementById('prevStepBtn');
  const nextBtn = document.getElementById('nextStepBtn');
  if (prevBtn) prevBtn.style.display = step > 1 ? 'inline-block' : 'none';
  if (nextBtn) {
    nextBtn.style.display = step < 5 ? 'inline-block' : 'none';
    nextBtn.textContent = step === 4 ? '下一步 →' : (step < 4 ? '下一步 →' : '');
  }
  // 滚动到顶部
  const content = document.getElementById('supplierFormContent');
  if (content) content.scrollTop = 0;
}

function toggleCatCheckbox(el) {
  el.parentElement.style.background = el.checked ? '#E8F5FF' : '#F7F8FA';
  el.parentElement.style.borderColor = el.checked ? '#165DFF' : '#E5E6EB';
}
function toggleDeliveryCheckbox(el) {
  el.parentElement.style.background = el.checked ? '#E8F5FF' : '#F7F8FA';
  el.parentElement.style.borderColor = el.checked ? '#165DFF' : '#E5E6EB';
}

function addOptionalCertRow() {
  const container = document.getElementById('optionalCertContainer');
  const html = `
    <div class="optional-cert-row" style="background:#F7F8FA;border-radius:8px;padding:12px;margin-bottom:10px">
      <div class="form-row" style="margin-bottom:8px">
        <select class="form-control opt-cert-type" style="flex:1">
          ${Object.entries(CERTIFICATE_TYPES).filter(([k,v])=>!['businessLicense','foodBusinessLicense'].includes(k)).map(([k,v])=>`<option value="${k}">${v.name}</option>`).join('')}
        </select>
        <button class="btn btn-sm btn-ghost" style="color:#F53F3F" onclick="this.closest('.optional-cert-row').remove()">✕ 移除</button>
      </div>
      <div class="form-row">
        <div class="form-group" style="flex:1"><label class="form-label">证书编号</label><input class="form-control"></div>
        <div class="form-group" style="flex:1"><label class="form-label">有效期至</label><input class="form-control" type="date"></div>
        <div class="form-group" style="flex:1"><label class="form-label">发证机关</label><input class="form-control"></div>
      </div>
    </div>
  `;
  if (container) container.insertAdjacentHTML('beforeend', html);
}

// 文件上传处理（模拟）
function triggerFileUpload(type) {
  const input = document.getElementById('fileInput_' + type);
  if (input) input.click();
}
function handleFileUpload(input, type) {
  const file = input.files[0];
  if (!file) return;
  // 检查文件大小
  if (file.size > 10 * 1024 * 1024) { showToast('文件大小不能超过10MB', 'error'); return; }
  // 显示预览
  const previewArea = document.getElementById('filePreview_' + type);
  if (previewArea) {
    previewArea.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;margin-top:8px;padding:10px;background:#F0FFF4;border:1px solid #B7EB8F;border-radius:8px">
        <span style="font-size:24px">${file.type.startsWith('image/')?'🖼️':'📄'}</span>
        <div style="flex:1">
          <div style="font-size:13px;font-weight:600;color:#1D2129">${file.name}</div>
          <div style="font-size:11px;color:#86909C">${(file.size/1024).toFixed(1)}KB · 已选择</div>
        </div>
        <button class="btn btn-sm btn-ghost" style="color:#F53F3F" onclick="clearFilePreview('${type}')">✕</button>
      </div>
    `;
  }
  showToast(`「${file.name}」已选择`, 'success');
}
function clearFilePreview(type) {
  const previewArea = document.getElementById('filePreview_' + type);
  if (previewArea) previewArea.innerHTML = '';
  const input = document.getElementById('fileInput_' + type);
  if (input) input.value = '';
}

function initSupplierFormInteractions() {
  currentFormStep = 1;
  goToSupplierFormStep(1);
}


// ============================================================
// 七、提交新供应商
// ============================================================
function submitNewSupplier() {
  // 收集各步骤数据
  const data = {
    id: 'SUP' + String(Date.now()).slice(-6),
    name: document.getElementById('sf_name').value.trim(),
    creditCode: document.getElementById('sf_creditCode').value.trim(),
    enterpriseType: document.getElementById('sf_enterpriseType').value,
    establishDate: document.getElementById('sf_establishDate').value,
    registeredCapital: document.getElementById('sf_registeredCapital').value.trim(),
    businessScope: document.getElementById('sf_businessScope').value.trim(),
    businessStatus: document.getElementById('sf_businessStatus').value,
    address: document.getElementById('sf_address').value.trim(),
    legalPerson: document.getElementById('sf_legalPerson').value.trim(),
    legalIdCard: document.getElementById('sf_legalIdCard').value.trim(),
    legalPhone: document.getElementById('sf_legalPhone').value.trim(),
    legalPosition: document.getElementById('sf_legalPosition').value.trim(),
    contactName: document.getElementById('sf_contactName').value.trim(),
    contactPhone: document.getElementById('sf_contactPhone').value.trim(),
    email: document.getElementById('sf_email').value.trim(),
    companyPhone: document.getElementById('sf_companyPhone').value.trim(),
    
    // 资质证书
    certificates: collectCertificatesFromForm(),
    
    // 合同信息
    contract: {
      contractNo: document.getElementById('sf_contractNo').value.trim(),
      startDate: document.getElementById('sf_contractStart').value,
      endDate: document.getElementById('sf_contractEnd').value,
      contractType: document.getElementById('sf_contractType').value,
      maxAmount: parseFloat(document.getElementById('sf_maxAmount').value) || 0,
      discountRate: parseFloat(document.getElementById('sf_discountRate').value) || 1.0,
      settlementMethod: document.getElementById('sf_settlementMethod').value,
      paymentTerm: parseInt(document.getElementById('sf_paymentTerm').value) || 30,
      status: '有效',
    },
    
    // 供应信息
    supplyCategories: Array.from(document.querySelectorAll('#sf_categoryCheckboxes input:checked')).map(cb => cb.value),
    deliveryRange: document.getElementById('sf_deliveryRange').value.trim(),
    deliveryMode: Array.from(document.querySelectorAll('[id^="sf_"]')).length ? [] : [], // simplified
    responseTime: document.getElementById('sf_responseTime').value.trim(),
    minOrderAmount: parseInt(document.getElementById('sf_minOrderAmount').value) || 0,
    
    // 银行账户
    bankInfo: {
      bankName: document.getElementById('sf_bankName').value.trim(),
      accountName: document.getElementById('sf_accountName').value.trim(),
      accountNumber: document.getElementById('sf_accountNumber').value.trim(),
    },
    
    // 其他
    factoryArea: document.getElementById('sf_factoryArea').value.trim(),
    coldStorageCapacity: document.getElementById('sf_coldStorage').value.trim(),
    vehicleCount: parseInt(document.getElementById('sf_vehicleCount').value) || 0,
    employeeCount: parseInt(document.getElementById('sf_employeeCount').value) || 0,
    description: document.getElementById('sf_description').value.trim(),
    
    // 兼容旧字段
    cat: (Array.from(document.querySelectorAll('#sf_categoryCheckboxes input:checked'))[0] || {}).value || '其他',
    expire: document.getElementById('sf_contractEnd').value,
    limit: '合同价×' + (parseFloat(document.getElementById('sf_discountRate').value)||1.0),
    supply: '0次',
    status: '正常',
    createTime: new Date().toISOString().slice(0,19).replace('T',' '),
    updateTime: new Date().toISOString().slice(0,19).replace('T',' ')
  };

  // 校验必填字段
  const requiredFields = [
    { field: 'name', label: '供应商名称' },
    { field: 'creditCode', label: '统一社会信用代码' },
    { field: 'enterpriseType', label: '企业类型' },
    { field: 'legalPerson', label: '法定代表人' },
    { field: 'contactName', label: '业务联系人' },
    { field: 'contactPhone', label: '联系电话' },
    { field: 'address', label: '公司地址' },
  ];
  
  for (const rf of requiredFields) {
    if (!data[rf.field]) { showToast(`请填写【${rf.label}】`, 'warning'); return; }
  }

  // 校验资质证书（至少有营业执照和食品经营许可证的基本信息）
  if (!data.certificates || data.certificates.length < 2) {
    showToast('请至少完善营业执照和食品经营许可证信息', 'warning');
    switchSupplierFormStep(3);
    return;
  }
  
  if (!data.supplyCategories || data.supplyCategories.length === 0) {
    showToast('请至少选择一个供货品类', 'warning');
    switchSupplierFormStep(4);
    return;
  }

  // 收集配送方式复选框
  data.deliveryMode = [];
  document.querySelectorAll('[onchange*="toggleDeliveryCheckbox"]').forEach(function(cb) {
    if (cb.checked) data.deliveryMode.push(cb.value);
  });

  // 添加到数据源
  suppliersData.push(data);
  
  closeModal();
  showToast('供应商档案已创建，等待资质审核', 'success');
  renderPurchase();
}

// 收集表单中的资质证书数据
function collectCertificatesFromForm() {
  const certs = [];
  
  // 营业执照
  certs.push({
    type: 'businessLicense', name: '营业执照',
    number: document.querySelector('.cert-upload-section[data-cert-type="businessLicense"] .cert-input[data-field="number"]')?.value || '',
    issueDate: document.querySelector('.cert-upload-section[data-cert-type="businessLicense"] .cert-input[data-field="issueDate"]')?.value || '',
    expireDate: document.querySelector('.cert-upload-section[data-cert-type="businessLicense"] .cert-input[data-field="expireDate"]')?.value || '长期',
    issuer: document.querySelector('.cert-upload-section[data-cert-type="businessLicense"] .cert-input[data-field="issuer"]')?.value || '',
    status: 'valid'
  });

  // 食品经营许可证
  certs.push({
    type: 'foodBusinessLicense', name: '食品经营许可证',
    number: document.querySelector('.cert-upload-section[data-cert-type="foodBusinessLicense"] .cert-input[data-field="number"]')?.value || '',
    scope: document.querySelector('.cert-upload-section[data-cert-type="foodBusinessLicense"] .cert-input[data-field="scope"]')?.value || '',
    issueDate: document.querySelector('.cert-upload-section[data-cert-type="foodBusinessLicense"] .cert-input[data-field="issueDate"]')?.value || '',
    expireDate: document.querySelector('.cert-upload-section[data-cert-type="foodBusinessLicense"] .cert-input[data-field="expireDate"]')?.value || '',
    issuer: document.querySelector('.cert-upload-section[data-cert-type="foodBusinessLicense"] .cert-input[data-field="issuer"]')?.value || '',
    status: 'valid'
  });

  // 可选证书
  document.querySelectorAll('.optional-cert-row').forEach(function(row) {
    const typeSelect = row.querySelector('.opt-cert-type');
    const inputs = row.querySelectorAll('input[type="text"], input[type="date"]');
    if (typeSelect && inputs.length >= 3) {
      certs.push({
        type: typeSelect.value,
        name: CERTIFICATE_TYPES[typeSelect.value]?.name || typeSelect.value,
        number: inputs[0]?.value || '',
        expireDate: inputs[1]?.value || '',
        issuer: inputs[2]?.value || '',
        status: 'valid'
      });
    }
  });

  return certs;
}


// ============================================================
// 八、供应商详情查看（完整版）
// ============================================================
function showSupplierProfile(id) {
  const s = suppliersData.find(x => x.id === id);
  if (!s) { showToast('供应商不存在', 'error'); return; }

  // 分析资质状态
  let certSummary = { valid: 0, expiring: 0, expired: 0 };
  if (s.certificates) {
    s.certificates.forEach(c => { certSummary[c.status] = (certSummary[c.status]||0)+1; });
  }

  showModal(
    `<div style="display:flex;align-items:center;gap:8px">
      <div style="width:32px;height:32px;border-radius:8px;background:#165DFF;display:flex;align-items:center;justify-content:center;font-size:16px;color:white">供</div>
      <span>${s.name}</span>
    </div>`,
    `
    <div style="max-height:500px;overflow-y:auto;padding-right:8px">

      <!-- 顶部状态栏 -->
      <div style="display:flex;align-items:center;justify-content:space-between;padding:12px;background:linear-gradient(135deg,#F0F5FF,#E8EEFF);border-radius:10px;margin-bottom:16px">
        <div style="display:flex;align-items:center;gap:12px">
          <div style="font-size:28px">${{'米面油':'🌾','蔬菜':'🥦','肉类':'🥩','蛋类':'🥚','奶类':'🥛'}[s.cat]||'📦'}</div>
          <div>
            <div style="font-size:16px;font-weight:800;color:#1D2129">${s.name}</div>
            <div style="font-size:12px;color:#86909C">${s.enterpriseType} · ${s.creditCode}</div>
          </div>
        </div>
        <div style="text-align:right">
          <span class="badge ${s.status==='正常'?'badge-success':'badge-warning'} badge-dot" style="font-size:13px;padding:4px 12px">${s.status}</span>
          <div style="font-size:11px;color:#86909C;margin-top:4px">更新于 ${s.updateTime}</div>
        </div>
      </div>

      <!-- Tab 切换 -->
      <div style="display:flex;gap:0;border-bottom:2px solid #E5E6EB;margin-bottom:16px">
        ${[
          ['tab_basic','基本信息','📋'],
          ['tab_cert','资质证书','📜'],
          ['tab_contract','合同信息','📄'],
          ['tab_bank','账户信息','🏦'],
          ['tab_supply','供应能力','🚛'],
          ['tab_schools','服务学校','🏫']
        ].map(([id,label,icon],i)=>`
          <div id="${id}" onclick="switchProfileTab('${id}',this)"
            style="padding:8px 16px;font-size:13px;font-weight:600;cursor:pointer;border-bottom:2px solid transparent;margin-bottom:-2px;color:${i===0?'#165DFF':'#86909C'};transition:all 0.2s"
          >${icon} ${label}</div>
        `).join('')}
      </div>

      <!-- Tab 内容 -->
      <div id="profileTabContent">
        <!-- 基本信息 -->
        <div id="content_tab_basic" class="profile-tab-content">
          ${renderBasicInfoSection(s)}
        </div>
        <div id="content_tab_cert" class="profile-tab-content" style="display:none">
          ${renderCertificatesSection(s)}
        </div>
        <div id="content_tab_contract" class="profile-tab-content" style="display:none">
          ${renderContractInfoSection(s)}
        </div>
        <div id="content_tab_bank" class="profile-tab-content" style="display:none">
          ${renderBankInfoSection(s)}
        </div>
        <div id="content_tab_supply" class="profile-tab-content" style="display:none">
          ${renderSupplyInfoSection(s)}
        </div>
        <div id="content_tab_schools" class="profile-tab-content" style="display:none">
          ${renderSupplierSchoolsSection(s)}
        </div>
      </div>
    </div>
    `,
    '关闭', null
  );
  document.getElementById('modalConfirmBtn').style.display = 'none';
}

function switchProfileTab(tabId, el) {
  document.querySelectorAll('[id^="tab_"]').forEach(t => {
    t.style.color = t.id === tabId ? '#165DFF' : '#86909C';
    t.style.borderBottomColor = t.id === tabId ? '#165DFF' : 'transparent';
  });
  document.querySelectorAll('.profile-tab-content').forEach(c => c.style.display = 'none');
  const content = document.getElementById('content_' + tabId);
  if (content) content.style.display = 'block';
}

function renderBasicInfoSection(s) {
  return `
    <div style="font-size:14px;font-weight:700;color:#1D2129;margin-bottom:12px">📋 企业基本信息</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:20px">
      ${renderInfoField('统一社会信用代码', s.creditCode)}
      ${renderInfoField('企业类型', s.enterpriseType)}
      ${renderInfoField('成立日期', s.establishDate)}
      ${renderInfoField('注册资金', s.registeredCapital)}
      ${renderInfoField('经营状态', `<span class="badge ${s.businessStatus==='在业'?'badge-success':'badge-gray'}">${s.businessStatus}</span>`)}
      ${renderInfoField('从业人数', s.employeeCount + ' 人')}
    </div>
    <div style="margin-bottom:20px">
      <div style="font-size:12px;color:#86909C;margin-bottom:4px">经营范围</div>
      <div style="background:#F7F8FA;padding:10px;border-radius:8px;font-size:13px;line-height:1.6">${s.businessScope||'—'}</div>
    </div>

    <div style="font-size:14px;font-weight:700;color:#1D2129;margin-bottom:12px">👤 法定代表人</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:20px">
      ${renderInfoField('法人姓名', s.legalPerson)}
      ${renderInfoField('法人身份证号', maskIdCard(s.legalIdCard))}
      ${renderInfoField('法人电话', s.legalPhone)}
      ${renderInfoField('法人职务', s.legalPosition)}
    </div>

    <div style="font-size:14px;font-weight:700;color:#1D2129;margin-bottom:12px">📞 联系方式</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:20px">
      ${renderInfoField('业务联系人', s.contactName)}
      ${renderInfoField('联系电话', s.contactPhone)}
      ${renderInfoField('电子邮箱', s.email||'—')}
      ${renderInfoField('公司座机', s.companyPhone||'—')}
    </div>
    ${renderInfoField('公司地址', s.address, true)}

    ${s.description?`
    <div style="margin-top:16px">
      <div style="font-size:12px;color:#86909C;margin-bottom:4px">企业简介</div>
      <div style="background:#F0FFF4;padding:10px;border-radius:8px;font-size:13px;line-height:1.6;color:#4E5969">${s.description}</div>
    </div>`:''}
  `;
}

function renderCertificatesSection(s) {
  if (!s.certificates || s.certificates.length === 0) {
    return '<div style="text-align:center;padding:40px;color:#86909C">暂无资质证书记录</div>';
  }
  const statusBadge = {
    'valid': '<span class="badge badge-success" style="font-size:11px">✅ 有效</span>',
    'expiring_soon': '<span class="badge badge-warning" style="font-size:11px">⚠️ 即将到期</span>',
    'expired': '<span class="badge badge-danger" style="font-size:11px">❌ 已过期</span>'
  };
  return s.certificates.map(c => {
    const daysLeft = c.expireDate === '长期' ? 999 : Math.ceil((new Date(c.expireDate) - new Date()) / 86400000);
    return `
      <div style="border:1px solid ${c.status==='expired'?'#FFCCCC':c.status==='expiring_soon'?'#FFE4BA':'#E8F8ED'};border-radius:10px;padding:14px;margin-bottom:12px;background:${c.status==='expired'?'#FFF5F5':c.status==='expiring_soon'?'#FFFBF0':'#FFFFFF'}">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
          <div style="display:flex;align-items:center;gap:8px">
            <span style="font-size:20px">📄</span>
            <span style="font-size:15px;font-weight:700;color:#1D2129">${c.name}</span>
          </div>
          ${statusBadge[c.status]||statusBadge.valid}
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:13px">
          ${renderInfoField('证件编号', c.number||'—')}
          ${renderInfoField('有效期至', c.expireDate+(c.expireDate!=='长期'&&daysLeft<999&&daysLeft>0 ? `（剩余${daysLeft}天）`:c.expireDate==='长期'?'（永久有效）':''))}
          ${renderInfoField('发证机关', c.issuer||'—')}
          ${renderInfoField('发证日期', c.issueDate||'—')}
        </div>
        ${c.scope?`${renderInfoField('经营项目', c.scope, true)}`:''}
        ${c.fileUrl?`<div style="margin-top:8px"><a href="#" style="color:#165DFF;font-size:12px">📎 查看原件扫描件 →</a></div>`:''}
      </div>
    `;
  }).join('');
}

function renderContractInfoSection(s) {
  const ct = s.contract;
  if (!ct) return '<div style="text-align:center;padding:40px;color:#86909C">暂无合同信息</div>';
  const daysRemain = Math.ceil((new Date(ct.endDate) - new Date()) / 86400000);
  return `
    <div style="background:linear-gradient(135deg,#F0F5FF,#E8EEFF);border-radius:10px;padding:14px;margin-bottom:16px">
      <div style="display:flex;align-items:center;justify-content:space-between">
        <div>
          <div style="font-size:11px;color:#86909C">合同编号</div>
          <div style="font-family:monospace;font-size:15px;font-weight:700;color:#165DFF">${ct.contractNo}</div>
        </div>
        <span class="badge ${daysRemain<=90?'badge-warning':'badge-success'} badge-dot">${ct.status}</span>
      </div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px">
      ${renderInfoField('合同类型', ct.contractType)}
      ${renderInfoField('合同期间', ct.startDate + ' 至 ' + ct.endDate)}
      ${renderInfoField('剩余天数', (daysRemain>0?daysRemain+'天':'已过期'), daysRemain<=90)}
      ${renderInfoField('金额上限', ct.maxAmount?ct.maxAmount+'万元':'未设限制')}
      ${renderInfoField('限价折扣', `×${ct.discountRate.toFixed(2)}`, ct.discountRate<1)}
      ${renderInfoField('结算方式', ct.settlementMethod)}
      ${renderInfoField('付款账期', ct.paymentTerm + '天')}
      ${renderInfoField('供货品类', s.supplyCategories.map(c=>`<span class="badge badge-primary" style="font-size:11px;margin-right:4px">${c}</span>`).join(''), false)}
    </div>
    <div style="padding:12px;background:#FFF7E8;border-radius:8px;font-size:12px;color:#FF7D00">
      📌 报价限价规则：供应商报价 ≤ 合同基准价 × ${ct.discountRate.toFixed(2)}，超出部分系统自动标记为"限价预警"
    </div>
  `;
}

function renderBankInfoSection(s) {
  const b = s.bankInfo;
  return !b ? '<div style="text-align:center;padding:40px;color:#86909C">暂无银行账户信息</div>' : `
    <div style="background:#F0F5FF;border-radius:10px;padding:14px;margin-bottom:16px">
      <div style="font-size:14px;font-weight:700;color:#165DFF;margin-bottom:10px">💰 对公账户</div>
      <div style="display:grid;grid-template-columns:1fr;gap:10px">
        ${renderInfoField('开户银行', b.bankName)}
        ${renderInfoField('开户名称', b.accountName)}
        ${renderInfoField('银行账号', `<span style="font-family:monospace;font-size:14px;letter-spacing:1px">${b.accountNumber}</span>`)}
      </div>
    </div>
    <div style="padding:10px 14px;background:#FFF7E8;border-radius:8px;font-size:12px;color:#FF7D00">
      ⚠️ 请核对银行账户信息是否正确，错误信息可能导致转账失败。修改账户信息需要提供变更申请。
    </div>
  `;
}

function renderSupplyInfoSection(s) {
  return `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px">
      ${renderInfoField('配送范围', s.deliveryRange||'—')}
      ${renderInfoField('响应时间', s.responseTime||'—')}
      ${renderInfoField('配送方式', (s.deliveryMode||[]).map(m=>`<span class="badge" style="font-size:11px;margin-right:4px;background:#F7F8FA">${m}</span>`).join(''), false)}
      ${renderInfoField('起订金额', s.minOrderAmount?s.minOrderAmount+'元':'未设置')}
      ${renderInfoField('厂房面积', s.factoryArea||'—')}
      ${renderInfoField('冷库容量', s.coldStorageCapacity||'—')}
      ${renderInfoField('配送车辆', s.vehicleCount?s.vehicleCount+'辆':'—')}
      ${renderInfoField('从业人数', s.employeeCount?s.employeeCount+'人':'—')}
    </div>
  `;
}

function renderSupplierSchoolsSection(s) {
  // 查找该供应商服务的所有学校
  const servedSchools = [];
  if (typeof schoolsData !== 'undefined') {
    schoolsData.forEach(school => {
      if (school.supplierMap) {
        Object.entries(school.supplierMap).forEach(([cat, supplierName]) => {
          if (supplierName === s.name) {
            servedSchools.push({
              school: school,
              category: cat
            });
          }
        });
      }
    });
  }
  
  // 按学校分组
  const schoolMap = {};
  servedSchools.forEach(item => {
    if (!schoolMap[item.school.id]) {
      schoolMap[item.school.id] = {
        school: item.school,
        categories: []
      };
    }
    schoolMap[item.school.id].categories.push(item.category);
  });
  
  const uniqueSchools = Object.values(schoolMap);
  const schoolCount = uniqueSchools.length;
  
  if (schoolCount === 0) {
    return `
      <div style="text-align:center;padding:40px">
        <div style="font-size:48px;margin-bottom:12px">🏫</div>
        <div style="font-size:15px;font-weight:600;color:#1D2129;margin-bottom:8px">暂无服务学校</div>
        <div style="font-size:13px;color:#86909C">该供应商尚未与任何学校建立关联</div>
        <div style="margin-top:16px;padding:12px 16px;background:#F7F8FA;border-radius:8px;text-align:left;font-size:12px;color:#4E5969">
          💡 提示：请前往「学校管理」页面，在学校的「供应商关联」标签页中为该校配置此供应商
        </div>
      </div>
    `;
  }
  
  const catIcons = { '米面油':'🌾', '蔬菜':'🥬', '肉类':'🥩', '蛋类':'🥚', '奶类':'🥛' };
  const catColors = { '米面油':'#F77234', '蔬菜':'#00B42A', '肉类':'#F53F3F', '蛋类':'#FACC15', '奶类':'#3491FA' };
  
  return `
    <div style="margin-bottom:16px">
      <div style="background:linear-gradient(135deg,#F0F5FF,#E8EDFF);border:1px solid #C9D4FF;border-radius:10px;padding:12px 14px;margin-bottom:16px;display:flex;align-items:center;gap:12px">
        <div style="width:44px;height:44px;border-radius:10px;background:#165DFF;display:flex;align-items:center;justify-content:center;flex-shrink:0">
          <span style="font-size:22px">🏫</span>
        </div>
        <div style="flex:1">
          <div style="font-size:14px;font-weight:700;color:#165DFF">服务学校统计</div>
          <div style="font-size:13px;color:#4E5969">当前共服务 <b style="color:#165DFF;font-size:16px">${schoolCount}</b> 所学校</div>
        </div>
      </div>
      
      <div style="font-size:13px;font-weight:600;color:#1D2129;margin-bottom:12px">📋 服务学校列表</div>
      
      <div style="display:flex;flex-direction:column;gap:10px">
        ${uniqueSchools.map(item => `
          <div style="background:#FAFBFC;border:1px solid #E5E6EB;border-radius:10px;padding:14px">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
              <div style="display:flex;align-items:center;gap:10px">
                <div style="width:36px;height:36px;border-radius:8px;background:#EBF0FF;display:flex;align-items:center;justify-content:center;font-size:16px">🏫</div>
                <div>
                  <div style="font-size:14px;font-weight:700;color:#1D2129">${item.school.name}</div>
                  <div style="font-size:12px;color:#86909C">${item.school.type} · ${item.school.canteen} · ${item.school.students}人在校</div>
                </div>
              </div>
              <span class="badge ${item.school.status==='正常'?'badge-success':'badge-warning'} badge-dot" style="font-size:11px">${item.school.status}</span>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">
              ${item.categories.map(cat => `
                <span style="display:inline-flex;align-items:center;gap:4px;font-size:12px;color:#1D2129;background:#F0F5FF;padding:4px 10px;border-radius:4px;border:1px solid ${catColors[cat]||'#E5E6EB'}">
                  <span>${catIcons[cat]||'📦'}</span>
                  <span>${cat}</span>
                </span>
              `).join('')}
            </div>
            <div style="margin-top:10px;padding:8px 10px;background:#F7F8FA;border-radius:6px;font-size:12px;color:#4E5969">
              <span style="color:#86909C">地址：</span>${item.school.address}
            </div>
          </div>
        `).join('')}
      </div>
      
      <div style="margin-top:16px;padding:12px 14px;background:#FFF7E8;border:1px solid #FFE4BA;border-radius:8px">
        <div style="font-size:12px;font-weight:600;color:#FF7D00;margin-bottom:6px">💡 管理说明</div>
        <div style="font-size:12px;color:#4E5969;line-height:1.6">
          • 学校与供应商的关联关系在「学校管理」页面配置<br>
          • 每个学校可以按食材品类指定不同供应商<br>
          • 配置后，学校采购对应品类时将自动匹配此供应商
        </div>
      </div>
    </div>
  `;
}

function renderInfoField(label, value, fullWidth) {
  return `
    <div style="${fullWidth?'grid-column:1/-1':''};padding:8px 10px;background:#FAFBFC;border-radius:6px">
      <div style="font-size:11px;color:#86909C;margin-bottom:3px">${label}</div>
      <div style="font-size:14px;font-weight:600;color:#1D2129;word-break:break-all">${value||'—'}</div>
    </div>
  `;
}
function maskIdCard(id) {
  if (!id || id.length < 10) return id||'—';
  return id.substring(0,6)+'****'+id.substring(id.length-4);
}


// ============================================================
// 九、编辑供应商
// ============================================================
function editSupplier(id) {
  const s = suppliersData.find(x => x.id === id);
  if (!s) return;
  showAddSupplierFull(); // 先打开表单
  // TODO: 回填编辑数据（简化版直接使用新增表单，后续可优化为回填模式）
  showToast('请在弹出的表单中更新信息后提交（当前为新建模式，后续迭代支持编辑回填）', 'info');
}


// ============================================================
// 十、专项功能：证照到期监控
// ============================================================
function showCertificateExpiryMonitor() {
  let allCerts = [];
  suppliersData.forEach(s => {
    if (s.certificates) {
      s.certificates.forEach(c => {
        allCerts.push({ ...c, supplierName: s.name, supplierId: s.id });
      });
    }
  });
  allCerts.sort((a,b) => {
    const da = a.expireDate === 'long' || a.expireDate === '长期' ? new Date('2099-12-31') : new Date(a.expireDate);
    const db = b.expireDate === 'long' || b.expireDate === '长期' ? new Date('2099-12-31') : new Date(b.expireDate);
    return da - db;
  });

  const rows = allCerts.map(c => {
    const daysLeft = c.expireDate === 'long' || c.expireDate === '长期' ? 999 : Math.ceil((new Date(c.expireDate) - new Date()) / 86400000);
    let statusHtml = '';
    if (c.status === 'expired' || daysLeft < 0)
      statusHtml = '<span class="badge badge-danger">已过期</span>';
    else if (daysLeft <= 30)
      statusHtml = `<span class="badge badge-danger">⚠️ ${daysLeft}天内到期</span>`;
    else if (daysLeft <= 90)
      statusHtml = `<span class="badge badge-warning">${daysLeft}天</span>`;
    else if (c.expireDate === 'long' || c.expireDate === '长期')
      statusHtml = '<span class="badge badge-success">长期有效</span>';
    else
      statusHtml = `<span class="badge badge-success">${daysLeft}天</span>`;
    
    return `
      <tr style="${(c.status==='expired'||daysLeft<0)||(daysLeft<=30)?'background:#FFF5F5':''}">
        <td style="font-weight:600">${c.supplierName}</td>
        <td>${c.name}</td>
        <td style="font-family:monospace;font-size:12px">${c.number||'—'}</td>
        <td>${c.expireDate||'—'}</td>
        <td>${statusHtml}</td>
        <td><button class="btn btn-sm btn-ghost" onclick="closeModal();showSupplierCertificates('${c.supplierId}')">查看</button></td>
      </tr>
    `;
  }).join('');

  showModal(`📋 证照到期监控`, `
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:16px">
      <div style="background:#F7F8FA;border-radius:8px;padding:12px;text-align:center">
        <div style="font-size:20px;font-weight:800;color:#00B42A">${allCerts.length}</div>
        <div style="font-size:11px;color:#86909C">证书总数</div>
      </div>
      <div style="background:#F7F8FA;border-radius:8px;padding:12px;text-align:center">
        <div style="font-size:20px;font-weight:800;color:#F53F3F">${allCerts.filter(c=>c.status==='expired'||(c.expureDate!=='长期'&&c.expireDate!==''&&new Date(c.expireDate)<new Date())).length}</div>
        <div style="font-size:11px;color:#86909C">已过期</div>
      </div>
      <div style="background:#FFF7E8;border-radius:8px;padding:12px;text-align:center">
        <div style="font-size:20px;font-weight:800;color:#FF7D00">${allCerts.filter(c=>{if(c.expireDate==='long'||c.expireDate==='长期'||c.expireDate==='')return false;const d=Math.ceil((new Date(c.expireDate)-new Date())/86400000);return d>0&&d<=30}).length}</div>
        <div style="font-size:11px;color:#86909C">30天内到期</div>
      </div>
      <div style="background:#F7F8FA;border-radius:8px;padding:12px;text-align:center">
        <div style="font-size:20px;font-weight:800;color:#165DFF">${allCerts.filter(c=>c.expireDate==='long'||c.expireDate==='长期').length}</div>
        <div style="font-size:11px;color:#86909C">长期有效</div>
      </div>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>供应商</th><th>证书类型</th><th>证件编号</th><th>有效期至</th><th>状态</th><th>操作</th></tr></thead>
        <tbody>${rows||'<tr><td colspan="6" style="text-align:center;color:#86909C;padding:30px">暂无数据</td></tr>'}</tbody>
      </table>
    </div>
  `, '关闭', null);
  document.getElementById('modalConfirmBtn').style.display = 'none';
}

function showSupplierCertificates(id) { showSupplierProfile(id); setTimeout(() => switchProfileTab('tab_cert', document.getElementById('tab_cert')), 100); }


// ============================================================
// 十一、专项功能：合同管理中心
// ============================================================
function showContractManagement() {
  const sorted = [...suppliersData].sort((a,b) => 
    new Date(a.contract?a.contract.endDate:a.expire) - new Date(b.contract?b.contract.endDate:b.expire)
  );

  const rows = sorted.map(s => {
    const ct = s.contract;
    const end = ct ? ct.endDate : s.expire;
    const remain = Math.ceil((new Date(end) - new Date()) / 86400000);
    const urgent = remain <= 180 && remain >= 0;

    return `
      <tr style="${urgent?'background:#FFFBF0':''}">
        <td><span style="font-weight:600">${s.name}</span></td>
        <td style="font-family:monospace;font-size:12px">${ct?ct.contractNo:'—'}</td>
        <td><span class="badge badge-primary" style="font-size:11px">${ct?ct.contractType:'—'}</span></td>
        <td>${ct?ct.startDate:'—'}</td>
        <td style="font-weight:600;color:${urgent?'#FF7D00':remain<0?'#F53F3F':'#1D2129'}">${end}</td>
        <td><span class="badge ${urgent?'badge-warning':remain<0?'badge-danger':'badge-success'}" style="font-size:11px">${remain<0?'已过期':remain+'天'}</span></td>
        <td>
          <span style="color:#165DFF;font-weight:600">¥${ct?ct.discountRate.toFixed(2):'—'}</span>
        </td>
        <td><button class="btn btn-sm btn-ghost" onclick="closeModal();showSupplierContractDetail('${s.id}')">详情</button></td>
      </tr>
    `;
  }).join('');

  showModal('📄 合同管理中心', `
    <div class="table-wrap">
      <table>
        <thead><tr><th>供应商</th><th>合同编号</th><th>合同类型</th><th>起始日期</th><th>截止日期</th><th>剩余</th><th>折扣率</th><th>操作</th></tr></thead>
        <tbody>${rows||'<tr><td colspan="8" style="text-align:center;color:#86909C;padding:30px">暂无合同数据</td></tr>'}</tbody>
      </table>
    </div>
    <div style="margin-top:12px;padding:10px 14px;background:#F0F5FF;border-radius:8px;font-size:12px;color:#165DFF">
      💡 橙色标注表示合同将在半年内到期，建议提前启动续签流程。
    </div>
  `, '关闭', null);
  document.getElementById('modalConfirmBtn').style.display = 'none';
}

function showSupplierContractDetail(id) { showSupplierProfile(id); setTimeout(() => switchProfileTab('tab_contract', document.getElementById('tab_contract')), 100); }


// ============================================================
// 十二、专项功能：资质审核 & 风险评估
// ============================================================
function showSupplierQualificationReview() {
  const rows = suppliersData.map(s => {
    let certScore = 0, certMax = 0;
    if (s.certificates) {
      s.certificates.forEach(c => {
        certMax++;
        if (c.status === 'valid') certScore += 2;
        else if (c.status === 'expiring_soon') certScore++;
      });
    }
    const hasBasic = s.certificates && s.certificates.some(c => c.type === 'businessLicense') && s.certificates.some(c => c.type === 'foodBusinessLicense');
    const score = hasBasic ? Math.min(100, Math.round(certScore / (certMax||1) * 50) + 30 + (s.bankInfo&&s.bankInfo.accountNumber?20:0)) : 0;
    return `
      <tr>
        <td><span style="font-weight:600">${s.name}</span></td>
        <td>${s.creditCode||'—'}</td>
        <td style="text-align:center">
          <div style="width:60px;height:8px;background:#F2F3F5;border-radius:4px;overflow:hidden">
            <div style="height:100%;background:${score>=80?'#00B42A':score>=60?'#FF7D00':'#F53F3F'};width:${score}%"></div>
          </div>
          <span style="font-size:12px;font-weight:700;color:${score>=80?'#00B42A':score>=60?'#FF7D00':'#F53F3F'}">${score}分</span>
        </td>
        <td>${hasBasic?'<span class="badge badge-success" style="font-size:11px">✅ 齐全</span>':'<span class="badge badge-danger" style="font-size:11px">❌ 缺失</span>'}</td>
        <td>${s.certificates?s.certificates.length+'项':'0'}</td>
        <td><button class="btn btn-sm btn-ghost" onclick="closeModal();showSupplierProfile('${s.id}')">审核</button></td>
      </tr>`;
  }).join('');

  showModal('✅ 供应商资质审核', `
    <div style="padding:10px 14px;margin-bottom:14px;background:#E8F5E9;border-radius:8px;font-size:13px;color:#00B42A">
      审核标准：营业执照(必填)+食品经营许可证(必填)+其他资质证书+银行账户信息
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>供应商名称</th><th>信用代码</th><th>合规评分</th><th>基础证照</th><th>证书数</th><th>操作</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `, '关闭', null);
  document.getElementById('modalConfirmBtn').style.display = 'none';
}

function showSupplierRiskAssessment() {
  const warnedSuppliers = suppliersData.filter(s => s.status === '预警');
  if (warnedSuppliers.length === 0) {
    showModal('⚠️ 风险评估报告', '<div style="text-align:center;padding:40px"><span style="font-size:48px">✅</span><div style="margin-top:12px;font-size:16px;font-weight:700;color:#00B42A">当前无风险供应商</div><div style="color:#86909C;margin-top:8px">所有供应商状态正常</div></div>', '关闭', null);
    document.getElementById('modalConfirmBtn').style.display='none';
    return;
  }

  const rows = warnedSuppliers.map(s => {
    let reasons = [];
    if (s.certificates) {
      s.certificates.forEach(c => {
        if (c.status === 'expiring_soon') reasons.push(`${c.name} 即将到期`);
        else if (c.status === 'expired') reasons.push(`${c.name} 已过期`);
      });
    }
    return `
      <div style="border:1px solid #FFE4BA;border-radius:10px;padding:14px;margin-bottom:10px;background:#FFF9F0">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">
          <span style="font-size:18px">⚠️</span>
          <span style="font-weight:700;font-size:14px">${s.name}</span>
          <span class="badge badge-warning badge-dot" style="margin-left:auto">风险</span>
        </div>
        ${reasons.map(r => `<div style="display:flex;align-items:flex-start;gap:6px;padding:6px 8px;background:#FFF7E8;border-radius:4px;margin-bottom:4px;font-size:12px"><span style="color:#FF7D00">●</span>${r}</div>`).join('')}
        <div style="display:flex;gap:8px;margin-top:10px">
          <button class="btn btn-sm btn-primary" onclick="closeModal();sendWarnNotice('${s.id}')">发送催办通知</button>
          <button class="btn btn-sm btn-ghost" onclick="closeModal();showSupplierProfile('${s.id}')">查看详情</button>
        </div>
      </div>`;
  }).join('');

  showModal(`⚠️ 风险评估 · ${warnedSuppliers.length} 家需关注`, rows, '关闭', null);
  document.getElementById('modalConfirmBtn').style.display = 'none';
}

function sendWarnNotice(id) {
  const s = suppliersData.find(x=>x.id===id);
  showToast(`已向「${s.name}」发送资质更新催办通知`, 'success');
}


// ============================================================
// 十三、月度结算对账功能（财务统一核算场景）
// ============================================================

// 结算状态存储（模拟数据库）
let settlementStatusData = JSON.parse(localStorage.getItem('settlementStatus') || '{}');

function saveSettlementStatus() {
  localStorage.setItem('settlementStatus', JSON.stringify(settlementStatusData));
}

function getSettlementKey(yearMonth, supplierId) {
  return `${yearMonth}_${supplierId}`;
}

function getSettlementStatus(yearMonth, supplierId) {
  const key = getSettlementKey(yearMonth, supplierId);
  return settlementStatusData[key] || { status: 'pending', confirmedAt: null, confirmedBy: null, remark: '' };
}

function setSettlementStatus(yearMonth, supplierId, status, remark) {
  const key = getSettlementKey(yearMonth, supplierId);
  settlementStatusData[key] = {
    status: status,
    confirmedAt: new Date().toISOString(),
    confirmedBy: '财务管理员',
    remark: remark || ''
  };
  saveSettlementStatus();
}

// 获取指定月份的采购数据（从invData中筛选）
function getMonthlyPurchaseData(yearMonth) {
  if (typeof invData === 'undefined') return [];
  
  const [year, month] = yearMonth.split('-');
  const monthPrefix = `${year}-${month}`;
  
  return invData.filter(record => {
    // 只筛选入库记录且有供应商信息的
    if (record.type !== '入库' || !record.supplier) return false;
    // 匹配月份
    return record.date && record.date.startsWith(monthPrefix);
  });
}

// 按供应商汇总月度采购数据
function getMonthlySummaryBySupplier(yearMonth) {
  const purchaseData = getMonthlyPurchaseData(yearMonth);
  const summary = {};
  
  purchaseData.forEach(record => {
    const supplierName = record.supplier;
    const supplier = suppliersData.find(s => s.name === supplierName);
    const supplierId = supplier ? supplier.id : 'unknown';
    
    if (!summary[supplierId]) {
      summary[supplierId] = {
        supplierId: supplierId,
        supplierName: supplierName,
        supplier: supplier,
        records: [],
        totalAmount: 0,
        totalBatches: 0,
        settlementStatus: getSettlementStatus(yearMonth, supplierId)
      };
    }
    
    // 解析金额（从supplierQuote中提取，如"¥4.80/斤"）
    let amount = 0;
    if (record.supplierQuote) {
      const match = record.supplierQuote.match(/¥([\d.]+)/);
      if (match) {
        const unitPrice = parseFloat(match[1]);
        // 从qty中提取数量（如"+30斤"）
        const qtyMatch = record.qty.match(/([\d.]+)/);
        if (qtyMatch) {
          const qty = parseFloat(qtyMatch[1]);
          amount = unitPrice * qty;
        }
      }
    }
    
    summary[supplierId].records.push({
      ...record,
      calculatedAmount: amount
    });
    summary[supplierId].totalAmount += amount;
    summary[supplierId].totalBatches++;
  });
  
  return Object.values(summary).sort((a, b) => b.totalAmount - a.totalAmount);
}

// 显示月度结算对账主界面
function showMonthlySettlement() {
  // 默认显示当前月份
  const now = new Date();
  const defaultMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  
  showModal(
    `<div style="display:flex;align-items:center;gap:8px"><span style="font-size:20px">💰</span> 月度结算对账</div>`,
    getMonthlySettlementHTML(defaultMonth),
    '关闭', null
  );
  document.getElementById('modalConfirmBtn').style.display = 'none';
  
  // 初始化月份选择器
  setTimeout(() => {
    updateSettlementSummary(defaultMonth);
  }, 100);
}

function getMonthlySettlementHTML(yearMonth) {
  return `
    <div style="max-height:520px;overflow-y:auto;padding-right:8px">
      <!-- 月份选择器 -->
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;padding:12px;background:#F7F8FA;border-radius:10px">
        <label style="font-size:13px;font-weight:600;color:#1D2129">选择月份：</label>
        <input type="month" id="settlementMonthInput" class="form-control" value="${yearMonth}" 
          style="width:160px" onchange="updateSettlementSummary(this.value)">
        <div style="flex:1"></div>
        <button class="btn btn-secondary" onclick="exportSettlementReport()">
          <span style="margin-right:4px">📊</span>导出汇总表
        </button>
      </div>
      
      <!-- 统计概览 -->
      <div id="settlementSummaryArea" style="margin-bottom:16px">
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px">
          <div style="background:linear-gradient(135deg,#F0F5FF,#E8EDFF);border-radius:10px;padding:14px;text-align:center">
            <div style="font-size:11px;color:#86909C;margin-bottom:4px">供应商数量</div>
            <div style="font-size:24px;font-weight:800;color:#165DFF" id="statSupplierCount">-</div>
          </div>
          <div style="background:linear-gradient(135deg,#E8F5E9,#D4EDDA);border-radius:10px;padding:14px;text-align:center">
            <div style="font-size:11px;color:#86909C;margin-bottom:4px">入库批次</div>
            <div style="font-size:24px;font-weight:800;color:#00B42A" id="statBatchCount">-</div>
          </div>
          <div style="background:linear-gradient(135deg,#FFF7E8,#FFEDD5);border-radius:10px;padding:14px;text-align:center">
            <div style="font-size:11px;color:#86909C;margin-bottom:4px">采购总金额</div>
            <div style="font-size:24px;font-weight:800;color:#FF7D00" id="statTotalAmount">-</div>
          </div>
          <div style="background:linear-gradient(135deg,#FFECEC,#FFD4D4);border-radius:10px;padding:14px;text-align:center">
            <div style="font-size:11px;color:#86909C;margin-bottom:4px">待结算</div>
            <div style="font-size:24px;font-weight:800;color:#F53F3F" id="statPendingCount">-</div>
          </div>
        </div>
      </div>
      
      <!-- 供应商对账列表 -->
      <div id="settlementSupplierList">
        <div style="text-align:center;padding:40px;color:#86909C">
          <div style="font-size:32px;margin-bottom:12px">📅</div>
          <div>请选择月份查看对账数据</div>
        </div>
      </div>
    </div>
  `;
}

function updateSettlementSummary(yearMonth) {
  const summary = getMonthlySummaryBySupplier(yearMonth);
  
  // 更新统计数据
  const totalSuppliers = summary.length;
  const totalBatches = summary.reduce((sum, s) => sum + s.totalBatches, 0);
  const totalAmount = summary.reduce((sum, s) => sum + s.totalAmount, 0);
  const pendingCount = summary.filter(s => s.settlementStatus.status === 'pending').length;
  
  document.getElementById('statSupplierCount').textContent = totalSuppliers;
  document.getElementById('statBatchCount').textContent = totalBatches;
  document.getElementById('statTotalAmount').textContent = '¥' + totalAmount.toLocaleString('zh-CN', {minimumFractionDigits: 2, maximumFractionDigits: 2});
  document.getElementById('statPendingCount').textContent = pendingCount;
  
  // 渲染供应商列表
  const listHtml = summary.length === 0 
    ? `<div style="text-align:center;padding:40px;color:#86909C">
        <div style="font-size:32px;margin-bottom:12px">📦</div>
        <div>${yearMonth} 月暂无采购数据</div>
      </div>`
    : renderSettlementSupplierList(summary, yearMonth);
  
  document.getElementById('settlementSupplierList').innerHTML = listHtml;
}

function renderSettlementSupplierList(summary, yearMonth) {
  const statusConfig = {
    'pending': { label: '待核对', class: 'badge-warning', color: '#FF7D00' },
    'confirmed': { label: '已核对', class: 'badge-success', color: '#00B42A' },
    'paid': { label: '已结算', class: 'badge-primary', color: '#165DFF' }
  };
  
  return `
    <div style="font-size:13px;font-weight:600;color:#1D2129;margin-bottom:12px">📋 供应商对账列表</div>
    <div style="display:flex;flex-direction:column;gap:10px">
      ${summary.map(item => {
        const status = statusConfig[item.settlementStatus.status] || statusConfig['pending'];
        const supplier = item.supplier;
        return `
          <div style="background:#FAFBFC;border:1px solid #E5E6EB;border-radius:10px;padding:14px;transition:all 0.2s" 
               onmouseover="this.style.borderColor='#C9D4FF'" onmouseout="this.style.borderColor='#E5E6EB'">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
              <div style="display:flex;align-items:center;gap:10px">
                <div style="width:36px;height:36px;border-radius:8px;background:${supplier ? (supplier.cat==='米面油'?'#EBF0FF':supplier.cat==='蔬菜'?'#E8F8ED':supplier.cat==='肉类'?'#FFECEC':supplier.cat==='蛋类'?'#FFF3E8':'#F2E8FF') : '#F7F8FA'};display:flex;align-items:center;justify-content:center;font-size:16px">
                  ${supplier ? ({'米面油':'🌾','蔬菜':'🥦','肉类':'🥩','蛋类':'🥚','奶类':'🥛'}[supplier.cat]||'📦') : '📦'}
                </div>
                <div>
                  <div style="font-size:14px;font-weight:700;color:#1D2129">${item.supplierName}</div>
                  <div style="font-size:11px;color:#86909C">${item.totalBatches} 笔入库 · ${item.records.length} 种食材</div>
                </div>
              </div>
              <div style="text-align:right">
                <span class="badge ${status.class}" style="font-size:11px">${status.label}</span>
              </div>
            </div>
            
            <div style="display:flex;align-items:center;justify-content:space-between;padding:10px;background:#F7F8FA;border-radius:8px;margin-bottom:10px">
              <div>
                <div style="font-size:11px;color:#86909C">应付金额</div>
                <div style="font-size:18px;font-weight:800;color:#F53F3F">¥${item.totalAmount.toLocaleString('zh-CN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
              </div>
              <div style="text-align:right">
                <div style="font-size:11px;color:#86909C">结算方式</div>
                <div style="font-size:13px;font-weight:600;color:#1D2129">${supplier && supplier.contract ? supplier.contract.settlementMethod : '月结'}</div>
              </div>
            </div>
            
            <div style="display:flex;gap:8px">
              <button class="btn btn-sm btn-primary" onclick="showSettlementDetail('${yearMonth}', '${item.supplierId}')">
                查看明细
              </button>
              <button class="btn btn-sm btn-secondary" onclick="exportSupplierSettlement('${yearMonth}', '${item.supplierId}')">
                导出对账单
              </button>
              ${item.settlementStatus.status === 'pending' ? `
                <button class="btn btn-sm btn-success" onclick="confirmSettlement('${yearMonth}', '${item.supplierId}')">
                  标记已核对
                </button>
              ` : ''}
              ${item.settlementStatus.status === 'confirmed' ? `
                <button class="btn btn-sm btn-ghost" style="color:#165DFF" onclick="markAsPaid('${yearMonth}', '${item.supplierId}')">
                  标记已结算
                </button>
              ` : ''}
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

// 查看单个供应商对账明细
function showSettlementDetail(yearMonth, supplierId) {
  const summary = getMonthlySummaryBySupplier(yearMonth);
  const item = summary.find(s => s.supplierId === supplierId);
  if (!item) return;
  
  const supplier = item.supplier;
  const statusConfig = {
    'pending': { label: '待核对', class: 'badge-warning' },
    'confirmed': { label: '已核对', class: 'badge-success' },
    'paid': { label: '已结算', class: 'badge-primary' }
  };
  const status = statusConfig[item.settlementStatus.status] || statusConfig['pending'];
  
  const detailHtml = `
    <div style="max-height:480px;overflow-y:auto;padding-right:8px">
      <!-- 供应商信息 -->
      <div style="background:linear-gradient(135deg,#F0F5FF,#E8EDFF);border-radius:10px;padding:14px;margin-bottom:16px">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
          <div style="font-size:16px;font-weight:800;color:#1D2129">${item.supplierName}</div>
          <span class="badge ${status.class}" style="font-size:11px">${status.label}</span>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:12px">
          <div><span style="color:#86909C">统一社会信用代码：</span>${supplier ? supplier.creditCode : '-'}</div>
          <div><span style="color:#86909C">联系人：</span>${supplier ? supplier.contactName : '-'}</div>
          <div><span style="color:#86909C">联系电话：</span>${supplier ? supplier.contactPhone : '-'}</div>
          <div><span style="color:#86909C">结算方式：</span>${supplier && supplier.contract ? supplier.contract.settlementMethod : '月结'}</div>
        </div>
      </div>
      
      <!-- 银行账户信息 -->
      ${supplier && supplier.bankInfo ? `
        <div style="background:#FFF7E8;border:1px solid #FFE4BA;border-radius:10px;padding:12px;margin-bottom:16px">
          <div style="font-size:12px;font-weight:600;color:#FF7D00;margin-bottom:8px">🏦 付款账户信息</div>
          <div style="font-size:12px;line-height:1.8">
            <div><span style="color:#86909C">开户银行：</span>${supplier.bankInfo.bankName}</div>
            <div><span style="color:#86909C">开户名称：</span>${supplier.bankInfo.accountName}</div>
            <div><span style="color:#86909C">银行账号：</span><span style="font-family:monospace">${supplier.bankInfo.accountNumber}</span></div>
          </div>
        </div>
      ` : ''}
      
      <!-- 汇总信息 -->
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:16px">
        <div style="background:#F7F8FA;border-radius:8px;padding:12px;text-align:center">
          <div style="font-size:11px;color:#86909C">入库批次</div>
          <div style="font-size:20px;font-weight:800;color:#165DFF">${item.totalBatches}</div>
        </div>
        <div style="background:#F7F8FA;border-radius:8px;padding:12px;text-align:center">
          <div style="font-size:11px;color:#86909C">食材种类</div>
          <div style="font-size:20px;font-weight:800;color:#00B42A">${item.records.length}</div>
        </div>
        <div style="background:#F7F8FA;border-radius:8px;padding:12px;text-align:center">
          <div style="font-size:11px;color:#86909C">应付总额</div>
          <div style="font-size:20px;font-weight:800;color:#F53F3F">¥${item.totalAmount.toLocaleString('zh-CN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
        </div>
      </div>
      
      <!-- 明细表格 -->
      <div style="font-size:13px;font-weight:600;color:#1D2129;margin-bottom:10px">📋 采购明细</div>
      <div class="table-wrap" style="max-height:250px;overflow-y:auto">
        <table style="width:100%;font-size:12px">
          <thead>
            <tr style="background:#F7F8FA">
              <th style="padding:8px;text-align:left">日期</th>
              <th style="padding:8px;text-align:left">食材</th>
              <th style="padding:8px;text-align:right">数量</th>
              <th style="padding:8px;text-align:right">单价</th>
              <th style="padding:8px;text-align:right">金额</th>
            </tr>
          </thead>
          <tbody>
            ${item.records.map(r => `
              <tr style="border-bottom:1px solid #F2F3F5">
                <td style="padding:8px">${r.date}</td>
                <td style="padding:8px">${r.name}</td>
                <td style="padding:8px;text-align:right">${r.qty}</td>
                <td style="padding:8px;text-align:right">${r.supplierQuote || '-'}</td>
                <td style="padding:8px;text-align:right;font-weight:600;color:#F53F3F">¥${r.calculatedAmount.toFixed(2)}</td>
              </tr>
            `).join('')}
          </tbody>
          <tfoot>
            <tr style="background:#FFF7E8;font-weight:700">
              <td colspan="4" style="padding:10px;text-align:right">合计：</td>
              <td style="padding:10px;text-align:right;color:#F53F3F">¥${item.totalAmount.toLocaleString('zh-CN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
            </tr>
          </tfoot>
        </table>
      </div>
      
      <!-- 操作按钮 -->
      <div style="display:flex;gap:10px;margin-top:16px;padding-top:14px;border-top:1px solid #E5E6EB">
        <button class="btn btn-secondary" onclick="exportSupplierSettlement('${yearMonth}', '${supplierId}')">
          <span style="margin-right:4px">📥</span>导出对账单
        </button>
        ${item.settlementStatus.status === 'pending' ? `
          <button class="btn btn-success" onclick="closeModal();setTimeout(()=>confirmSettlement('${yearMonth}', '${supplierId}'),100)">
            ✓ 标记已核对
          </button>
        ` : ''}
        ${item.settlementStatus.status === 'confirmed' ? `
          <button class="btn btn-primary" onclick="closeModal();setTimeout(()=>markAsPaid('${yearMonth}', '${supplierId}'),100)">
            💰 标记已结算
          </button>
        ` : ''}
      </div>
    </div>
  `;
  
  showModal(
    `<div style="display:flex;align-items:center;gap:8px"><span style="font-size:18px">📄</span> ${yearMonth} 对账明细</div>`,
    detailHtml,
    '关闭', null
  );
  document.getElementById('modalConfirmBtn').style.display = 'none';
}

// 标记已核对
function confirmSettlement(yearMonth, supplierId) {
  const supplier = suppliersData.find(s => s.id === supplierId);
  const supplierName = supplier ? supplier.name : '供应商';
  
  showModal(
    '确认核对',
    `
      <div style="text-align:center;padding:20px">
        <div style="font-size:48px;margin-bottom:16px">✅</div>
        <div style="font-size:15px;font-weight:600;color:#1D2129;margin-bottom:8px">确认核对完成？</div>
        <div style="font-size:13px;color:#86909C">${yearMonth} · ${supplierName}</div>
        <div style="font-size:12px;color:#86909C;margin-top:8px">核对后数据将提交财务进行付款</div>
      </div>
    `,
    '确认核对',
    () => {
      setSettlementStatus(yearMonth, supplierId, 'confirmed', '');
      showToast(`${supplierName} ${yearMonth} 对账已确认`, 'success');
      closeModal();
      // 刷新结算列表
      setTimeout(() => {
        updateSettlementSummary(yearMonth);
      }, 200);
    }
  );
}

// 标记已结算
function markAsPaid(yearMonth, supplierId) {
  const supplier = suppliersData.find(s => s.id === supplierId);
  const supplierName = supplier ? supplier.name : '供应商';
  
  showModal(
    '确认已结算',
    `
      <div style="text-align:center;padding:20px">
        <div style="font-size:48px;margin-bottom:16px">💰</div>
        <div style="font-size:15px;font-weight:600;color:#1D2129;margin-bottom:8px">确认已完成付款？</div>
        <div style="font-size:13px;color:#86909C">${yearMonth} · ${supplierName}</div>
        <div class="form-group" style="margin-top:16px;text-align:left">
          <label class="form-label">付款备注（选填）</label>
          <input class="form-control" id="paymentRemark" placeholder="如：转账单号、付款日期等">
        </div>
      </div>
    `,
    '确认已结算',
    () => {
      const remark = document.getElementById('paymentRemark')?.value || '';
      setSettlementStatus(yearMonth, supplierId, 'paid', remark);
      showToast(`${supplierName} ${yearMonth} 已标记为已结算`, 'success');
      closeModal();
      // 刷新结算列表
      setTimeout(() => {
        updateSettlementSummary(yearMonth);
      }, 200);
    }
  );
}

// 导出单个供应商对账单（CSV格式）
function exportSupplierSettlement(yearMonth, supplierId) {
  const summary = getMonthlySummaryBySupplier(yearMonth);
  const item = summary.find(s => s.supplierId === supplierId);
  if (!item) return;
  
  const supplier = item.supplier;
  
  // CSV 头部
  let csvContent = '\uFEFF';
  
  // 对账单标题
  csvContent += `供应商对账单\n`;
  csvContent += `对账月份,${yearMonth}\n`;
  csvContent += `供应商名称,${item.supplierName}\n`;
  csvContent += `统一社会信用代码,${supplier ? supplier.creditCode : '-'}\n`;
  csvContent += `联系人,${supplier ? supplier.contactName : '-'}\n`;
  csvContent += `联系电话,${supplier ? supplier.contactPhone : '-'}\n`;
  csvContent += `\n`;
  
  // 银行账户信息
  if (supplier && supplier.bankInfo) {
    csvContent += `开户银行,${supplier.bankInfo.bankName}\n`;
    csvContent += `开户名称,${supplier.bankInfo.accountName}\n`;
    csvContent += `银行账号,${supplier.bankInfo.accountNumber}\n`;
    csvContent += `\n`;
  }
  
  // 明细表头
  csvContent += `日期,食材名称,品类,数量,单价,金额\n`;
  
  // 明细数据
  item.records.forEach(r => {
    const row = [
      r.date,
      r.name,
      r.cat,
      r.qty,
      r.supplierQuote || '-',
      '¥' + r.calculatedAmount.toFixed(2)
    ];
    csvContent += row.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',') + '\n';
  });
  
  // 合计
  csvContent += `\n合计,,,,,¥${item.totalAmount.toFixed(2)}\n`;
  
  // 下载文件
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `对账单_${yearMonth}_${item.supplierName}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
  
  showToast('对账单已导出', 'success');
}

// 导出月度汇总报表（所有供应商）
function exportSettlementReport() {
  const yearMonth = document.getElementById('settlementMonthInput')?.value;
  if (!yearMonth) {
    showToast('请先选择月份', 'warning');
    return;
  }
  
  const summary = getMonthlySummaryBySupplier(yearMonth);
  if (summary.length === 0) {
    showToast(`${yearMonth} 月暂无数据`, 'warning');
    return;
  }
  
  // CSV 头部
  let csvContent = '\uFEFF';
  csvContent += `月度结算汇总表\n`;
  csvContent += `报表月份,${yearMonth}\n`;
  csvContent += `生成时间,${new Date().toLocaleString('zh-CN')}\n`;
  csvContent += `\n`;
  
  // 汇总表头
  csvContent += `序号,供应商名称,统一社会信用代码,联系人,联系电话,入库批次,应付金额,结算方式,结算状态\n`;
  
  // 汇总数据
  let totalAmount = 0;
  summary.forEach((item, index) => {
    const supplier = item.supplier;
    const statusMap = { 'pending': '待核对', 'confirmed': '已核对', 'paid': '已结算' };
    totalAmount += item.totalAmount;
    
    const row = [
      index + 1,
      item.supplierName,
      supplier ? supplier.creditCode : '-',
      supplier ? supplier.contactName : '-',
      supplier ? supplier.contactPhone : '-',
      item.totalBatches,
      item.totalAmount.toFixed(2),
      supplier && supplier.contract ? supplier.contract.settlementMethod : '月结',
      statusMap[item.settlementStatus.status] || '待核对'
    ];
    csvContent += row.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',') + '\n';
  });
  
  // 总计
  csvContent += `\n合计,,,,,${summary.reduce((sum, s) => sum + s.totalBatches, 0)},${totalAmount.toFixed(2)},,\n`;
  
  // 下载文件
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `月度结算汇总_${yearMonth}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
  
  showToast('月度汇总表已导出', 'success');
}


// ============================================================
// 十二（补充）、学校-供应商关联矩阵
// ============================================================
function showSupplierSchoolMatrix() {
  const catIcons = { '米面油':'🌾', '蔬菜':'🥬', '肉类':'🥩', '蛋类':'🥚', '奶类':'🥛' };
  const catColors = { '米面油':'#F77234', '蔬菜':'#00B42A', '肉类':'#F53F3F', '蛋类':'#FACC15', '奶类':'#3491FA' };
  
  // 构建矩阵数据
  const matrix = [];
  const categories = ['米面油', '蔬菜', '肉类', '蛋类', '奶类'];
  
  if (typeof schoolsData !== 'undefined') {
    schoolsData.forEach(school => {
      const row = {
        school: school,
        suppliers: {}
      };
      categories.forEach(cat => {
        row.suppliers[cat] = school.supplierMap ? school.supplierMap[cat] : null;
      });
      matrix.push(row);
    });
  }
  
  // 统计
  const totalSchools = matrix.length;
  const configuredSchools = matrix.filter(row => Object.values(row.suppliers).some(s => s)).length;
  const fullConfigured = matrix.filter(row => Object.values(row.suppliers).every(s => s)).length;
  
  const html = `
    <div style="max-height:500px;overflow-y:auto">
      <!-- 统计卡片 -->
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:16px">
        <div style="background:linear-gradient(135deg,#F0F5FF,#E8EDFF);border-radius:10px;padding:14px;text-align:center">
          <div style="font-size:24px;font-weight:800;color:#165DFF">${totalSchools}</div>
          <div style="font-size:12px;color:#4E5969">学校总数</div>
        </div>
        <div style="background:linear-gradient(135deg,#E8F5E9,#D4EDDA);border-radius:10px;padding:14px;text-align:center">
          <div style="font-size:24px;font-weight:800;color:#00B42A">${configuredSchools}</div>
          <div style="font-size:12px;color:#4E5969">已配置学校</div>
        </div>
        <div style="background:linear-gradient(135deg,#FFF7E8,#FFEDD5);border-radius:10px;padding:14px;text-align:center">
          <div style="font-size:24px;font-weight:800;color:#FF7D00">${fullConfigured}</div>
          <div style="font-size:12px;color:#4E5969">全品类配置</div>
        </div>
      </div>
      
      <!-- 矩阵表格 -->
      <div style="background:#FAFBFC;border-radius:10px;padding:12px;margin-bottom:16px">
        <div style="font-size:13px;font-weight:600;color:#1D2129;margin-bottom:12px">📊 学校-供应商关联矩阵</div>
        <div style="overflow-x:auto">
          <table style="width:100%;border-collapse:collapse;font-size:12px">
            <thead>
              <tr style="background:#F7F8FA">
                <th style="padding:10px 8px;text-align:left;font-weight:600;color:#1D2129;border-bottom:2px solid #E5E6EB;min-width:140px">学校名称</th>
                ${categories.map(cat => `
                  <th style="padding:10px 8px;text-align:center;font-weight:600;color:#1D2129;border-bottom:2px solid #E5E6EB;min-width:100px">
                    <span style="font-size:16px">${catIcons[cat]}</span><br>
                    <span style="font-size:11px">${cat}</span>
                  </th>
                `).join('')}
                <th style="padding:10px 8px;text-align:center;font-weight:600;color:#1D2129;border-bottom:2px solid #E5E6EB;min-width:60px">配置率</th>
              </tr>
            </thead>
            <tbody>
              ${matrix.map(row => {
                const configuredCount = Object.values(row.suppliers).filter(s => s).length;
                const configRate = Math.round((configuredCount / categories.length) * 100);
                return `
                  <tr style="border-bottom:1px solid #F0F0F0">
                    <td style="padding:10px 8px">
                      <div style="font-weight:600;color:#1D2129">${row.school.name}</div>
                      <div style="font-size:11px;color:#86909C">${row.school.type} · ${row.school.students}人</div>
                    </td>
                    ${categories.map(cat => {
                      const supplier = row.suppliers[cat];
                      if (supplier) {
                        return `<td style="padding:8px;text-align:center">
                          <span style="display:inline-block;font-size:11px;color:#1D2129;background:#E8F5E9;padding:3px 8px;border-radius:4px;border:1px solid ${catColors[cat]};max-width:90px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${supplier}">${supplier}</span>
                        </td>`;
                      } else {
                        return `<td style="padding:8px;text-align:center">
                          <span style="display:inline-block;font-size:11px;color:#86909C;background:#F2F3F5;padding:3px 8px;border-radius:4px">—</span>
                        </td>`;
                      }
                    }).join('')}
                    <td style="padding:10px 8px;text-align:center">
                      <span style="font-size:13px;font-weight:700;color:${configRate>=80?'#00B42A':configRate>=50?'#FF7D00':'#F53F3F'}">${configRate}%</span>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
      
      <!-- 操作提示 -->
      <div style="background:#F0F5FF;border:1px solid #C9D4FF;border-radius:8px;padding:12px 14px">
        <div style="font-size:12px;font-weight:600;color:#165DFF;margin-bottom:6px">💡 如何配置关联关系</div>
        <div style="font-size:12px;color:#4E5969;line-height:1.6">
          1. 在「学校管理」页面点击学校名称 → 选择「供应商关联」标签页<br>
          2. 为每个食材品类选择对应的供应商<br>
          3. 或在「供应商管理」页面点击供应商「档案」→ 选择「服务学校」标签页查看关联情况
        </div>
      </div>
    </div>
  `;
  
  showModal('🏫 学校-供应商关联矩阵', html, '关闭', null);
  document.getElementById('modalConfirmBtn').style.display = 'none';
}


// ============================================================
// 十三、数据导出（CSV格式）
// ============================================================
function exportSupplierData() {
  var headers = ['供应商ID','企业名称','统一社会信用代码','企业类型','法人代表','联系人','联系电话','主营品类','合同有效期','状态'];
  var csvRows = suppliersData.map(s => [
    s.id, s.name, s.creditCode, s.enterpriseType, s.legalPerson, s.contactName, 
    s.contactPhone, s.supplyCategories.join('/'), s.contract?s.contract.endDate:s.expire, s.status
  ].map(function(v){return '"' + String(v).replace(/"/g,'""') + '"'}).join(','));
  
  var csvContent = '\uFEFF' + headers.join(',') + '\n' + csvRows.join('\n');
  var blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  var link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = '供应商档案导出_' + new Date().toISOString().slice(0,10) + '.csv';
  link.click();
  URL.revokeObjectURL(link.href);
  showToast('档案数据已导出', 'success');
}


// ============================================================
// 十四、保留旧功能兼容映射
// ============================================================
function renderCategoryCards() { /* 已升级为新版 */ }
function showSupplierContract(cat, supplierName) { /* 已升级为 showSupplierContractDetail */ }
function showAddContract(supplierName, cat) { /* 已整合到新增表单 Step4 */ }
function showSupplierDetail(name) { 
  var s = suppliersData.find(function(x){return x.name === name}); 
  if (s) showSupplierProfile(s.id); 
}
function showSupplierListDetail() { /* 已集成到主页面统计卡片 */ }
function showContractListDetail() { showContractManagement(); }
function showSupplyDetail() { /* 已集成到主页面 */ }
function showWarnDetail() { showSupplierRiskAssessment(); }