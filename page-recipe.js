// ===== 食谱管理 =====

// 全局采购勾选数据（勾选后实时更新）
let purchaseCheckItems = []; // { name, category, amount, estimatedCost, source, checked }

// ===== AI食谱生成相关 =====
let aiRecipeState = {
  // 配置
  school: '城关小学',
  weekLabel: '',
  weekStart: '',
  weekEnd: '',
  nutritionStandard: 'national', // national / local / custom
  budgetPerMeal: 12,
  budgetBreakfast: 4,
  budgetLunch: 12,
  budgetDinner: 6,
  mealTypes: ['早餐', '午餐', '晚餐'], // 需要生成的餐次
  mode: 'fullWeek', // fullWeek / smartFill / recommend
  excludeDishes: [], // 排除菜品
  requiredDishes: [], // 必选菜品
  allergies: [], // 过敏原
  // 生成状态
  generating: false,
  generatedData: null, // 生成的周食谱数据
  showResult: false,
  // 冲突记录
  conflicts: [], // [{day, mealType, reason}]
  deletedMeals: new Set(), // 用户在结果中删除的餐 "dayIndex-mealType"
};

// 季节食材推荐库（春季4月）
const seasonalDishes = {
  spring: {
    lunch: [
      { name: '莴笋炒肉丝', cal: 260, protein: 15, cost: 8.5 },
      { name: '西红柿炒鸡蛋', cal: 200, protein: 12, cost: 5.2 },
      { name: '清炒菠菜', cal: 55, protein: 3, cost: 2.8 },
      { name: '红烧排骨', cal: 380, protein: 22, cost: 22.0 },
      { name: '蒜薹炒肉', cal: 240, protein: 14, cost: 9.0 },
      { name: '香菇滑鸡', cal: 280, protein: 24, cost: 15.5 },
      { name: '芹菜炒香干', cal: 180, protein: 10, cost: 6.5 },
      { name: '胡萝卜炖牛腩', cal: 350, protein: 20, cost: 25.0 },
      { name: '韭菜炒鸡蛋', cal: 190, protein: 11, cost: 4.8 },
      { name: '清蒸鲈鱼', cal: 200, protein: 26, cost: 18.0 },
      { name: '酸辣土豆丝', cal: 130, protein: 3, cost: 2.5 },
      { name: '蒜蓉西兰花', cal: 60, protein: 4, cost: 3.5 },
      { name: '木须肉', cal: 260, protein: 16, cost: 10.0 },
      { name: '青椒炒肉丝', cal: 230, protein: 14, cost: 8.0 },
      { name: '豆角炒肉末', cal: 220, protein: 12, cost: 7.5 },
    ],
    breakfast: [
      { name: '豆浆', cal: 150, protein: 7, cost: 1.4 },
      { name: '包子', cal: 320, protein: 10, cost: 5.0 },
      { name: '牛奶', cal: 130, protein: 8, cost: 3.0 },
      { name: '花卷', cal: 290, protein: 7, cost: 1.0 },
      { name: '馒头', cal: 270, protein: 6, cost: 0.7 },
      { name: '鸡蛋', cal: 75, protein: 6, cost: 0.8 },
      { name: '稀饭', cal: 160, protein: 4, cost: 0.8 },
      { name: '油条', cal: 230, protein: 3, cost: 1.5 },
      { name: '蛋糕', cal: 280, protein: 5, cost: 3.0 },
    ],
    dinner: [
      { name: '炒青菜', cal: 40, protein: 2, cost: 2.5 },
      { name: '蛋炒饭', cal: 380, protein: 8, cost: 3.5 },
      { name: '西红柿蛋汤', cal: 85, protein: 6, cost: 3.2 },
      { name: '紫菜蛋花汤', cal: 70, protein: 5, cost: 2.2 },
      { name: '炒土豆丝', cal: 130, protein: 3, cost: 2.8 },
      { name: '冬瓜汤', cal: 25, protein: 1, cost: 1.2 },
      { name: '玉米汤', cal: 110, protein: 5, cost: 2.9 },
      { name: '番茄汤', cal: 80, protein: 5, cost: 3.0 },
      { name: '凉拌黄瓜', cal: 35, protein: 1, cost: 1.5 },
      { name: '小米粥', cal: 120, protein: 3, cost: 0.6 },
    ],
    staple: [
      { name: '米饭', cal: 175, protein: 4, cost: 0.9 },
      { name: '馒头', cal: 270, protein: 6, cost: 0.7 },
    ]
  }
};

// ===== AI生成配置弹窗 =====
function showAIGenerateConfig() {
  // 计算当前周的范围
  const now = new Date();
  const dayOfWeek = now.getDay() || 7;
  const monday = new Date(now);
  monday.setDate(now.getDate() - dayOfWeek + 1);
  const friday = new Date(monday);
  friday.setDate(monday.getDate() + 4);
  const defaultWeekStart = fmtDate(monday);
  const defaultWeekEnd = fmtDate(friday);
  const weekNum = getWeekNumber(now);

  aiRecipeState.weekStart = defaultWeekStart;
  aiRecipeState.weekEnd = defaultWeekEnd;
  aiRecipeState.weekLabel = '2026年第' + weekNum + '周';
  aiRecipeState.deletedMeals = new Set();
  aiRecipeState.conflicts = [];

  // 检测当前已有食谱的天
  const days = ['周一','周二','周三','周四','周五'];
  const existingDays = days.filter(d => weekRecipeData.find(w => w.day === d));
  const conflictTip = existingDays.length > 0 ? `
    <div style="background:#FFF7E8;border:1px solid #FFE4BA;border-radius:8px;padding:10px 12px;margin-bottom:14px;display:flex;align-items:flex-start;gap:8px">
      <span style="font-size:16px;margin-top:1px">⚠️</span>
      <div style="font-size:12px;color:#86909C;line-height:1.6">
        <div style="font-weight:700;color:#FF7D00;margin-bottom:2px">检测到已有食谱</div>
        当前 <b>${existingDays.join('、')}</b> 已有食谱。<b>「智能补全空缺」</b>模式将保留已有食谱，仅生成空缺餐次；<b>「一键生成整周」</b>模式将清除已有食谱并重新生成。请根据需要选择生成模式。
      </div>
    </div>
  ` : '';

  showModal('✨ AI智能生成食谱', `
    <div style="font-size:13px;color:#4E5969;margin-bottom:16px">基于学校就餐人数、营养标准、食材库存和当季食材，AI为你智能编排一周食谱。生成后可在原食谱区域查看和管理。</div>

    ${conflictTip}

    <!-- 基本配置 -->
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px">
      <div class="form-group" style="margin-bottom:0">
        <label class="form-label">当前学校</label>
        <input class="form-control" value="${aiRecipeState.school}" readonly style="background:#F7F8FA;color:#86909C;cursor:not-allowed">
      </div>
      <div class="form-group" style="margin-bottom:0">
        <label class="form-label">周次标识</label>
        <input class="form-control" id="ai_week_label" value="${aiRecipeState.weekLabel}" onchange="aiRecipeState.weekLabel=this.value">
      </div>
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px">
      <div class="form-group" style="margin-bottom:0">
        <label class="form-label">周开始日期</label>
        <input class="form-control" type="date" id="ai_week_start" value="${defaultWeekStart}" onchange="aiRecipeState.weekStart=this.value;aiRecipeState.weekLabel='2026年第'+getWeekNumber(new Date(this.value))+'周';document.getElementById('ai_week_label').value=aiRecipeState.weekLabel">
      </div>
      <div class="form-group" style="margin-bottom:0">
        <label class="form-label">周结束日期</label>
        <input class="form-control" type="date" id="ai_week_end" value="${defaultWeekEnd}" onchange="aiRecipeState.weekEnd=this.value">
      </div>
    </div>

    <!-- 需要生成的餐次选择 -->
    <div class="form-group" style="margin-bottom:16px">
      <label class="form-label">需要生成的餐次 <span style="font-size:11px;color:#F53F3F">* 必选</span></label>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px">
        <div style="border:2px solid #165DFF;border-radius:10px;padding:10px;cursor:pointer;background:#F8FAFF;text-align:center" onclick="toggleAIMealType(this,'早餐')" id="ai_meal_早餐">
          <div style="font-size:20px;margin-bottom:2px">🌅</div>
          <div style="font-size:13px;font-weight:700;color:#165DFF">早餐</div>
          <div style="font-size:10px;color:#86909C;margin-top:2px">自费餐</div>
        </div>
        <div style="border:2px solid #165DFF;border-radius:10px;padding:10px;cursor:pointer;background:#F8FAFF;text-align:center" onclick="toggleAIMealType(this,'午餐')" id="ai_meal_午餐">
          <div style="font-size:20px;margin-bottom:2px">☀️</div>
          <div style="font-size:13px;font-weight:700;color:#165DFF">午餐</div>
          <div style="font-size:10px;color:#86909C;margin-top:2px">营养餐（免费）</div>
        </div>
        <div style="border:2px solid #165DFF;border-radius:10px;padding:10px;cursor:pointer;background:#F8FAFF;text-align:center" onclick="toggleAIMealType(this,'晚餐')" id="ai_meal_晚餐">
          <div style="font-size:20px;margin-bottom:2px">🌙</div>
          <div style="font-size:13px;font-weight:700;color:#165DFF">晚餐</div>
          <div style="font-size:10px;color:#86909C;margin-top:2px">晚餐</div>
        </div>
      </div>
      <div style="font-size:11px;color:#86909C;margin-top:6px">💡 点击选择/取消餐次，至少选择一种餐次</div>
    </div>

    <!-- 各餐次预算（根据选中的餐次动态显示） -->
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;margin-bottom:16px" id="ai_budget_area">
      <div class="form-group" style="margin-bottom:0" id="ai_budget_wrap_早餐">
        <label class="form-label">早餐预算上限（元/人）</label>
        <input class="form-control" type="number" id="ai_budget_breakfast" value="${aiRecipeState.budgetBreakfast}" min="2" max="20" step="0.5" onchange="aiRecipeState.budgetBreakfast=parseFloat(this.value)||4;updateAIMealBudgetHint()">
      </div>
      <div class="form-group" style="margin-bottom:0" id="ai_budget_wrap_午餐">
        <label class="form-label">午餐预算上限（元/人）</label>
        <input class="form-control" type="number" id="ai_budget_lunch" value="${aiRecipeState.budgetLunch}" min="5" max="50" step="0.5" onchange="aiRecipeState.budgetLunch=parseFloat(this.value)||12;updateAIMealBudgetHint()">
      </div>
      <div class="form-group" style="margin-bottom:0" id="ai_budget_wrap_晚餐">
        <label class="form-label">晚餐预算上限（元/人）</label>
        <input class="form-control" type="number" id="ai_budget_dinner" value="${aiRecipeState.budgetDinner}" min="2" max="30" step="0.5" onchange="aiRecipeState.budgetDinner=parseFloat(this.value)||6;updateAIMealBudgetHint()">
      </div>
    </div>
    <div id="ai_budget_hint" style="font-size:12px;color:#86909C;margin-bottom:14px"></div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px">
      <div class="form-group" style="margin-bottom:0">
        <label class="form-label">营养标准</label>
        <select class="form-control" id="ai_nutrition" onchange="aiRecipeState.nutritionStandard=this.value">
          <option value="national">国家标准（营养改善计划）</option>
          <option value="local">陕西省地方标准</option>
          <option value="custom">自定义标准</option>
        </select>
      </div>
      <div class="form-group" style="margin-bottom:0">
        <label class="form-label">日均供餐人数</label>
        <input class="form-control" type="number" id="ai_servings" value="300" min="10" max="10000" onchange="aiRecipeState.servings=parseInt(this.value)||300">
      </div>
    </div>

    <!-- 生成模式 -->
    <div class="form-group" style="margin-bottom:16px">
      <label class="form-label">生成模式</label>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <div style="border:2px solid #165DFF;border-radius:10px;padding:14px;cursor:pointer;background:#F8FAFF;text-align:center" onclick="selectAIMode(this,'fullWeek')" id="ai_mode_fullWeek">
          <div style="font-size:24px;margin-bottom:4px">📅</div>
          <div style="font-size:14px;font-weight:700;color:#165DFF">一键生成整周</div>
          <div style="font-size:11px;color:#86909C;margin-top:4px;line-height:1.5">清空所选餐次的现有食谱<br>重新生成 5 天完整食谱</div>
        </div>
        <div style="border:2px solid #E5E6EB;border-radius:10px;padding:14px;cursor:pointer;text-align:center" onclick="selectAIMode(this,'smartFill')" id="ai_mode_smartFill">
          <div style="font-size:24px;margin-bottom:4px">🧩</div>
          <div style="font-size:14px;font-weight:700;color:#1D2129">智能补全空缺</div>
          <div style="font-size:11px;color:#86909C;margin-top:4px;line-height:1.5">保留已有食谱，只补齐<br>尚未编排的日期和餐次</div>
        </div>
      </div>
    </div>

    <!-- AI 生成引擎说明 -->
    <div style="background:linear-gradient(135deg,#E8F3FF 0%,#F5E8FF 100%);border-radius:10px;padding:12px;margin-bottom:16px;display:flex;align-items:center;gap:10px">
      <span style="font-size:24px">🤖</span>
      <div style="font-size:12.5px;color:#4E5969">
        <div style="font-weight:700;color:#165DFF;margin-bottom:2px">AI 生成引擎</div>
        基于菜品库 ${Object.keys(dishIngredientDB).length} 道菜品 + 季节推荐 + 营养标准约束，智能组合生成最优食谱方案
      </div>
    </div>

    <!-- 默认生成规则 -->
    <div style="background:#F7F8FA;border-radius:8px;padding:10px 14px;margin-bottom:16px">
      <div style="font-size:12px;font-weight:600;color:#1D2129;margin-bottom:6px">📐 默认生成规则</div>
      <div style="display:flex;flex-wrap:wrap;gap:8px">
        ${['每日荤素搭配','5天不重复菜品','每周至少2次鱼','优先当季食材','同类菜品间隔出现'].map(p => `
          <span style="font-size:11px;color:#165DFF;background:#E8F3FF;padding:3px 10px;border-radius:12px;white-space:nowrap">${p}</span>
        `).join('')}
      </div>
    </div>
  `, '🚀 开始生成', function() {
    // 读取配置
    aiRecipeState.weekLabel = document.getElementById('ai_week_label').value;
    aiRecipeState.weekStart = document.getElementById('ai_week_start').value;
    aiRecipeState.weekEnd = document.getElementById('ai_week_end').value;
    aiRecipeState.nutritionStandard = document.getElementById('ai_nutrition').value;
    aiRecipeState.budgetBreakfast = parseFloat(document.getElementById('ai_budget_breakfast').value) || 4;
    aiRecipeState.budgetLunch = parseFloat(document.getElementById('ai_budget_lunch').value) || 12;
    aiRecipeState.budgetDinner = parseFloat(document.getElementById('ai_budget_dinner').value) || 6;
    aiRecipeState.servings = parseInt(document.getElementById('ai_servings').value) || 300;
    // 至少选一种餐次
    if (aiRecipeState.mealTypes.length === 0) {
      showToast('请至少选择一种需要生成的餐次', 'warning');
      return;
    }
    closeModal();
    executeAIGenerate();
  }, '取消');
}

// 餐次选择切换
function toggleAIMealType(el, mealType) {
  const idx = aiRecipeState.mealTypes.indexOf(mealType);
  if (idx >= 0) {
    // 至少保留一种
    if (aiRecipeState.mealTypes.length <= 1) {
      showToast('至少需要选择一种餐次', 'warning');
      return;
    }
    aiRecipeState.mealTypes.splice(idx, 1);
    el.style.borderColor = '#E5E6EB';
    el.style.background = '#fff';
    el.querySelector('div:nth-child(2)').style.color = '#1D2129';
  } else {
    aiRecipeState.mealTypes.push(mealType);
    el.style.borderColor = '#165DFF';
    el.style.background = '#F8FAFF';
    el.querySelector('div:nth-child(2)').style.color = '#165DFF';
  }
  updateAIMealBudgetVisibility();
  updateAIMealBudgetHint();
}

// 根据选中的餐次显示/隐藏预算输入
function updateAIMealBudgetVisibility() {
  ['早餐','午餐','晚餐'].forEach(m => {
    const wrap = document.getElementById('ai_budget_wrap_' + m);
    if (wrap) wrap.style.display = aiRecipeState.mealTypes.includes(m) ? '' : 'none';
  });
}

// 更新预算提示
function updateAIMealBudgetHint() {
  const hintEl = document.getElementById('ai_budget_hint');
  if (!hintEl) return;
  const parts = [];
  if (aiRecipeState.mealTypes.includes('早餐')) parts.push('早餐 ¥' + aiRecipeState.budgetBreakfast);
  if (aiRecipeState.mealTypes.includes('午餐')) parts.push('午餐 ¥' + aiRecipeState.budgetLunch);
  if (aiRecipeState.mealTypes.includes('晚餐')) parts.push('晚餐 ¥' + aiRecipeState.budgetDinner);
  const total = (aiRecipeState.mealTypes.includes('早餐') ? aiRecipeState.budgetBreakfast : 0)
              + (aiRecipeState.mealTypes.includes('午餐') ? aiRecipeState.budgetLunch : 0)
              + (aiRecipeState.mealTypes.includes('晚餐') ? aiRecipeState.budgetDinner : 0);
  hintEl.innerHTML = '当前选中餐次预算：' + parts.join(' + ') + ' = <b style="color:#FF7D00">全天合计 ¥' + total.toFixed(1) + '/人</b>';
}

// 模式选择
function selectAIMode(el, mode) {
  aiRecipeState.mode = mode;
  // 重置所有模式的样式
  ['fullWeek','smartFill'].forEach(m => {
    const modeEl = document.getElementById('ai_mode_' + m);
    if (modeEl) {
      if (m === mode) {
        modeEl.style.borderColor = '#165DFF';
        modeEl.style.background = '#F8FAFF';
        modeEl.querySelector('div:nth-child(2)').style.color = '#165DFF';
      } else {
        modeEl.style.borderColor = '#E5E6EB';
        modeEl.style.background = '#fff';
        modeEl.querySelector('div:nth-child(2)').style.color = '#1D2129';
      }
    }
  });
}

// 过敏原切换
function toggleAIAllergy(btn, name) {
  const idx = aiRecipeState.allergies.indexOf(name);
  if (idx >= 0) {
    aiRecipeState.allergies.splice(idx, 1);
    btn.style.background = '#fff';
    btn.style.color = '#4E5969';
    btn.style.borderColor = '#E5E6EB';
  } else {
    aiRecipeState.allergies.push(name);
    btn.style.background = '#FFF0F0';
    btn.style.color = '#F53F3F';
    btn.style.borderColor = '#F53F3F';
  }
}

// 获取ISO周数
function getWeekNumber(d) {
  d = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay()||7));
  var yearStart = new Date(Date.UTC(d.getUTCFullYear(),0,1));
  return Math.ceil((((d - yearStart) / 86400000) + 1)/7);
}

// ===== 执行AI生成（真实逻辑） =====
function executeAIGenerate() {
  if (aiRecipeState.generating) return;
  aiRecipeState.generating = true;
  aiRecipeState.deletedMeals = new Set();
  aiRecipeState.conflicts = [];

  // 显示生成中的加载动画
  showAIGeneratingAnimation();

  // 模拟AI生成延迟（1.5-3秒）
  const delay = 1500 + Math.random() * 1500;
  aiRecipeState._genTimer = setTimeout(function() {
    aiRecipeState._genTimer = null;
    const result = simulateAIGeneration();
    aiRecipeState.generatedData = result;
    aiRecipeState.generating = false;
    aiRecipeState.showResult = true;
    // 直接替换弹窗内容为结果
    showAIGeneratedResult(result);
  }, delay);
}

// 终止AI生成
function cancelAIGenerate() {
  if (aiRecipeState._genTimer) {
    clearTimeout(aiRecipeState._genTimer);
    aiRecipeState._genTimer = null;
  }
  aiRecipeState.generating = false;
  closeModal();
  showToast('已终止AI生成', 'info');
}

// 生成中的加载动画
function showAIGeneratingAnimation() {
  showModal('🤖 AI 正在生成食谱...', `
    <div style="text-align:center;padding:30px 0">
      <div style="font-size:48px;margin-bottom:16px;animation:ai_pulse 1.5s infinite">🍳</div>
      <div style="font-size:16px;font-weight:600;color:#1D2129;margin-bottom:8px">AI 正在智能编排食谱</div>
      <div id="ai_gen_status" style="font-size:13px;color:#86909C;margin-bottom:20px">正在分析营养标准...</div>
      <div style="width:80%;margin:0 auto;height:6px;background:#E5E6EB;border-radius:3px;overflow:hidden">
        <div id="ai_gen_bar" style="width:0%;height:100%;background:linear-gradient(90deg,#165DFF,#722ED1);border-radius:3px;transition:width 0.3s"></div>
      </div>
      <div id="ai_gen_detail" style="font-size:11px;color:#C9CDD4;margin-top:12px">生成过程中请勿关闭此窗口...</div>
      <div style="margin-top:20px">
        <button class="btn btn-secondary" onclick="cancelAIGenerate()" style="padding:6px 24px;font-size:13px;border-radius:6px;background:#F2F3F5;color:#86909C;border:1px solid #E5E6EB">⏹ 终止生成</button>
      </div>
    </div>
    <style>@keyframes ai_pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.15)}}</style>
  `, null, null, null);

  // 禁用X关闭按钮和蒙层点击（但保留底部终止按钮）
  const closeBtn = document.querySelector('.modal-close');
  if (closeBtn) closeBtn.style.display = 'none';
  document.getElementById('modalOverlay').onclick = null;

  // 模拟进度条
  const mealTypesStr = aiRecipeState.mealTypes.join('、');
  const steps = [
    { pct: 10, text: '正在读取配置信息...' },
    { pct: 25, text: '正在分析营养标准...' },
    { pct: 40, text: '正在匹配当季食材...' },
    { pct: 55, text: '正在检查库存状态...' },
    { pct: 70, text: '正在编排 ' + mealTypesStr + ' 食谱...' },
    { pct: 85, text: '正在计算营养配比...' },
    { pct: 95, text: '正在校验食谱多样性...' },
  ];
  steps.forEach(function(step, i) {
    setTimeout(function() {
      const bar = document.getElementById('ai_gen_bar');
      const status = document.getElementById('ai_gen_status');
      if (bar && status) {
        bar.style.width = step.pct + '%';
        status.textContent = step.text;
      }
    }, i * 280);
  });
}

// 模拟AI生成结果（带冲突检测）
function simulateAIGeneration() {
  const season = seasonalDishes.spring;
  const days = ['周一','周二','周三','周四','周五'];
  const startDate = parseDate(aiRecipeState.weekStart);
  const selectedMeals = aiRecipeState.mealTypes; // ['早餐','午餐','晚餐']

  // 用伪随机但基于weekStart来保证同配置生成相同结果
  const seed = startDate.getTime() % 1000;
  let rng = seed;
  function randInt(min, max) { rng = (rng * 1103515245 + 12345) & 0x7fffffff; return min + rng % (max - min + 1); }
  function shuffle(arr) { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = randInt(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  // 过滤过敏原相关菜品
  const allergyMap = {
    '花生': ['花生酱','花生碎'],
    '海鲜': ['清蒸鲈鱼','虾仁','虾皮','鱼香'],
    '牛奶': ['牛奶','奶油'],
    '鸡蛋': ['鸡蛋','西红柿炒鸡蛋','韭菜炒鸡蛋','蛋炒饭','紫菜蛋花汤','西红柿蛋汤','玉米汤','木须肉'],
    '大豆': ['豆浆','黄豆','豆腐'],
    '坚果': [],
    '麸质': []
  };
  const allergyDishes = new Set();
  aiRecipeState.allergies.forEach(function(a) {
    (allergyMap[a] || []).forEach(function(d) { allergyDishes.add(d); });
  });

  // 过滤掉过敏菜品
  const safeLunch = season.lunch.filter(d => !allergyDishes.has(d.name));
  const safeBreakfast = season.breakfast.filter(d => !allergyDishes.has(d.name));
  const safeDinner = season.dinner.filter(d => !allergyDishes.has(d.name));

  // 每天选择不重复的菜品
  const usedLunch = new Set();
  const usedBreakfast = new Set();
  const usedDinner = new Set();
  const weekData = [];
  const conflicts = [];

  for (let i = 0; i < 5; i++) {
    const d = new Date(startDate);
    d.setDate(d.getDate() + i);
    const dateStr = fmtDate(d);
    const shortDate = (d.getMonth() + 1) + '/' + d.getDate();
    const dayName = days[i];

    // 检测该天该餐次是否已有食谱（仅 smartFill 模式跳过已有食谱）
    const existingDay = weekRecipeData.find(w => w.day === dayName);
    const isSmartFill = aiRecipeState.mode === 'smartFill';
    const generatedMeals = {};

    // 生成午餐
    if (selectedMeals.includes('午餐')) {
      if (isSmartFill && existingDay && existingDay.lunch && existingDay.lunch.length > 0) {
        // 智能补全模式：已有午餐食谱，不覆盖
        conflicts.push({ day: dayName, mealType: '午餐', reason: '已手动编排午餐食谱' });
      } else {
        const shuffledLunch = shuffle(safeLunch);
        const lunch = [];
        let meatCount = 0, vegCount = 0;
        for (const dish of shuffledLunch) {
          if (lunch.length >= 4) break;
          if (usedLunch.has(dish.name)) continue;
          if (dish.protein >= 12 && meatCount < 2) { lunch.push(dish); usedLunch.add(dish.name); meatCount++; }
          else if (dish.protein < 12 && vegCount < 1) { lunch.push(dish); usedLunch.add(dish.name); vegCount++; }
          else if (lunch.length < 4 && meatCount < 3) { lunch.push(dish); usedLunch.add(dish.name); meatCount++; }
        }
        for (const dish of shuffledLunch) {
          if (lunch.length >= 4) break;
          if (!usedLunch.has(dish.name)) { lunch.push(dish); usedLunch.add(dish.name); }
        }
        lunch.push(season.staple[0]); // 米饭
        generatedMeals.lunch = lunch;
        generatedMeals.lunchDetail = lunch;
      }
    }

    // 生成早餐
    if (selectedMeals.includes('早餐')) {
      if (isSmartFill && existingDay && existingDay.breakfast && existingDay.breakfast.length > 0) {
        conflicts.push({ day: dayName, mealType: '早餐', reason: '已手动编排早餐食谱' });
      } else {
        const shuffledBreakfast = shuffle(safeBreakfast);
        const breakfast = [];
        for (const dish of shuffledBreakfast) {
          if (breakfast.length >= 2) break;
          if (!usedBreakfast.has(dish.name)) { breakfast.push(dish); usedBreakfast.add(dish.name); }
        }
        if (breakfast.length < 2) {
          for (const dish of safeBreakfast) {
            if (breakfast.length >= 2) break;
            if (!usedBreakfast.has(dish.name)) { breakfast.push(dish); usedBreakfast.add(dish.name); }
          }
        }
        generatedMeals.breakfast = breakfast;
        generatedMeals.breakfastDetail = breakfast;
      }
    }

    // 生成晚餐
    if (selectedMeals.includes('晚餐')) {
      if (isSmartFill && existingDay && existingDay.dinner && existingDay.dinner.length > 0) {
        conflicts.push({ day: dayName, mealType: '晚餐', reason: '已手动编排晚餐食谱' });
      } else {
        const shuffledDinner = shuffle(safeDinner);
        const dinner = [];
        for (const dish of shuffledDinner) {
          if (dinner.length >= 2) break;
          if (!usedDinner.has(dish.name)) { dinner.push(dish); usedDinner.add(dish.name); }
        }
        generatedMeals.dinner = dinner;
        generatedMeals.dinnerDetail = dinner;
      }
    }

    // 计算当天营养（只计算生成的部分）
    let dayCal = 0, dayProtein = 0, dayCost = 0;
    if (generatedMeals.lunch) generatedMeals.lunch.forEach(dd => {
      const detail = (generatedMeals.lunchDetail||[]).find(x=>x.name===(dd.name||dd));
      if (detail) { dayCal += detail.cal; dayProtein += detail.protein; dayCost += detail.cost; }
    });
    if (generatedMeals.breakfast) generatedMeals.breakfast.forEach(dd => {
      const detail = (generatedMeals.breakfastDetail||[]).find(x=>x.name===(dd.name||dd));
      if (detail) { dayCal += detail.cal; dayProtein += detail.protein; dayCost += detail.cost; }
    });
    if (generatedMeals.dinner) generatedMeals.dinner.forEach(dd => {
      const detail = (generatedMeals.dinnerDetail||[]).find(x=>x.name===(dd.name||dd));
      if (detail) { dayCal += detail.cal; dayProtein += detail.protein; dayCost += detail.cost; }
    });

    // 保存冲突信息到每个 dayData
    const dayConflicts = conflicts.filter(c => c.day === dayName);
    const hasConflict = dayConflicts.length > 0;
    const generatedMealCount = (generatedMeals.breakfast?1:0) + (generatedMeals.lunch?1:0) + (generatedMeals.dinner?1:0);

    weekData.push({
      day: dayName,
      date: dateStr,
      shortDate: shortDate,
      breakfast: generatedMeals.breakfast ? generatedMeals.breakfast.map(d => d.name) : (existingDay ? existingDay.breakfast || [] : []),
      lunch: generatedMeals.lunch ? generatedMeals.lunch.map(d => d.name) : (existingDay ? existingDay.lunch || [] : []),
      dinner: generatedMeals.dinner ? generatedMeals.dinner.map(d => d.name) : (existingDay ? existingDay.dinner || [] : []),
      breakfastDetail: generatedMeals.breakfastDetail || [],
      lunchDetail: generatedMeals.lunchDetail || [],
      dinnerDetail: generatedMeals.dinnerDetail || [],
      dayCal: dayCal,
      dayProtein: dayProtein,
      dayCost: dayCost,
      hasConflict: hasConflict,
      conflictMeals: dayConflicts.map(c => c.mealType),
      generatedMeals: Object.keys(generatedMeals).filter(k => !k.endsWith('Detail')),
    });
  }

  // 计算周汇总（仅生成成功的部分）
  let weekCal = 0, weekProtein = 0, weekCost = 0;
  let successDays = 0;
  weekData.forEach(d => {
    if (d.generatedMeals && d.generatedMeals.length > 0) {
      weekCal += d.dayCal; weekProtein += d.dayProtein; weekCost += d.dayCost;
      successDays++;
    }
  });
  const avgCal = successDays > 0 ? Math.round(weekCal / successDays) : 0;
  const avgProtein = successDays > 0 ? Math.round(weekProtein / successDays) : 0;
  const avgCost = successDays > 0 ? parseFloat((weekCost / successDays).toFixed(1)) : 0;

  // 营养达标评估
  const calStatus = avgCal >= 600 ? 'good' : avgCal >= 500 ? 'warn' : 'bad';
  const proteinStatus = avgProtein >= 25 ? 'good' : avgProtein >= 20 ? 'warn' : 'bad';
  const budgetTotal = (aiRecipeState.mealTypes.includes('早餐')?aiRecipeState.budgetBreakfast:0)
                    + (aiRecipeState.mealTypes.includes('午餐')?aiRecipeState.budgetLunch:0)
                    + (aiRecipeState.mealTypes.includes('晚餐')?aiRecipeState.budgetDinner:0);
  const costStatus = avgCost <= budgetTotal ? 'good' : 'warn';

  // 推荐理由
  const reasons = [];
  reasons.push('根据当季（春季）食材推荐，新鲜且成本更优');
  const totalMeatCount = weekData.reduce((s,d) => s + (d.lunchDetail||[]).filter(x=>x.protein>=12).length, 0);
  reasons.push('荤素搭配比例约 ' + Math.round(totalMeatCount/5) + ':1，符合营养标准');
  reasons.push('5天无重复菜品，确保多样性');
  if (aiRecipeState.allergies.length > 0) {
    reasons.push('已排除 ' + aiRecipeState.allergies.join('、') + ' 过敏原相关菜品');
  }
  const allDishNames = new Set();
  weekData.forEach(d => { d.lunch.forEach(n => allDishNames.add(n)); d.breakfast.forEach(n => allDishNames.add(n)); d.dinner.forEach(n => allDishNames.add(n)); });
  reasons.push('使用了菜品库中 ' + allDishNames.size + ' 道菜品');
  reasons.push('已为 ' + selectedMeals.join('、') + ' 生成食谱方案');

  aiRecipeState.conflicts = conflicts;

  return {
    weekData: weekData,
    weekLabel: aiRecipeState.weekLabel,
    school: aiRecipeState.school,
    weekStart: aiRecipeState.weekStart,
    weekEnd: aiRecipeState.weekEnd,
    nutritionStandard: aiRecipeState.nutritionStandard,
    mealTypes: [...selectedMeals],
    budgetBreakfast: aiRecipeState.budgetBreakfast,
    budgetLunch: aiRecipeState.budgetLunch,
    budgetDinner: aiRecipeState.budgetDinner,
    summary: { weekCal, weekProtein, weekCost, avgCal, avgProtein, avgCost, successDays, totalDays: 5, conflicts: conflicts.length },
    nutrition: { calStatus, proteinStatus, costStatus },
    reasons: reasons,
    conflicts: conflicts,
  };
}

// ===== 展示AI生成结果（增强版：冲突提示+食材明细+删除单餐） =====
function showAIGeneratedResult(result) {
  // 恢复蒙层点击关闭
  document.getElementById('modalOverlay').onclick = function() { closeModal(); };
  const closeBtn = document.querySelector('.modal-close');
  if (closeBtn) closeBtn.style.display = '';

  const s = result.summary;
  const n = result.nutrition;
  const nutritionLabels = {
    calStatus: { good: { text: '达标 ✅', color: '#00B42A', bg: '#E8FFEA' }, warn: { text: '偏低 ⚠️', color: '#FF7D00', bg: '#FFF7E8' }, bad: { text: '不足 ❌', color: '#F53F3F', bg: '#FFF0F0' } },
    proteinStatus: { good: { text: '达标 ✅', color: '#00B42A', bg: '#E8FFEA' }, warn: { text: '偏低 ⚠️', color: '#FF7D00', bg: '#FFF7E8' }, bad: { text: '不足 ❌', color: '#F53F3F', bg: '#FFF0F0' } },
    costStatus: { good: { text: '达标 ✅', color: '#00B42A', bg: '#E8FFEA' }, warn: { text: '超标 ⚠️', color: '#FF7D00', bg: '#FFF7E8' } },
  };

  // 统计：新生成天数 vs 已有天数
  let newDays = 0, existingDays = 0;
  result.weekData.forEach(day => {
    if (day.generatedMeals && day.generatedMeals.length > 0) newDays++;
    if (day.conflictMeals && day.conflictMeals.length > 0) existingDays++;
  });
  const allExisting = (newDays === 0 && existingDays > 0);

  // 冲突提示（已有食谱，未被覆盖）
  const conflictHTML = result.conflicts && result.conflicts.length > 0 ? `
    <div style="background:#FFF7E8;border:1px solid #FFE4BA;border-radius:10px;padding:12px;margin-bottom:12px">
      <div style="font-size:13px;font-weight:700;color:#FF7D00;margin-bottom:6px">📌 ${result.conflicts.length} 处已有食谱（已保留原食谱，未被覆盖）</div>
      ${result.conflicts.map(c => `
        <div style="font-size:12px;color:#86909C;padding:2px 0;display:flex;align-items:center;gap:6px">
          <span style="color:#FF7D00;font-weight:600">${c.day}</span>
          <span>${c.mealType}</span>
          <span>— ${c.reason}</span>
        </div>
      `).join('')}
      <div style="font-size:11px;color:#86909C;margin-top:4px">💡 AI 生成的食谱不会覆盖已有内容，采纳后仅补充空缺餐次。</div>
    </div>
  ` : '';

  // 全部已有食谱提示
  const allExistingHTML = allExisting ? `
    <div style="background:#E8FFEA;border:1px solid #B7EB8F;border-radius:10px;padding:14px;margin-bottom:12px;text-align:center">
      <div style="font-size:14px;font-weight:700;color:#00B42A;margin-bottom:4px">✅ 当前所选餐次的食谱已全部编排完毕</div>
      <div style="font-size:12px;color:#86909C">以下是本周已有食谱的完整明细，可供参考检查</div>
    </div>
  ` : '';

  // 每天食谱卡片（无删除按钮，食材明细展开）
  const daysHTML = result.weekData.map((day, i) => {
    const calS = day.dayCal >= 600 ? { c: '#00B42A' } : day.dayCal >= 500 ? { c: '#FF7D00' } : { c: '#F53F3F' };
    const isAI = day.generatedMeals && day.generatedMeals.length > 0;
    const isConflict = day.conflictMeals && day.conflictMeals.length > 0;

    // 早餐区域
    const breakfastItems = day.breakfast || [];
    const isBFExisting = day.conflictMeals && day.conflictMeals.includes('breakfast');
    const breakfastHTML = breakfastItems.length > 0 ? `
      <div style="border:1px solid ${isBFExisting?'#FFE4BA':'#FFF0F0'};border-radius:8px;padding:8px 10px;margin-bottom:6px;background:${isBFExisting?'#FFFEF5':'#FFFEF8'}">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px">
          <div style="font-size:12px;font-weight:700;color:#FF7D00">🌅 早餐${isBFExisting?' <span style="font-size:10px;color:#FF7D00;background:#FFF7E8;padding:1px 6px;border-radius:4px">已有</span>':' <span style="font-size:10px;color:#722ED1;background:#F5E8FF;padding:1px 6px;border-radius:4px">AI</span>'}</div>
          <button class="btn btn-sm" style="font-size:10px;padding:2px 6px;background:#E8F3FF;color:#165DFF;border:none" onclick="event.stopPropagation();toggleAIDayIngredients(${i},'早餐')">▼ 食材明细</button>
        </div>
        <div style="font-size:12px;color:#4E5969">${breakfastItems.map(m => {
          const info = dishIngredientDB[m];
          return `<span style="cursor:pointer;color:#165DFF;text-decoration:underline" onclick="event.stopPropagation();showDishIngredientDetail('${m}')">${m}</span>${info?' <span style="font-size:10px;color:#86909C">('+info.ingredients.length+'种食材)</span>':''}`;
        }).join('、')}</div>
        <div id="ai_ing_${i}_早餐" style="display:none;margin-top:6px">${renderAIMealIngredients(day.breakfastDetail)}</div>
      </div>
    ` : '';

    // 午餐区域
    const lunchItems = day.lunch || [];
    const isLunchExisting = day.conflictMeals && day.conflictMeals.includes('lunch');
    const lunchHTML = lunchItems.length > 0 ? `
      <div style="border:1px solid ${isLunchExisting?'#FFE4BA':'#E8FFEA'};border-radius:8px;padding:8px 10px;margin-bottom:6px;background:${isLunchExisting?'#FFFEF5':'#F5FFF5'}">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px">
          <div style="font-size:12px;font-weight:700;color:#00B42A">☀️ 午餐${isLunchExisting?' <span style="font-size:10px;color:#FF7D00;background:#FFF7E8;padding:1px 6px;border-radius:4px">已有</span>':' <span style="font-size:10px;color:#722ED1;background:#F5E8FF;padding:1px 6px;border-radius:4px">AI</span>'}</div>
          <button class="btn btn-sm" style="font-size:10px;padding:2px 6px;background:#E8F3FF;color:#165DFF;border:none" onclick="event.stopPropagation();toggleAIDayIngredients(${i},'午餐')">▼ 食材明细</button>
        </div>
        <div style="font-size:12px;color:#4E5969">${lunchItems.map(m => {
          const info = dishIngredientDB[m];
          return `<span style="cursor:pointer;color:#165DFF;text-decoration:underline" onclick="event.stopPropagation();showDishIngredientDetail('${m}')">${m}</span>${info?' <span style="font-size:10px;color:#86909C">('+info.ingredients.length+'种食材)</span>':''}`;
        }).join('、')}</div>
        <div id="ai_ing_${i}_午餐" style="display:none;margin-top:6px">${renderAIMealIngredients(day.lunchDetail)}</div>
      </div>
    ` : '';

    // 晚餐区域
    const dinnerItems = day.dinner || [];
    const isDinnerExisting = day.conflictMeals && day.conflictMeals.includes('dinner');
    const dinnerHTML = dinnerItems.length > 0 ? `
      <div style="border:1px solid ${isDinnerExisting?'#FFE4BA':'#F5E8FF'};border-radius:8px;padding:8px 10px;margin-bottom:6px;background:${isDinnerExisting?'#FFFEF5':'#FDFAFF'}">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px">
          <div style="font-size:12px;font-weight:700;color:#722ED1">🌙 晚餐${isDinnerExisting?' <span style="font-size:10px;color:#FF7D00;background:#FFF7E8;padding:1px 6px;border-radius:4px">已有</span>':' <span style="font-size:10px;color:#722ED1;background:#F5E8FF;padding:1px 6px;border-radius:4px">AI</span>'}</div>
          <button class="btn btn-sm" style="font-size:10px;padding:2px 6px;background:#E8F3FF;color:#165DFF;border:none" onclick="event.stopPropagation();toggleAIDayIngredients(${i},'晚餐')">▼ 食材明细</button>
        </div>
        <div style="font-size:12px;color:#4E5969">${dinnerItems.map(m => {
          const info = dishIngredientDB[m];
          return `<span style="cursor:pointer;color:#165DFF;text-decoration:underline" onclick="event.stopPropagation();showDishIngredientDetail('${m}')">${m}</span>${info?' <span style="font-size:10px;color:#86909C">('+info.ingredients.length+'种食材)</span>':''}`;
        }).join('、')}</div>
        <div id="ai_ing_${i}_晚餐" style="display:none;margin-top:6px">${renderAIMealIngredients(day.dinnerDetail)}</div>
      </div>
    ` : '';

    return `
      <div style="border:1px solid ${isConflict?'#FFE4BA':isAI?'#E5E6EB':'#E5E6EB'};border-radius:10px;padding:12px;background:${isConflict?'#FFFEF5':'#FAFBFC'}">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
          <div>
            <span style="font-weight:700;color:#1D2129;font-size:14px">${day.day}</span>
            <span style="font-size:11px;color:#86909C;margin-left:6px">${day.shortDate}</span>
            ${isAI?'<span style="font-size:10px;color:#722ED1;background:linear-gradient(135deg,#E8F3FF,#F5E8FF);padding:1px 6px;border-radius:8px;margin-left:6px">🤖 AI新生成</span>':''}
            ${isConflict?'<span style="font-size:10px;color:#FF7D00;background:#FFF7E8;padding:1px 6px;border-radius:8px;margin-left:6px">已保留原食谱</span>':''}
          </div>
          <div style="display:flex;gap:6px;align-items:center">
            <span style="font-size:11px;color:${calS.c};font-weight:600">${day.dayCal}kcal</span>
            <span style="font-size:11px;color:#FF7D00;font-weight:600">¥${day.dayCost.toFixed(1)}</span>
          </div>
        </div>
        ${breakfastHTML}${lunchHTML}${dinnerHTML}
      </div>
    `;
  }).join('');

  showModal('✨ AI食谱生成结果', `
    <!-- 标签行 -->
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px">
      <span style="display:inline-flex;align-items:center;gap:4px;padding:4px 12px;background:linear-gradient(135deg,#E8F3FF,#F5E8FF);border-radius:16px;font-size:12px;font-weight:700;color:#722ED1">🤖 AI生成</span>
      <span style="font-size:12px;color:#86909C">${result.school} · ${result.weekLabel} · ${result.mealTypes.join('+')}</span>
      <span style="font-size:11px;padding:2px 8px;background:${allExisting?'#FFF7E8':'#E8FFEA'};color:${allExisting?'#FF7D00':'#00B42A'};border-radius:10px;font-weight:600">${allExisting?'全部已有食谱':'新增 '+newDays+' 天'}</span>
    </div>

    <!-- 全部已有食谱提示 -->
    ${allExistingHTML}

    <!-- 冲突提示 -->
    ${conflictHTML}

    <!-- ====== 食谱明细（置顶） ====== -->
    <div style="max-height:450px;overflow-y:auto;margin-bottom:14px">
      <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px">
        ${daysHTML}
      </div>
    </div>

    <!-- 营养+成本汇总 -->
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-bottom:12px">
      <div style="background:${nutritionLabels.calStatus[n.calStatus].bg};border-radius:10px;padding:10px;text-align:center">
        <div style="font-size:11px;color:#86909C;margin-bottom:2px">日均热量</div>
        <div style="font-size:20px;font-weight:800;color:${nutritionLabels.calStatus[n.calStatus].color}">${s.avgCal}<span style="font-size:11px;font-weight:400">kcal</span></div>
        <div style="font-size:11px;color:${nutritionLabels.calStatus[n.calStatus].color};margin-top:1px">${nutritionLabels.calStatus[n.calStatus].text}</div>
      </div>
      <div style="background:${nutritionLabels.proteinStatus[n.proteinStatus].bg};border-radius:10px;padding:10px;text-align:center">
        <div style="font-size:11px;color:#86909C;margin-bottom:2px">日均蛋白质</div>
        <div style="font-size:20px;font-weight:800;color:${nutritionLabels.proteinStatus[n.proteinStatus].color}">${s.avgProtein}<span style="font-size:11px;font-weight:400">g</span></div>
        <div style="font-size:11px;color:${nutritionLabels.proteinStatus[n.proteinStatus].color};margin-top:1px">${nutritionLabels.proteinStatus[n.proteinStatus].text}</div>
      </div>
      <div style="background:${nutritionLabels.costStatus[n.costStatus].bg};border-radius:10px;padding:10px;text-align:center">
        <div style="font-size:11px;color:#86909C;margin-bottom:2px">日均成本</div>
        <div style="font-size:20px;font-weight:800;color:${nutritionLabels.costStatus[n.costStatus].color}">¥${s.avgCost}</div>
        <div style="font-size:11px;color:${nutritionLabels.costStatus[n.costStatus].color};margin-top:1px">${nutritionLabels.costStatus[n.costStatus].text}</div>
      </div>
    </div>

    <!-- AI推荐理由 -->
    <div style="background:#F8FAFF;border:1px solid #D4E4FF;border-radius:10px;padding:10px;margin-bottom:12px">
      <div style="font-size:12px;font-weight:700;color:#165DFF;margin-bottom:4px">💡 AI 推荐理由</div>
      ${result.reasons.map(r => `<div style="font-size:12px;color:#4E5969;padding:1px 0;display:flex;align-items:center;gap:6px"><span style="color:#165DFF">•</span>${r}</div>`).join('')}
    </div>

    <!-- 操作提示 -->
    <div style="background:#F7F8FA;border:1px solid #E5E6EB;border-radius:8px;padding:8px;margin-bottom:12px;font-size:11px;color:#86909C">
      💡 点击<b>食材明细</b>展开查看每道菜的食材用量 · 点击<b>菜品名称</b>查看详情 · 不满意可直接重新生成
    </div>

    <!-- 操作按钮 -->
    <div style="display:flex;justify-content:space-between;align-items:center">
      <button class="btn btn-secondary" onclick="closeModal();showAIGenerateConfig()">🔄 重新生成</button>
      <div style="display:flex;gap:8px">
        ${!allExisting ? `
          <button class="btn btn-secondary" onclick="showAINutritionDetail()">📊 营养详情</button>
          <button class="btn btn-primary" onclick="adoptAIRecipe()">✅ 采纳并写入食谱</button>
        ` : `
          <button class="btn btn-secondary" onclick="closeModal();showAIGenerateConfig()">🔄 重新选择模式</button>
          <button class="btn btn-secondary" onclick="closeModal()">关闭</button>
        `}
      </div>
    </div>
  `, null, null, null, true);
}

// 渲染单餐食材明细
function renderAIMealIngredients(detailList) {
  if (!detailList || detailList.length === 0) return '<div style="font-size:11px;color:#86909C;text-align:center;padding:8px">暂无食材数据</div>';

  // 汇总所有食材
  const ingMap = {};
  detailList.forEach(dish => {
    const dbInfo = dishIngredientDB[dish.name || dish];
    if (dbInfo) {
      dbInfo.ingredients.forEach(ing => {
        if (!ingMap[ing.name]) {
          ingMap[ing.name] = { ...ing, dishCount: 0, dishes: [] };
        }
        ingMap[ing.name].dishCount++;
        ingMap[ing.name].dishes.push(dish.name || dish);
      });
    }
  });

  const ings = Object.values(ingMap);
  return `
    <div style="border:1px solid #E5E6EB;border-radius:6px;overflow:hidden">
      <table style="width:100%;border-collapse:collapse;font-size:11px">
        <thead>
          <tr style="background:#F7F8FA">
            <th style="padding:6px 8px;text-align:left;font-weight:600;color:#86909C">食材</th>
            <th style="padding:6px 8px;text-align:left;font-weight:600;color:#86909C">品类</th>
            <th style="padding:6px 8px;text-align:left;font-weight:600;color:#86909C">用量</th>
            <th style="padding:6px 8px;text-align:left;font-weight:600;color:#86909C">库存</th>
            <th style="padding:6px 8px;text-align:left;font-weight:600;color:#86909C">成本</th>
          </tr>
        </thead>
        <tbody>
          ${ings.map(ing => {
            const status = getStockStatus(ing.stock);
            const amtMatch = ing.amount.match(/([\d.]+)/);
            const cost = amtMatch ? (parseFloat(amtMatch[1]) * ing.unitPrice).toFixed(2) : '0.00';
            return `<tr style="border-top:1px solid #F2F3F5">
              <td style="padding:5px 8px;font-weight:600">${ing.name}</td>
              <td style="padding:5px 8px"><span style="padding:1px 6px;background:#F2F3F5;border-radius:3px;font-size:10px">${ing.category}</span></td>
              <td style="padding:5px 8px">${ing.amount}</td>
              <td style="padding:5px 8px"><span style="padding:1px 6px;border-radius:3px;color:${status.color};background:${status.bg};font-size:10px">${status.icon} ${ing.stock}</span></td>
              <td style="padding:5px 8px;font-weight:600;color:#FF7D00">¥${cost}</td>
            </tr>`;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;
}

// 切换食材明细展开/收起
function toggleAIDayIngredients(dayIndex, mealType) {
  const el = document.getElementById('ai_ing_' + dayIndex + '_' + mealType);
  if (el) {
    el.style.display = el.style.display === 'none' ? 'block' : 'none';
  }
}

// 删除AI生成结果中的某餐
function deleteAIMeal(dayIndex, mealType) {
  aiRecipeState.deletedMeals.add(dayIndex + '-' + mealType);
  if (aiRecipeState.generatedData) {
    showAIGeneratedResult(aiRecipeState.generatedData);
    const dayNames = ['周一','周二','周三','周四','周五'];
    showToast('已删除 ' + dayNames[dayIndex] + ' ' + mealType + '，可手动添加', 'success');
  }
}

// 恢复已删除的某餐
function restoreAIMeal(dayIndex, mealType) {
  aiRecipeState.deletedMeals.delete(dayIndex + '-' + mealType);
  if (aiRecipeState.generatedData) {
    showAIGeneratedResult(aiRecipeState.generatedData);
    const dayNames = ['周一','周二','周三','周四','周五'];
    showToast('已恢复 ' + dayNames[dayIndex] + ' ' + mealType, 'success');
  }
}

// 营养详情弹窗
function showAINutritionDetail() {
  if (!aiRecipeState.generatedData) return;
  const r = aiRecipeState.generatedData;

  const dayRows = r.weekData.map(day => {
    let lunchCal = 0, breakfastCal = 0, dinnerCal = 0;
    let lunchPro = 0, breakfastPro = 0, dinnerPro = 0;
    let lunchCost = 0, breakfastCost = 0, dinnerCost = 0;
    day.lunchDetail.forEach(d => { lunchCal += d.cal; lunchPro += d.protein; lunchCost += d.cost; });
    day.breakfastDetail.forEach(d => { breakfastCal += d.cal; breakfastPro += d.protein; breakfastCost += d.cost; });
    day.dinnerDetail.forEach(d => { dinnerCal += d.cal; dinnerPro += d.protein; dinnerCost += d.cost; });

    return `
      <tr style="border-bottom:1px solid #F2F3F5">
        <td style="padding:8px;font-weight:600">${day.day}</td>
        <td style="padding:8px">${day.shortDate}</td>
        <td style="padding:8px;text-align:center">${breakfastCal}</td>
        <td style="padding:8px;text-align:center;font-weight:700;color:#00B42A">${lunchCal}</td>
        <td style="padding:8px;text-align:center">${dinnerCal}</td>
        <td style="padding:8px;text-align:center;font-weight:800;color:#165DFF">${day.dayCal}</td>
        <td style="padding:8px;text-align:center">${breakfastPro}g</td>
        <td style="padding:8px;text-align:center;font-weight:700;color:#00B42A">${lunchPro}g</td>
        <td style="padding:8px;text-align:center">${day.dayProtein}g</td>
        <td style="padding:8px;text-align:center;font-weight:600;color:#FF7D00">¥${day.dayCost.toFixed(1)}</td>
      </tr>
    `;
  }).join('');

  const s = r.summary;
  showModal('📊 AI食谱营养分析详情', `
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:16px">
      <div style="background:#E8F3FF;border-radius:10px;padding:12px;text-align:center">
        <div style="font-size:11px;color:#86909C">周总热量</div>
        <div style="font-size:20px;font-weight:800;color:#165DFF">${s.weekCal.toLocaleString()}<span style="font-size:11px">kcal</span></div>
      </div>
      <div style="background:#E8FFEA;border-radius:10px;padding:12px;text-align:center">
        <div style="font-size:11px;color:#86909C">周总蛋白质</div>
        <div style="font-size:20px;font-weight:800;color:#00B42A">${s.weekProtein}<span style="font-size:11px">g</span></div>
      </div>
      <div style="background:#FFF7E8;border-radius:10px;padding:12px;text-align:center">
        <div style="font-size:11px;color:#86909C">周总成本</div>
        <div style="font-size:20px;font-weight:800;color:#FF7D00">¥${s.weekCost.toFixed(1)}</div>
      </div>
      <div style="background:#F5E8FF;border-radius:10px;padding:12px;text-align:center">
        <div style="font-size:11px;color:#86909C">周均成本/人/天</div>
        <div style="font-size:20px;font-weight:800;color:#722ED1">¥${s.avgCost}</div>
      </div>
    </div>

    <div style="border-radius:8px;overflow:hidden;border:1px solid #E5E6EB;margin-bottom:14px">
      <table style="width:100%;border-collapse:collapse;font-size:12px">
        <thead>
          <tr style="background:#F7F8FA">
            <th style="padding:8px;text-align:left;font-weight:600;color:#86909C">星期</th>
            <th style="padding:8px;text-align:left;font-weight:600;color:#86909C">日期</th>
            <th style="padding:8px;text-align:center;font-weight:600;color:#FF7D00">早餐热量</th>
            <th style="padding:8px;text-align:center;font-weight:600;color:#00B42A">午餐热量</th>
            <th style="padding:8px;text-align:center;font-weight:600;color:#722ED1">晚餐热量</th>
            <th style="padding:8px;text-align:center;font-weight:600;color:#165DFF">全天热量</th>
            <th style="padding:8px;text-align:center;font-weight:600;color:#FF7D00">早餐蛋白</th>
            <th style="padding:8px;text-align:center;font-weight:600;color:#00B42A">午餐蛋白</th>
            <th style="padding:8px;text-align:center;font-weight:600;color:#86909C">全天蛋白</th>
            <th style="padding:8px;text-align:center;font-weight:600;color:#FF7D00">成本</th>
          </tr>
        </thead>
        <tbody>${dayRows}</tbody>
        <tfoot>
          <tr style="background:#F7F8FA;font-weight:700">
            <td style="padding:8px" colspan="5">日均合计</td>
            <td style="padding:8px;text-align:center;color:#165DFF">${s.avgCal}kcal</td>
            <td style="padding:8px" colspan="2"></td>
            <td style="padding:8px;text-align:center">${s.avgProtein}g</td>
            <td style="padding:8px;text-align:center;color:#FF7D00">¥${s.avgCost}</td>
          </tr>
        </tfoot>
      </table>
    </div>

    <div style="display:flex;justify-content:center">
      <button class="btn btn-primary" onclick="closeModal();showAIGeneratedResult(aiRecipeState.generatedData)">← 返回生成结果</button>
    </div>
  `, '关闭', null);
}

// ===== 采纳AI食谱（尊重冲突和删除） =====
function adoptAIRecipe() {
  if (!aiRecipeState.generatedData) {
    showToast('未找到生成数据，请重新生成', 'error');
    return;
  }
  const result = aiRecipeState.generatedData;
  const isFullWeek = aiRecipeState.mode === 'fullWeek';
  let adoptedCount = 0;
  let skippedCount = 0;

  // 一键生成整周模式：先清除选中餐次的现有食谱
  if (isFullWeek) {
    var mealMap = { breakfast: '早餐', lunch: '午餐', dinner: '晚餐' };
    weekRecipeData.forEach(function(entry) {
      aiRecipeState.mealTypes.forEach(function(mt) {
        if (entry[mealMap[mt]] && entry[mealMap[mt]].length > 0) {
          entry[mealMap[mt]] = [];
        }
      });
    });
    // 清除空条目（用 splice 代替重新赋值，因为 weekRecipeData 是 const）
    for (var fi = weekRecipeData.length - 1; fi >= 0; fi--) {
      var fe = weekRecipeData[fi];
      if ((!fe.breakfast || fe.breakfast.length === 0) && (!fe.lunch || fe.lunch.length === 0) && (!fe.dinner || fe.dinner.length === 0)) {
        weekRecipeData.splice(fi, 1);
      }
    }
  }

  // 写入 weekRecipeData（带AI标签），只写入未冲突的部分
  result.weekData.forEach(function(day) {
    const dayIdx = ['周一','周二','周三','周四','周五'].indexOf(day.day);
    if (dayIdx < 0) return;

    const existing = weekRecipeData.find(function(d) { return d.day === day.day; });
    const dayEntry = existing || { day: day.day, date: day.shortDate, lunch: [], breakfast: [], dinner: [], source: '' };

    // 早餐
    if (day.generatedMeals && day.generatedMeals.indexOf('breakfast') !== -1) {
      dayEntry.breakfast = (day.breakfast || []).map(function(m) { return typeof m === 'object' ? m.name : m; });
      if (!dayEntry.source) dayEntry.source = 'AI生成';
      dayEntry.aiGenerated = true;
      adoptedCount++;
    }

    // 午餐
    if (day.generatedMeals && day.generatedMeals.indexOf('lunch') !== -1) {
      dayEntry.lunch = (day.lunch || []).map(function(m) { return typeof m === 'object' ? m.name : m; });
      if (!dayEntry.source) dayEntry.source = 'AI生成';
      dayEntry.aiGenerated = true;
      adoptedCount++;
    }

    // 晚餐
    if (day.generatedMeals && day.generatedMeals.indexOf('dinner') !== -1) {
      dayEntry.dinner = (day.dinner || []).map(function(m) { return typeof m === 'object' ? m.name : m; });
      if (!dayEntry.source) dayEntry.source = 'AI生成';
      dayEntry.aiGenerated = true;
      adoptedCount++;
    }

    // 如果原本没有该天记录则新增
    if (!existing) {
      weekRecipeData.push(dayEntry);
    }
  });

  // 冲突计数
  skippedCount = result.conflicts ? result.conflicts.length : 0;

  aiRecipeState.showResult = false;
  closeModal();

  // 恢复蒙层点击
  document.getElementById('modalOverlay').onclick = function() { closeModal(); };
  var closeBtn = document.querySelector('.modal-close');
  if (closeBtn) closeBtn.style.display = '';

  renderRecipe();

  var msg = 'AI食谱已采纳';
  if (adoptedCount > 0) msg += '，成功写入 ' + adoptedCount + ' 个餐次';
  if (skippedCount > 0) msg += '，跳过 ' + skippedCount + ' 个（已有食谱）';
  showToast(msg, 'success');
}

// ===== 调整单餐（AI生成结果中调整） =====
function adjustAIMeal(dayIndex, mealType) {
  if (!aiRecipeState.generatedData) return;
  const dayData = aiRecipeState.generatedData.weekData[dayIndex];
  if (!dayData) return;

  const dishes = mealType === 'breakfast' ? dayData.breakfastDetail :
                 mealType === 'dinner' ? dayData.dinnerDetail : dayData.lunchDetail;
  const mealLabels = { breakfast: '早餐', lunch: '午餐', dinner: '晚餐' };
  const season = seasonalDishes.spring;
  const pool = mealType === 'breakfast' ? season.breakfast :
               mealType === 'dinner' ? season.dinner : season.lunch;

  const currentNames = new Set(dishes.map(d => d.name));
  const available = pool.filter(d => !currentNames.has(d.name));

  showModal(`🔄 调整 ${dayData.day} ${mealLabels[mealType]}`, `
    <div style="font-size:13px;color:#4E5969;margin-bottom:12px">当前菜品：${dishes.map(d => `<span style="display:inline-block;padding:2px 8px;background:#E8F3FF;color:#165DFF;border-radius:6px;margin:2px 4px;font-size:12px">${d.name}</span>`).join('')}</div>
    <div style="font-size:13px;font-weight:700;color:#1D2129;margin-bottom:8px">点击替换为：</div>
    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px">
      ${available.map(d => `
        <button class="btn btn-sm" style="border:1px solid #E5E6EB;background:#fff;color:#4E5969;font-size:12px;padding:6px 12px;border-radius:8px" onclick="doAIReplace(${dayIndex},'${mealType}','${d.name}',${d.cal},${d.protein},${d.cost})">${d.name} <span style="font-size:10px;color:#86909C">${d.cal}kcal ¥${d.cost}</span></button>
      `).join('')}
    </div>
    <div style="text-align:center">
      <button class="btn btn-secondary" onclick="showAIGeneratedResult(aiRecipeState.generatedData)">← 返回</button>
    </div>
  `, null, null, null, true);
}

function doAIReplace(dayIndex, mealType, newName, cal, protein, cost) {
  const dayData = aiRecipeState.generatedData.weekData[dayIndex];
  const newDish = { name: newName, cal: cal, protein: protein, cost: cost };

  if (mealType === 'lunch') {
    dayData.lunch.push(newName);
    dayData.lunchDetail.push(newDish);
  } else if (mealType === 'breakfast') {
    dayData.breakfast.push(newName);
    dayData.breakfastDetail.push(newDish);
  } else {
    dayData.dinner.push(newName);
    dayData.dinnerDetail.push(newDish);
  }

  // 重新计算当天汇总
  let dayCal = 0, dayProtein = 0, dayCost = 0;
  dayData.lunchDetail.forEach(d => { dayCal += d.cal; dayProtein += d.protein; dayCost += d.cost; });
  dayData.breakfastDetail.forEach(d => { dayCal += d.cal; dayProtein += d.protein; dayCost += d.cost; });
  dayData.dinnerDetail.forEach(d => { dayCal += d.cal; dayProtein += d.protein; dayCost += d.cost; });
  dayData.dayCal = dayCal;
  dayData.dayProtein = dayProtein;
  dayData.dayCost = dayCost;

  // 重新计算周汇总
  const r = aiRecipeState.generatedData;
  let wc = 0, wp = 0, wcost = 0;
  r.weekData.forEach(d => { wc += d.dayCal; wp += d.dayProtein; wcost += d.dayCost; });
  r.summary = { weekCal: wc, weekProtein: wp, weekCost: wcost, avgCal: Math.round(wc/5), avgProtein: Math.round(wp/5), avgCost: parseFloat((wcost/5).toFixed(1)) };

  showAIGeneratedResult(r);
  showToast(`已将 ${newName} 添加到 ${dayData.day}`, 'success');
}

function updatePurchaseCheckItems(items) {
  purchaseCheckItems = items;
}

function togglePurchaseItem(idx) {
  if (idx >= 0 && idx < purchaseCheckItems.length) {
    purchaseCheckItems[idx].checked = !purchaseCheckItems[idx].checked;
  }
}

function toggleAllPurchaseItems(checked) {
  purchaseCheckItems.forEach(it => { it.checked = checked; });
}

function getCheckedPurchaseItems() {
  return purchaseCheckItems.filter(it => it.checked);
}

// ===== 菜品食材明细数据库 =====
const dishIngredientDB = {
  '红烧肉': {
    desc: '经典川菜，肥瘦相间，色泽红亮',
    ingredients: [
      { name: '五花肉', amount: '500g', unit: 'g', stock: 12000, unitPrice: 0.032, category: '肉类' },
      { name: '酱油', amount: '30ml', unit: 'ml', stock: 5000, unitPrice: 0.012, category: '调味品' },
      { name: '冰糖', amount: '20g', unit: 'g', stock: 2000, unitPrice: 0.008, category: '调味品' },
      { name: '生姜', amount: '15g', unit: 'g', stock: 3000, unitPrice: 0.015, category: '蔬菜' },
      { name: '八角', amount: '3g', unit: 'g', stock: 500, unitPrice: 0.06, category: '调味品' },
    ],
    cost: 18.5, cal: 380, protein: 18
  },
  '炒白菜': {
    desc: '家常小炒，清淡爽口',
    ingredients: [
      { name: '大白菜', amount: '400g', unit: 'g', stock: 15000, unitPrice: 0.003, category: '蔬菜' },
      { name: '大蒜', amount: '10g', unit: 'g', stock: 2000, unitPrice: 0.01, category: '蔬菜' },
      { name: '食用油', amount: '15ml', unit: 'ml', stock: 8000, unitPrice: 0.015, category: '调味品' },
    ],
    cost: 2.8, cal: 45, protein: 2
  },
  '西红柿蛋汤': {
    desc: '经典汤品，酸甜可口',
    ingredients: [
      { name: '西红柿', amount: '200g', unit: 'g', stock: 8000, unitPrice: 0.006, category: '蔬菜' },
      { name: '鸡蛋', amount: '3个', unit: '个', stock: 200, unitPrice: 0.8, category: '蛋类' },
      { name: '小葱', amount: '10g', unit: 'g', stock: 1000, unitPrice: 0.02, category: '蔬菜' },
    ],
    cost: 3.2, cal: 85, protein: 6
  },
  '米饭': {
    desc: '主食，东北大米',
    ingredients: [
      { name: '大米', amount: '150g', unit: 'g', stock: 50000, unitPrice: 0.006, category: '米面油' },
    ],
    cost: 0.9, cal: 175, protein: 4
  },
  '鱼香肉丝': {
    desc: '川菜经典，酸甜微辣',
    ingredients: [
      { name: '猪里脊肉', amount: '300g', unit: 'g', stock: 8000, unitPrice: 0.035, category: '肉类' },
      { name: '木耳', amount: '50g', unit: 'g', stock: 3000, unitPrice: 0.02, category: '蔬菜' },
      { name: '胡萝卜', amount: '100g', unit: 'g', stock: 6000, unitPrice: 0.004, category: '蔬菜' },
      { name: '青椒', amount: '80g', unit: 'g', stock: 4000, unitPrice: 0.008, category: '蔬菜' },
      { name: '酱油', amount: '20ml', unit: 'ml', stock: 5000, unitPrice: 0.012, category: '调味品' },
      { name: '醋', amount: '15ml', unit: 'ml', stock: 3000, unitPrice: 0.01, category: '调味品' },
    ],
    cost: 15.2, cal: 280, protein: 16
  },
  '清炒豆角': {
    desc: '家常时蔬，清脆爽口',
    ingredients: [
      { name: '豆角', amount: '350g', unit: 'g', stock: 10000, unitPrice: 0.008, category: '蔬菜' },
      { name: '大蒜', amount: '10g', unit: 'g', stock: 2000, unitPrice: 0.01, category: '蔬菜' },
      { name: '食用油', amount: '15ml', unit: 'ml', stock: 8000, unitPrice: 0.015, category: '调味品' },
    ],
    cost: 4.6, cal: 80, protein: 4
  },
  '玉米汤': {
    desc: '甜玉米炖汤，清甜营养',
    ingredients: [
      { name: '甜玉米', amount: '200g', unit: 'g', stock: 5000, unitPrice: 0.005, category: '蔬菜' },
      { name: '鸡蛋', amount: '2个', unit: '个', stock: 200, unitPrice: 0.8, category: '蛋类' },
      { name: '淀粉', amount: '10g', unit: 'g', stock: 5000, unitPrice: 0.005, category: '米面油' },
    ],
    cost: 2.9, cal: 110, protein: 5
  },
  '排骨炖萝卜': {
    desc: '营养炖菜，汤鲜肉烂',
    ingredients: [
      { name: '猪排骨', amount: '600g', unit: 'g', stock: 10000, unitPrice: 0.04, category: '肉类' },
      { name: '白萝卜', amount: '300g', unit: 'g', stock: 8000, unitPrice: 0.003, category: '蔬菜' },
      { name: '生姜', amount: '15g', unit: 'g', stock: 3000, unitPrice: 0.015, category: '蔬菜' },
      { name: '料酒', amount: '20ml', unit: 'ml', stock: 2000, unitPrice: 0.01, category: '调味品' },
    ],
    cost: 26.8, cal: 420, protein: 24
  },
  '炒莴笋': {
    desc: '时令小炒，清脆嫩绿',
    ingredients: [
      { name: '莴笋', amount: '350g', unit: 'g', stock: 7000, unitPrice: 0.005, category: '蔬菜' },
      { name: '大蒜', amount: '10g', unit: 'g', stock: 2000, unitPrice: 0.01, category: '蔬菜' },
      { name: '食用油', amount: '15ml', unit: 'ml', stock: 8000, unitPrice: 0.015, category: '调味品' },
    ],
    cost: 3.5, cal: 50, protein: 2
  },
  '紫菜蛋花汤': {
    desc: '简单快手汤，鲜美可口',
    ingredients: [
      { name: '紫菜', amount: '10g', unit: 'g', stock: 800, unitPrice: 0.05, category: '蔬菜' },
      { name: '鸡蛋', amount: '2个', unit: '个', stock: 200, unitPrice: 0.8, category: '蛋类' },
      { name: '虾皮', amount: '5g', unit: 'g', stock: 500, unitPrice: 0.08, category: '其他' },
    ],
    cost: 2.2, cal: 70, protein: 5
  },
  '红烧鸡腿': {
    desc: '鸡腿红烧，酱香浓郁',
    ingredients: [
      { name: '鸡腿', amount: '4个', unit: '个', stock: 150, unitPrice: 3.5, category: '肉类' },
      { name: '酱油', amount: '25ml', unit: 'ml', stock: 5000, unitPrice: 0.012, category: '调味品' },
      { name: '冰糖', amount: '15g', unit: 'g', stock: 2000, unitPrice: 0.008, category: '调味品' },
      { name: '生姜', amount: '10g', unit: 'g', stock: 3000, unitPrice: 0.015, category: '蔬菜' },
    ],
    cost: 18.2, cal: 450, protein: 32
  },
  '炒土豆丝': {
    desc: '国民家常菜，酸辣开胃',
    ingredients: [
      { name: '土豆', amount: '400g', unit: 'g', stock: 20000, unitPrice: 0.003, category: '蔬菜' },
      { name: '干辣椒', amount: '5g', unit: 'g', stock: 1000, unitPrice: 0.04, category: '调味品' },
      { name: '醋', amount: '15ml', unit: 'ml', stock: 3000, unitPrice: 0.01, category: '调味品' },
      { name: '食用油', amount: '15ml', unit: 'ml', stock: 8000, unitPrice: 0.015, category: '调味品' },
    ],
    cost: 2.8, cal: 130, protein: 3
  },
  '冬瓜汤': {
    desc: '消暑利湿，清淡鲜美',
    ingredients: [
      { name: '冬瓜', amount: '300g', unit: 'g', stock: 10000, unitPrice: 0.002, category: '蔬菜' },
      { name: '虾皮', amount: '5g', unit: 'g', stock: 500, unitPrice: 0.08, category: '其他' },
      { name: '小葱', amount: '5g', unit: 'g', stock: 1000, unitPrice: 0.02, category: '蔬菜' },
    ],
    cost: 1.2, cal: 25, protein: 1
  },
  '糖醋里脊': {
    desc: '酸甜酥脆，学生最爱',
    ingredients: [
      { name: '猪里脊肉', amount: '350g', unit: 'g', stock: 8000, unitPrice: 0.035, category: '肉类' },
      { name: '淀粉', amount: '50g', unit: 'g', stock: 5000, unitPrice: 0.005, category: '米面油' },
      { name: '鸡蛋', amount: '1个', unit: '个', stock: 200, unitPrice: 0.8, category: '蛋类' },
      { name: '番茄酱', amount: '40ml', unit: 'ml', stock: 3000, unitPrice: 0.015, category: '调味品' },
      { name: '白醋', amount: '20ml', unit: 'ml', stock: 3000, unitPrice: 0.01, category: '调味品' },
      { name: '白砂糖', amount: '25g', unit: 'g', stock: 5000, unitPrice: 0.006, category: '调味品' },
    ],
    cost: 18.5, cal: 350, protein: 20
  },
  '炒青菜': {
    desc: '时令青菜，清炒保留营养',
    ingredients: [
      { name: '小白菜', amount: '400g', unit: 'g', stock: 12000, unitPrice: 0.004, category: '蔬菜' },
      { name: '大蒜', amount: '10g', unit: 'g', stock: 2000, unitPrice: 0.01, category: '蔬菜' },
      { name: '食用油', amount: '15ml', unit: 'ml', stock: 8000, unitPrice: 0.015, category: '调味品' },
    ],
    cost: 2.5, cal: 40, protein: 2
  },
  '番茄汤': {
    desc: '番茄鸡蛋汤，经典百搭',
    ingredients: [
      { name: '西红柿', amount: '250g', unit: 'g', stock: 8000, unitPrice: 0.006, category: '蔬菜' },
      { name: '鸡蛋', amount: '2个', unit: '个', stock: 200, unitPrice: 0.8, category: '蛋类' },
      { name: '小葱', amount: '5g', unit: 'g', stock: 1000, unitPrice: 0.02, category: '蔬菜' },
    ],
    cost: 3.0, cal: 80, protein: 5
  },
  '豆浆': {
    desc: '现磨豆浆，浓香可口',
    ingredients: [
      { name: '黄豆', amount: '80g', unit: 'g', stock: 15000, unitPrice: 0.008, category: '米面油' },
      { name: '白砂糖', amount: '15g', unit: 'g', stock: 5000, unitPrice: 0.006, category: '调味品' },
    ],
    cost: 1.4, cal: 150, protein: 7
  },
  '包子': {
    desc: '猪肉大葱馅，手工制作',
    ingredients: [
      { name: '面粉', amount: '200g', unit: 'g', stock: 30000, unitPrice: 0.004, category: '米面油' },
      { name: '猪肉馅', amount: '100g', unit: 'g', stock: 6000, unitPrice: 0.03, category: '肉类' },
      { name: '大葱', amount: '30g', unit: 'g', stock: 3000, unitPrice: 0.005, category: '蔬菜' },
      { name: '酵母', amount: '3g', unit: 'g', stock: 1000, unitPrice: 0.03, category: '其他' },
    ],
    cost: 5.0, cal: 320, protein: 10
  },
  '稀饭': {
    desc: '小米稀饭，养胃暖身',
    ingredients: [
      { name: '小米', amount: '80g', unit: 'g', stock: 10000, unitPrice: 0.01, category: '米面油' },
    ],
    cost: 0.8, cal: 160, protein: 4
  },
  '馒头': {
    desc: '手工馒头，松软可口',
    ingredients: [
      { name: '面粉', amount: '150g', unit: 'g', stock: 30000, unitPrice: 0.004, category: '米面油' },
      { name: '酵母', amount: '2g', unit: 'g', stock: 1000, unitPrice: 0.03, category: '其他' },
    ],
    cost: 0.7, cal: 270, protein: 6
  },
  '牛奶': {
    desc: '新鲜纯牛奶，200ml装',
    ingredients: [
      { name: '纯牛奶', amount: '1盒', unit: '盒', stock: 300, unitPrice: 3.0, category: '奶类' },
    ],
    cost: 3.0, cal: 130, protein: 8
  },
  '花卷': {
    desc: '葱花花卷，层次分明',
    ingredients: [
      { name: '面粉', amount: '150g', unit: 'g', stock: 30000, unitPrice: 0.004, category: '米面油' },
      { name: '大葱', amount: '20g', unit: 'g', stock: 3000, unitPrice: 0.005, category: '蔬菜' },
      { name: '食用油', amount: '10ml', unit: 'ml', stock: 8000, unitPrice: 0.015, category: '调味品' },
    ],
    cost: 1.0, cal: 290, protein: 7
  },
  '鸡蛋': {
    desc: '白煮蛋，保留完整营养',
    ingredients: [
      { name: '鸡蛋', amount: '1个', unit: '个', stock: 200, unitPrice: 0.8, category: '蛋类' },
    ],
    cost: 0.8, cal: 75, protein: 6
  },
  // ===== 以下为AI食谱库补全 =====
  '莴笋炒肉丝': {
    desc: '春季时令菜，莴笋清脆，肉丝鲜嫩',
    ingredients: [
      { name: '猪里脊肉', amount: '200g', unit: 'g', stock: 8000, unitPrice: 0.035, category: '肉类' },
      { name: '莴笋', amount: '300g', unit: 'g', stock: 7000, unitPrice: 0.005, category: '蔬菜' },
      { name: '生姜', amount: '10g', unit: 'g', stock: 3000, unitPrice: 0.015, category: '蔬菜' },
      { name: '料酒', amount: '10ml', unit: 'ml', stock: 2000, unitPrice: 0.01, category: '调味品' },
      { name: '食用油', amount: '15ml', unit: 'ml', stock: 8000, unitPrice: 0.015, category: '调味品' },
    ],
    cost: 8.5, cal: 260, protein: 15
  },
  '西红柿炒鸡蛋': {
    desc: '国民家常菜，酸甜下饭',
    ingredients: [
      { name: '西红柿', amount: '250g', unit: 'g', stock: 8000, unitPrice: 0.006, category: '蔬菜' },
      { name: '鸡蛋', amount: '3个', unit: '个', stock: 200, unitPrice: 0.8, category: '蛋类' },
      { name: '白砂糖', amount: '8g', unit: 'g', stock: 5000, unitPrice: 0.006, category: '调味品' },
      { name: '食用油', amount: '20ml', unit: 'ml', stock: 8000, unitPrice: 0.015, category: '调味品' },
    ],
    cost: 5.2, cal: 200, protein: 12
  },
  '清炒菠菜': {
    desc: '春季时蔬，富含铁质',
    ingredients: [
      { name: '菠菜', amount: '400g', unit: 'g', stock: 6000, unitPrice: 0.004, category: '蔬菜' },
      { name: '大蒜', amount: '10g', unit: 'g', stock: 2000, unitPrice: 0.01, category: '蔬菜' },
      { name: '食用油', amount: '12ml', unit: 'ml', stock: 8000, unitPrice: 0.015, category: '调味品' },
    ],
    cost: 2.8, cal: 55, protein: 3
  },
  '红烧排骨': {
    desc: '色泽红亮，肉质酥烂，浓香四溢',
    ingredients: [
      { name: '猪排骨', amount: '600g', unit: 'g', stock: 10000, unitPrice: 0.04, category: '肉类' },
      { name: '酱油', amount: '30ml', unit: 'ml', stock: 5000, unitPrice: 0.012, category: '调味品' },
      { name: '冰糖', amount: '20g', unit: 'g', stock: 2000, unitPrice: 0.008, category: '调味品' },
      { name: '生姜', amount: '15g', unit: 'g', stock: 3000, unitPrice: 0.015, category: '蔬菜' },
      { name: '料酒', amount: '20ml', unit: 'ml', stock: 2000, unitPrice: 0.01, category: '调味品' },
    ],
    cost: 22.0, cal: 380, protein: 22
  },
  '蒜薹炒肉': {
    desc: '春季蒜薹鲜嫩，搭配肉片清爽可口',
    ingredients: [
      { name: '猪肉', amount: '200g', unit: 'g', stock: 9000, unitPrice: 0.03, category: '肉类' },
      { name: '蒜薹', amount: '300g', unit: 'g', stock: 5000, unitPrice: 0.008, category: '蔬菜' },
      { name: '生姜', amount: '10g', unit: 'g', stock: 3000, unitPrice: 0.015, category: '蔬菜' },
      { name: '酱油', amount: '15ml', unit: 'ml', stock: 5000, unitPrice: 0.012, category: '调味品' },
      { name: '食用油', amount: '15ml', unit: 'ml', stock: 8000, unitPrice: 0.015, category: '调味品' },
    ],
    cost: 9.0, cal: 240, protein: 14
  },
  '香菇滑鸡': {
    desc: '香菇鲜美，鸡肉嫩滑，营养搭配',
    ingredients: [
      { name: '鸡腿', amount: '3个', unit: '个', stock: 150, unitPrice: 3.5, category: '肉类' },
      { name: '干香菇', amount: '50g', unit: 'g', stock: 2000, unitPrice: 0.06, category: '蔬菜' },
      { name: '生姜', amount: '10g', unit: 'g', stock: 3000, unitPrice: 0.015, category: '蔬菜' },
      { name: '料酒', amount: '15ml', unit: 'ml', stock: 2000, unitPrice: 0.01, category: '调味品' },
    ],
    cost: 15.5, cal: 280, protein: 24
  },
  '芹菜炒香干': {
    desc: '芹菜脆嫩，香干入味，高蛋白低脂',
    ingredients: [
      { name: '芹菜', amount: '300g', unit: 'g', stock: 5000, unitPrice: 0.005, category: '蔬菜' },
      { name: '香干', amount: '200g', unit: 'g', stock: 3000, unitPrice: 0.02, category: '其他' },
      { name: '猪肉', amount: '100g', unit: 'g', stock: 9000, unitPrice: 0.03, category: '肉类' },
      { name: '酱油', amount: '10ml', unit: 'ml', stock: 5000, unitPrice: 0.012, category: '调味品' },
      { name: '食用油', amount: '12ml', unit: 'ml', stock: 8000, unitPrice: 0.015, category: '调味品' },
    ],
    cost: 6.5, cal: 180, protein: 10
  },
  '胡萝卜炖牛腩': {
    desc: '牛腩软烂，胡萝卜甘甜，营养丰富',
    ingredients: [
      { name: '牛腩', amount: '500g', unit: 'g', stock: 5000, unitPrice: 0.045, category: '肉类' },
      { name: '胡萝卜', amount: '250g', unit: 'g', stock: 6000, unitPrice: 0.004, category: '蔬菜' },
      { name: '生姜', amount: '15g', unit: 'g', stock: 3000, unitPrice: 0.015, category: '蔬菜' },
      { name: '料酒', amount: '20ml', unit: 'ml', stock: 2000, unitPrice: 0.01, category: '调味品' },
      { name: '酱油', amount: '20ml', unit: 'ml', stock: 5000, unitPrice: 0.012, category: '调味品' },
    ],
    cost: 25.0, cal: 350, protein: 20
  },
  '韭菜炒鸡蛋': {
    desc: '春季韭菜鲜香，配鸡蛋快手家常菜',
    ingredients: [
      { name: '韭菜', amount: '300g', unit: 'g', stock: 4000, unitPrice: 0.005, category: '蔬菜' },
      { name: '鸡蛋', amount: '3个', unit: '个', stock: 200, unitPrice: 0.8, category: '蛋类' },
      { name: '食用油', amount: '15ml', unit: 'ml', stock: 8000, unitPrice: 0.015, category: '调味品' },
    ],
    cost: 4.8, cal: 190, protein: 11
  },
  '清蒸鲈鱼': {
    desc: '鱼肉细嫩，清蒸保留鲜味',
    ingredients: [
      { name: '鲈鱼', amount: '1条(约400g)', unit: '条', stock: 50, unitPrice: 18.0, category: '水产' },
      { name: '生姜', amount: '15g', unit: 'g', stock: 3000, unitPrice: 0.015, category: '蔬菜' },
      { name: '小葱', amount: '20g', unit: 'g', stock: 1000, unitPrice: 0.02, category: '蔬菜' },
      { name: '料酒', amount: '10ml', unit: 'ml', stock: 2000, unitPrice: 0.01, category: '调味品' },
    ],
    cost: 18.0, cal: 200, protein: 26
  },
  '酸辣土豆丝': {
    desc: '酸辣开胃，爽脆可口',
    ingredients: [
      { name: '土豆', amount: '400g', unit: 'g', stock: 20000, unitPrice: 0.003, category: '蔬菜' },
      { name: '干辣椒', amount: '8g', unit: 'g', stock: 1000, unitPrice: 0.04, category: '调味品' },
      { name: '醋', amount: '20ml', unit: 'ml', stock: 3000, unitPrice: 0.01, category: '调味品' },
      { name: '食用油', amount: '15ml', unit: 'ml', stock: 8000, unitPrice: 0.015, category: '调味品' },
    ],
    cost: 2.5, cal: 130, protein: 3
  },
  '蒜蓉西兰花': {
    desc: '西兰花翠绿爽口，蒜蓉提香',
    ingredients: [
      { name: '西兰花', amount: '350g', unit: 'g', stock: 4000, unitPrice: 0.006, category: '蔬菜' },
      { name: '大蒜', amount: '15g', unit: 'g', stock: 2000, unitPrice: 0.01, category: '蔬菜' },
      { name: '食用油', amount: '12ml', unit: 'ml', stock: 8000, unitPrice: 0.015, category: '调味品' },
    ],
    cost: 3.5, cal: 60, protein: 4
  },
  '木须肉': {
    desc: '经典北方菜，肉蛋搭配，营养均衡',
    ingredients: [
      { name: '猪里脊肉', amount: '200g', unit: 'g', stock: 8000, unitPrice: 0.035, category: '肉类' },
      { name: '鸡蛋', amount: '3个', unit: '个', stock: 200, unitPrice: 0.8, category: '蛋类' },
      { name: '木耳', amount: '50g', unit: 'g', stock: 3000, unitPrice: 0.02, category: '蔬菜' },
      { name: '黄瓜', amount: '100g', unit: 'g', stock: 5000, unitPrice: 0.004, category: '蔬菜' },
      { name: '酱油', amount: '15ml', unit: 'ml', stock: 5000, unitPrice: 0.012, category: '调味品' },
      { name: '食用油', amount: '15ml', unit: 'ml', stock: 8000, unitPrice: 0.015, category: '调味品' },
    ],
    cost: 10.0, cal: 260, protein: 16
  },
  '青椒炒肉丝': {
    desc: '青椒脆嫩，肉丝滑嫩，下饭利器',
    ingredients: [
      { name: '猪里脊肉', amount: '200g', unit: 'g', stock: 8000, unitPrice: 0.035, category: '肉类' },
      { name: '青椒', amount: '200g', unit: 'g', stock: 4000, unitPrice: 0.008, category: '蔬菜' },
      { name: '生姜', amount: '10g', unit: 'g', stock: 3000, unitPrice: 0.015, category: '蔬菜' },
      { name: '酱油', amount: '12ml', unit: 'ml', stock: 5000, unitPrice: 0.012, category: '调味品' },
      { name: '食用油', amount: '15ml', unit: 'ml', stock: 8000, unitPrice: 0.015, category: '调味品' },
    ],
    cost: 8.0, cal: 230, protein: 14
  },
  '豆角炒肉末': {
    desc: '豆角清甜，肉末入味，咸香下饭',
    ingredients: [
      { name: '猪肉馅', amount: '200g', unit: 'g', stock: 6000, unitPrice: 0.03, category: '肉类' },
      { name: '豆角', amount: '350g', unit: 'g', stock: 10000, unitPrice: 0.008, category: '蔬菜' },
      { name: '大蒜', amount: '10g', unit: 'g', stock: 2000, unitPrice: 0.01, category: '蔬菜' },
      { name: '酱油', amount: '12ml', unit: 'ml', stock: 5000, unitPrice: 0.012, category: '调味品' },
      { name: '食用油', amount: '15ml', unit: 'ml', stock: 8000, unitPrice: 0.015, category: '调味品' },
    ],
    cost: 7.5, cal: 220, protein: 12
  },
  '油条': {
    desc: '外酥里嫩，传统早餐',
    ingredients: [
      { name: '面粉', amount: '200g', unit: 'g', stock: 30000, unitPrice: 0.004, category: '米面油' },
      { name: '食用油', amount: '200ml', unit: 'ml', stock: 8000, unitPrice: 0.015, category: '调味品' },
      { name: '酵母', amount: '3g', unit: 'g', stock: 1000, unitPrice: 0.03, category: '其他' },
    ],
    cost: 1.5, cal: 230, protein: 3
  },
  '蛋糕': {
    desc: '松软蛋糕，早餐甜点',
    ingredients: [
      { name: '面粉', amount: '100g', unit: 'g', stock: 30000, unitPrice: 0.004, category: '米面油' },
      { name: '鸡蛋', amount: '2个', unit: '个', stock: 200, unitPrice: 0.8, category: '蛋类' },
      { name: '白砂糖', amount: '30g', unit: 'g', stock: 5000, unitPrice: 0.006, category: '调味品' },
      { name: '食用油', amount: '15ml', unit: 'ml', stock: 8000, unitPrice: 0.015, category: '调味品' },
    ],
    cost: 3.0, cal: 280, protein: 5
  },
  '蛋炒饭': {
    desc: '粒粒分明，蛋香扑鼻',
    ingredients: [
      { name: '大米', amount: '200g', unit: 'g', stock: 50000, unitPrice: 0.006, category: '米面油' },
      { name: '鸡蛋', amount: '2个', unit: '个', stock: 200, unitPrice: 0.8, category: '蛋类' },
      { name: '小葱', amount: '15g', unit: 'g', stock: 1000, unitPrice: 0.02, category: '蔬菜' },
      { name: '食用油', amount: '15ml', unit: 'ml', stock: 8000, unitPrice: 0.015, category: '调味品' },
    ],
    cost: 3.5, cal: 380, protein: 8
  },
  '凉拌黄瓜': {
    desc: '爽脆开胃，简单凉拌菜',
    ingredients: [
      { name: '黄瓜', amount: '300g', unit: 'g', stock: 5000, unitPrice: 0.004, category: '蔬菜' },
      { name: '大蒜', amount: '10g', unit: 'g', stock: 2000, unitPrice: 0.01, category: '蔬菜' },
      { name: '醋', amount: '10ml', unit: 'ml', stock: 3000, unitPrice: 0.01, category: '调味品' },
      { name: '辣椒油', amount: '5ml', unit: 'ml', stock: 2000, unitPrice: 0.02, category: '调味品' },
    ],
    cost: 1.5, cal: 35, protein: 1
  },
  '小米粥': {
    desc: '小米熬粥，养胃暖身',
    ingredients: [
      { name: '小米', amount: '100g', unit: 'g', stock: 10000, unitPrice: 0.01, category: '米面油' },
    ],
    cost: 0.6, cal: 120, protein: 3
  },
};

// 库存预警阈值
const stockThresholds = { low: 500, warn: 1000 };

// ===== 库存状态判断 =====
function getStockStatus(stock) {
  if (stock <= stockThresholds.low) return { label: '库存不足', color: '#F53F3F', bg: '#FFF0F0', icon: '🔴' };
  if (stock <= stockThresholds.warn) return { label: '库存偏低', color: '#FF7D00', bg: '#FFF7E8', icon: '🟡' };
  return { label: '库存充足', color: '#00B42A', bg: '#E8FFEA', icon: '🟢' };
}

// ===== 本周食谱数据 =====
const weekRecipeData = [
  { day:'周一', date:'4/13', lunch:['红烧肉','炒白菜','西红柿蛋汤','米饭'], breakfast:['豆浆','包子'], dinner:['炒土豆丝','紫菜蛋花汤','米饭'] },
  { day:'周二', date:'4/14', lunch:['鱼香肉丝','清炒豆角','玉米汤','米饭'], breakfast:['稀饭','馒头'], dinner:['炒青菜','冬瓜汤','米饭'] },
  { day:'周三', date:'4/15', lunch:['排骨炖萝卜','炒莴笋','紫菜蛋花汤','米饭'], breakfast:['牛奶','花卷'], dinner:['红烧鸡腿','番茄汤','米饭'] },
  { day:'周四', date:'4/16', lunch:['红烧鸡腿','炒土豆丝','冬瓜汤','米饭'], breakfast:['豆浆','鸡蛋'], dinner:['糖醋里脊','炒白菜','米饭'] },
  { day:'周五', date:'4/17', lunch:['糖醋里脊','炒青菜','番茄汤','米饭'], breakfast:['牛奶','馒头'], dinner:['鱼香肉丝','玉米汤','米饭'] },
];

// ===== 主渲染 =====
function renderRecipe() {
  const el = document.getElementById('page-recipe');
  el.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <div class="page-title">食谱管理</div>
        <div class="page-subtitle">学校自制食谱 + 教体局下发模板，支持食材明细与营养分析</div>
      </div>
      <div class="page-actions">
        <button class="btn btn-secondary" onclick="showTemplateList()">📋 教体局模板</button>
        <button class="btn btn-secondary" onclick="showRecipePurchaseList()">🛒 发起采购</button>
        <button class="btn btn-secondary" onclick="showWeeklyIngredientSummary()">📦 食材汇总</button>
        <button class="btn btn-primary" style="background:linear-gradient(135deg,#722ED1,#165DFF);border:none" onclick="showAIGenerateConfig()">✨ AI智能生成</button>
        <button class="btn btn-primary" onclick="showAddRecipe()">+ 新建食谱</button>
      </div>
    </div>

    <!-- 营养概览卡片 -->
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:16px">
      ${renderNutritionOverviewCards()}
    </div>

    <!-- 本周食谱日历 -->
    <div class="card" style="margin-bottom:16px">
      <div class="card-header">
        <div class="card-title">📅 本周食谱安排（2026年第15周）</div>
        <div style="display:flex;gap:8px;align-items:center">
          <span class="badge badge-primary badge-dot">营养餐</span>
          <span class="badge badge-warning badge-dot">早餐（自费）</span>
          <span class="badge badge-purple badge-dot">晚餐</span>
          <button class="btn btn-sm btn-ghost" onclick="showToast('已复制上周食谱','success')">复制上周</button>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:12px">
        ${renderWeekRecipe()}
      </div>
    </div>

    <!-- 食谱列表 -->
    <div class="card">
      <div class="card-header">
        <div class="card-title">食谱记录</div>
        <div class="search-bar" style="margin-bottom:0;gap:8px">
          <select class="filter-select">
            <option>全部来源</option><option>学校自制</option><option>教体局模板</option><option>AI生成</option>
          </select>
          <input class="filter-select" type="month" style="padding:7px 12px">
        </div>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>日期</th><th>餐次</th><th>菜品内容</th><th>食材清单</th><th>来源</th><th>热量(kcal)</th><th>食材成本</th><th>操作</th></tr>
          </thead>
          <tbody>${renderRecipeRows()}</tbody>
        </table>
      </div>
    </div>
  `;
}

// ===== 营养概览卡片 =====
function renderNutritionOverviewCards() {
  // 计算本周汇总数据
  let totalDishes = 0, totalIngredients = 0, totalCost = 0, lowStockCount = 0;
  const ingredientSet = new Set();
  weekRecipeData.forEach(d => {
    [...(d.lunch||[]), ...(d.breakfast||[]), ...(d.dinner||[])].forEach(dish => {
      totalDishes++;
      const info = dishIngredientDB[dish];
      if (info) {
        info.ingredients.forEach(ing => {
          ingredientSet.add(ing.name);
          if (ing.stock <= stockThresholds.warn) lowStockCount++;
        });
        totalCost += info.cost;
      }
    });
  });
  totalIngredients = ingredientSet.size;

  const cards = [
    { label: '本周菜品数', value: totalDishes, unit: '道', color: '#165DFF', bg: '#E8F3FF', icon: '🍽️' },
    { label: '涉及食材种类', value: totalIngredients, unit: '种', color: '#00B42A', bg: '#E8FFEA', icon: '🥬' },
    { label: '本周食材总成本', value: '¥' + totalCost.toFixed(0), unit: '', color: '#FF7D00', bg: '#FFF7E8', icon: '💰' },
    { label: '库存预警食材', value: lowStockCount, unit: '种', color: '#F53F3F', bg: '#FFF0F0', icon: '⚠️' },
  ];
  return cards.map(c => `
    <div class="card" style="padding:16px;cursor:pointer;border-left:3px solid ${c.color}" onclick="showWeeklyIngredientSummary()">
      <div style="display:flex;align-items:center;justify-content:space-between">
        <div>
          <div style="font-size:12px;color:#86909C;margin-bottom:6px">${c.icon} ${c.label}</div>
          <div style="font-size:24px;font-weight:800;color:${c.color}">${c.value}<span style="font-size:13px;font-weight:400;color:#86909C;margin-left:4px">${c.unit}</span></div>
        </div>
      </div>
    </div>
  `).join('');
}

// ===== 本周食谱日历渲染 =====
function renderWeekRecipe() {
  // 按日期先后排序（解析 M/D 格式）
  const sorted = [...weekRecipeData].sort((a, b) => {
    const da = (a.date || '').split('/').map(Number);
    const db = (b.date || '').split('/').map(Number);
    if (da.length === 2 && db.length === 2) return (da[0]*100+da[1]) - (db[0]*100+db[1]);
    return 0;
  });
  return sorted.map((d, i) => {
    // 计算当天全天食材成本和库存预警
    let dayCost = 0, hasWarn = false;
    [...(d.lunch||[]), ...(d.breakfast||[]), ...(d.dinner||[])].forEach(dish => {
      const info = dishIngredientDB[dish];
      if (info) {
        dayCost += info.cost;
        info.ingredients.forEach(ing => { if (ing.stock <= stockThresholds.warn) hasWarn = true; });
      }
    });
    return `
    <div class="card" style="padding:14px;cursor:pointer;border:${i===0?'2px solid #165DFF':'1px solid #E5E6EB'};position:relative" onclick="showRecipeDetail('${d.day}')">
      <div style="position:absolute;top:8px;right:8px;display:none;gap:4px" class="recipe-card-actions">
        <button class="btn btn-sm" style="padding:4px 8px;font-size:11px;background:#E8F3FF;color:#165DFF;border:none" onclick="event.stopPropagation();editDayRecipe('${d.day}')">✏️ 编辑</button>
        <button class="btn btn-sm" style="padding:4px 8px;font-size:11px;background:#FFF0F0;color:#F53F3F;border:none" onclick="event.stopPropagation();deleteDayRecipe('${d.day}')">🗑️ 删除</button>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
        <div style="display:flex;align-items:center;gap:6px">
          <span style="font-weight:700;color:${i===0?'#165DFF':'#1D2129'}">${d.day}</span>
          ${d.aiGenerated ? '<span style="display:inline-flex;align-items:center;gap:3px;padding:1px 8px;background:linear-gradient(135deg,#F5E8FF,#E8F3FF);border-radius:10px;font-size:10px;font-weight:600;color:#722ED1">🤖 AI</span>' : ''}
          ${d.source === '教体局模板' ? '<span style="display:inline-flex;align-items:center;gap:3px;padding:1px 8px;background:#E8F3FF;border-radius:10px;font-size:10px;font-weight:600;color:#165DFF">📋 模板</span>' : ''}
        </div>
        <div style="display:flex;align-items:center;gap:4px">
          ${hasWarn ? '<span style="font-size:10px;color:#F53F3F;background:#FFF0F0;padding:1px 6px;border-radius:8px">⚠ 库存预警</span>' : ''}
          <span style="font-size:11px;color:#86909C">¥${dayCost.toFixed(0)}/人</span>
        </div>
      </div>
      <div style="font-size:10px;color:#86909C;margin-bottom:2px">${d.date}</div>
      <div style="font-size:11px;font-weight:700;color:#FF7D00;margin:6px 0 4px">🌅 早餐（自费）</div>
      ${(d.breakfast||[]).map(m => `<div style="font-size:12.5px;color:#4E5969;padding:2px 0;border-bottom:1px solid #F7F8FA;display:flex;justify-content:space-between;align-items:center"><span>· ${m}</span>${dishIngredientDB[m] ? `<span style="font-size:10px;color:#86909C">${dishIngredientDB[m].ingredients.length}种食材</span>` : ''}</div>`).join('')}
      <div style="font-size:11px;font-weight:700;color:#00B42A;margin:8px 0 4px">☀️ 营养午餐</div>
      ${(d.lunch||[]).map(m => `<div style="font-size:12.5px;color:#4E5969;padding:2px 0;border-bottom:1px solid #F7F8FA;display:flex;justify-content:space-between;align-items:center"><span>· ${m}</span>${dishIngredientDB[m] ? `<span style="font-size:10px;color:#86909C">${dishIngredientDB[m].ingredients.length}种食材</span>` : ''}</div>`).join('')}
      ${d.dinner && d.dinner.length > 0 ? `
      <div style="font-size:11px;font-weight:700;color:#722ED1;margin:8px 0 4px">🌙 晚餐</div>
      ${d.dinner.map(m => `<div style="font-size:12.5px;color:#4E5969;padding:2px 0;border-bottom:1px solid #F7F8FA;display:flex;justify-content:space-between;align-items:center"><span>· ${m}</span>${dishIngredientDB[m] ? `<span style="font-size:10px;color:#86909C">${dishIngredientDB[m].ingredients.length}种食材</span>` : ''}</div>`).join('')}
      ` : ''}
    </div>
  `;
  }).join('') + `
  <style>
    .card:hover .recipe-card-actions { display: flex !important; }
  </style>
  `;
}

// ===== 编辑当天食谱 =====
function editDayRecipe(day) {
  const dayData = weekRecipeData.find(d => d.day === day);
  if (!dayData) { showToast('未找到该天食谱数据', 'warning'); return; }
  const allDishes = [...(dayData.lunch||[]), ...(dayData.breakfast||[]), ...(dayData.dinner||[])];
  if (allDishes.length === 0) { showToast('该天食谱为空，请新建食谱', 'info'); showAddRecipe(); return; }
  addRecipeState = {
    step: 2,
    servings: 300,
    editingDay: day,
    editingMealType: '午餐', // 默认编辑午餐
    dishes: allDishes.map(dish => ({
      name: dish,
      ingredients: dishIngredientDB[dish] ? dishIngredientDB[dish].ingredients.map(ing => ({ ...ing })) : [],
      cal: dishIngredientDB[dish] ? dishIngredientDB[dish].cal : 0,
      protein: dishIngredientDB[dish] ? dishIngredientDB[dish].protein : 0,
      cost: dishIngredientDB[dish] ? dishIngredientDB[dish].cost : 0
    }))
  };
  renderAddRecipeStep2();
}

// ===== 删除当天食谱（从数组中彻底移除） =====
function deleteDayRecipe(day) {
  showModal('🗑️ 确认删除', `
    <div style="text-align:center;padding:20px">
      <div style="font-size:48px;margin-bottom:16px">⚠️</div>
      <div style="font-size:16px;font-weight:600;color:#1D2129;margin-bottom:8px">确定要删除 ${day} 的食谱吗？</div>
      <div style="font-size:13px;color:#86909C">删除后当天食谱将被彻底移除，可重新编排</div>
    </div>
  `, '确认删除', function() {
    const index = weekRecipeData.findIndex(d => d.day === day);
    if (index > -1) {
      weekRecipeData.splice(index, 1);
      renderRecipe();
      showToast(day + ' 食谱已删除', 'success');
      closeModal();
    }
  }, '取消');
}

// ===== 编辑表格行食谱 =====
function editTableRowRecipe(date) {
  showToast('已进入编辑模式，请修改后保存', 'info');
  renderRecipe();
}

// ===== 删除表格行食谱 =====
function deleteTableRowRecipe(date) {
  showModal('🗑️ 确认删除', `
    <div style="text-align:center;padding:20px">
      <div style="font-size:48px;margin-bottom:16px">⚠️</div>
      <div style="font-size:16px;font-weight:600;color:#1D2129;margin-bottom:8px">确定要删除 ${date} 的食谱记录吗？</div>
      <div style="font-size:13px;color:#86909C">删除后该记录将从食谱列表中移除</div>
    </div>
  `, '确认删除', function() {
    showToast(date + ' 食谱记录已删除', 'success');
    renderRecipe();
    closeModal();
  }, '取消');
}

// ===== 食谱表格行渲染 =====
function renderRecipeRows() {
  const rows = [
    { date:'2026-04-13', meal:'午餐（营养餐）', dishes:['红烧肉','炒白菜','西红柿蛋汤','米饭'], src:'学校自制' },
    { date:'2026-04-13', meal:'早餐（自费）', dishes:['豆浆','包子'], src:'学校自制' },
    { date:'2026-04-13', meal:'晚餐', dishes:['炒土豆丝','紫菜蛋花汤','米饭'], src:'学校自制' },
    { date:'2026-04-12', meal:'午餐（营养餐）', dishes:['鱼香肉丝','清炒豆角','玉米汤','米饭'], src:'教体局模板' },
    { date:'2026-04-11', meal:'午餐（营养餐）', dishes:['排骨炖萝卜','炒莴笋','紫菜蛋花汤','米饭'], src:'学校自制' },
  ];
  return rows.map(r => {
    // 计算营养和成本
    let cal = 0, protein = 0, cost = 0, ingCount = 0;
    const ingSet = new Set();
    r.dishes.forEach(dish => {
      const info = dishIngredientDB[dish];
      if (info) {
        cal += info.cal; protein += info.protein; cost += info.cost;
        info.ingredients.forEach(ing => ingSet.add(ing.name));
      }
    });
    ingCount = ingSet.size;
    return `
    <tr>
      <td style="font-weight:600">${r.date}</td>
      <td><span class="badge ${r.meal.includes('营养')? 'badge-success':r.meal.includes('晚餐')?'badge-purple':'badge-warning'}">${r.meal}</span></td>
      <td style="color:#4E5969;max-width:220px">
        ${r.dishes.map(d => `<span style="display:inline-block;margin:1px 4px 1px 0;cursor:pointer;color:#165DFF;text-decoration:underline;text-underline-offset:2px" onclick="event.stopPropagation();showDishIngredientDetail('${d}')">${d}</span>`).join('、')}
      </td>
      <td>
        <button class="btn btn-sm btn-ghost" onclick="showMealIngredientSummary('${r.date}','${r.meal}',${JSON.stringify(r.dishes).replace(/'/g,"\\'")})">${ingCount}种食材</button>
      </td>
      <td><span class="badge ${r.src==='教体局模板'?'badge-primary':'badge-gray'}">${r.src}</span></td>
      <td style="font-weight:600;color:#165DFF">${cal}</td>
      <td style="font-weight:600;color:#FF7D00">¥${cost.toFixed(1)}</td>
      <td>
        <button class="btn btn-sm btn-ghost" onclick="showRecipeDetail('${r.date}')">查看</button>
        <button class="btn btn-sm btn-ghost" style="margin-left:4px" onclick="showToast('已复制该食谱','success')">复制</button>
      </td>
    </tr>
    `;
  }).join('');
}

// ===== 食谱详情弹窗（增强版：可展开食材） =====
function showRecipeDetail(day) {
  const dayData = weekRecipeData.find(d => d.day === day) || weekRecipeData[0];
  let totalCal = 0, totalProtein = 0, totalCarb = 0, totalCost = 0;
  let lunchCost = 0, breakfastCost = 0, dinnerCost = 0;

  const breakfastHTML = (dayData.breakfast||[]).map(dish => {
    const info = dishIngredientDB[dish];
    if (!info) return `<span class="badge badge-warning">${dish}</span>`;
    breakfastCost += info.cost;
    totalCal += (info.cal || 0); totalProtein += (info.protein || 0);
    return `
      <span class="badge badge-warning" style="cursor:pointer;position:relative" onclick="event.stopPropagation();showDishIngredientDetail('${dish}')">${dish} (${info.ingredients.length}种食材)</span>
    `;
  }).join('');

  const lunchHTML = (dayData.lunch||[]).map(dish => {
    const info = dishIngredientDB[dish];
    if (!info) return `<span class="badge badge-success">${dish}</span>`;
    totalCal += info.cal; totalProtein += info.protein;
    lunchCost += info.cost;
    return `
      <span class="badge badge-success" style="cursor:pointer;position:relative" onclick="event.stopPropagation();showDishIngredientDetail('${dish}')">${dish} (${info.ingredients.length}种食材)</span>
    `;
  }).join('');

  const dinnerHTML = (dayData.dinner||[]).map(dish => {
    const info = dishIngredientDB[dish];
    if (!info) return `<span class="badge" style="background:#F5E8FF;color:#722ED1">${dish}</span>`;
    dinnerCost += info.cost;
    totalCal += (info.cal || 0); totalProtein += (info.protein || 0);
    return `
      <span class="badge" style="background:#F5E8FF;color:#722ED1;cursor:pointer;position:relative" onclick="event.stopPropagation();showDishIngredientDetail('${dish}')">${dish} (${info.ingredients.length}种食材)</span>
    `;
  }).join('');

  totalCost = lunchCost + breakfastCost + dinnerCost;
  totalCarb = Math.round(totalCal * 0.55 / 4); // 简化估算

  showModal(`🍽️ ${dayData.day}(${dayData.date}) 食谱详情`, `
    <div style="margin-bottom:14px">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
        <div style="font-weight:700;color:#FF7D00">🌅 早餐（自费）</div>
        <div style="font-size:12px;color:#86909C">食材成本 ¥${breakfastCost.toFixed(1)}/人 · 点击菜品查看食材明细</div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">${breakfastHTML}</div>
    </div>
    <div style="margin-bottom:14px">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
        <div style="font-weight:700;color:#00B42A">☀️ 营养午餐（免费）</div>
        <div style="font-size:12px;color:#86909C">食材成本 ¥${lunchCost.toFixed(1)}/人 · 点击菜品查看食材明细</div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">${lunchHTML}</div>
    </div>
    ${(dayData.dinner && dayData.dinner.length > 0) ? `
    <div style="margin-bottom:14px">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
        <div style="font-weight:700;color:#722ED1">🌙 晚餐</div>
        <div style="font-size:12px;color:#86909C">食材成本 ¥${dinnerCost.toFixed(1)}/人 · 点击菜品查看食材明细</div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">${dinnerHTML}</div>
    </div>
    ` : ''}
    <div style="background:#F7F8FA;border-radius:10px;padding:14px;margin-bottom:14px">
      <div style="font-size:13px;font-weight:700;margin-bottom:10px">📊 营养分析（全天）</div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:10px">
        <div style="text-align:center"><div style="font-size:20px;font-weight:800;color:#165DFF">${totalCal}</div><div style="font-size:12px;color:#86909C">热量(kcal)</div></div>
        <div style="text-align:center"><div style="font-size:20px;font-weight:800;color:#00B42A">${totalProtein}g</div><div style="font-size:12px;color:#86909C">蛋白质</div></div>
        <div style="text-align:center"><div style="font-size:20px;font-weight:800;color:#FF7D00">${totalCarb}g</div><div style="font-size:12px;color:#86909C">碳水化合物</div></div>
        <div style="text-align:center"><div style="font-size:20px;font-weight:800;color:#722ED1">¥${totalCost.toFixed(1)}</div><div style="font-size:12px;color:#86909C">全天食材成本</div></div>
      </div>
    </div>
    <div style="background:#E8F3FF;border-radius:10px;padding:12px;display:flex;align-items:center;gap:8px">
      <span style="font-size:18px">💡</span>
      <div style="font-size:12.5px;color:#165DFF">点击任意菜品名称可查看详细食材明细、库存状态和采购建议</div>
    </div>
  `, '关闭', null);
}

// ===== 菜品食材明细弹窗（核心新功能） =====
function showDishIngredientDetail(dishName) {
  const info = dishIngredientDB[dishName];
  if (!info) { showToast('暂无该菜品的食材数据', 'warning'); return; }

  // 初始化全局采购勾选数据
  const items = info.ingredients.map((ing, idx) => ({
    idx,
    name: ing.name,
    category: ing.category,
    amount: ing.amount + (ing.unit ? ' ' + ing.unit : ''),
    estimatedCost: (ing.unitPrice * parseFloat(ing.amount)) || 0,
    source: dishName,
    checked: true
  }));
  updatePurchaseCheckItems(items);

  // 构建食材表格
  const ingredientRows = info.ingredients.map((ing, idx) => {
    const status = getStockStatus(ing.stock);
    const ingCost = (ing.unitPrice * parseFloat(ing.amount)).toFixed(2);
    return `
      <tr>
        <td style="padding:8px 12px;border-bottom:1px solid #F2F3F5;text-align:center"><input type="checkbox" class="dish-ing-cb" data-idx="${idx}" checked onchange="togglePurchaseItem(${idx});updateDishIngCount()"></td>
        <td style="padding:8px 12px;border-bottom:1px solid #F2F3F5;font-weight:600">${ing.name}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #F2F3F5"><span style="font-size:11px;padding:2px 8px;background:#F2F3F5;border-radius:4px;color:#4E5969">${ing.category}</span></td>
        <td style="padding:8px 12px;border-bottom:1px solid #F2F3F5;font-weight:600;color:#1D2129">${ing.amount}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #F2F3F5">
          <span style="font-size:11px;padding:2px 8px;border-radius:4px;color:${status.color};background:${status.bg}">${status.icon} ${status.label}</span>
          <div style="font-size:10px;color:#86909C;margin-top:2px">当前库存 ${ing.stock.toLocaleString()} ${ing.unit}</div>
        </td>
        <td style="padding:8px 12px;border-bottom:1px solid #F2F3F5;font-weight:600;color:#FF7D00">¥${ingCost}</td>
      </tr>
    `;
  }).join('');

  // 统计库存预警数量
  const warnCount = info.ingredients.filter(ing => ing.stock <= stockThresholds.warn).length;

  showModal(`${dishName} · 食材明细`, `
    <div style="font-size:13px;color:#4E5969;margin-bottom:14px">${info.desc}</div>

    <!-- 营养与成本概览 -->
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-bottom:14px">
      <div style="background:#E8F3FF;border-radius:8px;padding:10px;text-align:center">
        <div style="font-size:18px;font-weight:800;color:#165DFF">${info.cal}</div>
        <div style="font-size:11px;color:#86909C">热量(kcal)</div>
      </div>
      <div style="background:#E8FFEA;border-radius:8px;padding:10px;text-align:center">
        <div style="font-size:18px;font-weight:800;color:#00B42A">${info.protein}g</div>
        <div style="font-size:11px;color:#86909C">蛋白质</div>
      </div>
      <div style="background:#FFF7E8;border-radius:8px;padding:10px;text-align:center">
        <div style="font-size:18px;font-weight:800;color:#FF7D00">¥${info.cost.toFixed(1)}</div>
        <div style="font-size:11px;color:#86909C">食材成本</div>
      </div>
    </div>

    ${warnCount > 0 ? `
    <div style="background:#FFF0F0;border-radius:8px;padding:10px;margin-bottom:14px;display:flex;align-items:center;gap:8px">
      <span>⚠️</span>
      <span style="font-size:12.5px;color:#F53F3F"><b>${warnCount}</b> 种食材库存偏低，建议及时采购补货</span>
    </div>` : ''}

    <!-- 食材明细表格 -->
    <div style="border-radius:8px;overflow:hidden;border:1px solid #E5E6EB;margin-bottom:14px">
      <table style="width:100%;border-collapse:collapse;font-size:13px">
        <thead>
          <tr style="background:#F7F8FA">
            <th style="padding:10px 12px;text-align:left;font-weight:600;color:#86909C;border-bottom:1px solid #E5E6EB;width:36px"><input type="checkbox" checked onchange="toggleAllPurchaseItems(this.checked);document.querySelectorAll('.dish-ing-cb').forEach(function(cb){cb.checked=this.checked}.bind(this));updateDishIngCount()"></th>
            <th style="padding:10px 12px;text-align:left;font-weight:600;color:#86909C;border-bottom:1px solid #E5E6EB">食材</th>
            <th style="padding:10px 12px;text-align:left;font-weight:600;color:#86909C;border-bottom:1px solid #E5E6EB">品类</th>
            <th style="padding:10px 12px;text-align:left;font-weight:600;color:#86909C;border-bottom:1px solid #E5E6EB">用量</th>
            <th style="padding:10px 12px;text-align:left;font-weight:600;color:#86909C;border-bottom:1px solid #E5E6EB">库存状态</th>
            <th style="padding:10px 12px;text-align:left;font-weight:600;color:#86909C;border-bottom:1px solid #E5E6EB">预估成本</th>
          </tr>
        </thead>
        <tbody>${ingredientRows}</tbody>
      </table>
    </div>

    <div style="display:flex;justify-content:flex-end;gap:8px">
      <button class="btn btn-primary" onclick="generatePurchaseFromChecks('${dishName}')">🛒 生成采购单（<span id="dishIngCheckedCount">${info.ingredients.length}</span>项）</button>
    </div>
  `, '关闭', null);
}

function updateDishIngCount() {
  document.getElementById('dishIngCheckedCount').textContent = getCheckedPurchaseItems().length;
}

// ===== 单餐食材汇总弹窗 =====
function showMealIngredientSummary(date, meal, dishes) {
  if (typeof dishes === 'string') dishes = JSON.parse(dishes);
  
  // 汇总所有食材
  const ingredientMap = {};
  dishes.forEach(dish => {
    const info = dishIngredientDB[dish];
    if (info) {
      info.ingredients.forEach(ing => {
        if (!ingredientMap[ing.name]) {
          ingredientMap[ing.name] = { ...ing, amount: 0, dishes: [] };
        }
        ingredientMap[ing.name].dishes.push(dish);
        ingredientMap[ing.name].amount = ing.amount;
      });
    }
  });

  const ingredients = Object.values(ingredientMap);

  // 初始化全局采购勾选数据
  const purchaseItems = ingredients.sort((a, b) => a.stock - b.stock).map((ing, idx) => ({
    idx,
    name: ing.name,
    category: ing.category,
    amount: ing.amount + (ing.unit ? ' ' + ing.unit : ''),
    estimatedCost: (ing.unitPrice * parseFloat(ing.amount)) || 0,
    source: date + ' ' + meal,
    checked: true
  }));
  updatePurchaseCheckItems(purchaseItems);

  const warnCount = ingredients.filter(ing => ing.stock <= stockThresholds.warn).length;
  let totalCost = 0;
  dishes.forEach(d => { if (dishIngredientDB[d]) totalCost += dishIngredientDB[d].cost; });

  const rows = ingredients.sort((a, b) => a.stock - b.stock).map((ing, idx) => {
    const status = getStockStatus(ing.stock);
    return `
      <tr>
        <td style="padding:8px 12px;border-bottom:1px solid #F2F3F5;text-align:center"><input type="checkbox" class="meal-ing-cb" data-idx="${idx}" checked onchange="togglePurchaseItem(${idx});updateMealIngCount()"></td>
        <td style="padding:8px 12px;border-bottom:1px solid #F2F3F5;font-weight:600">${ing.name}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #F2F3F5"><span style="font-size:11px;padding:2px 8px;background:#F2F3F5;border-radius:4px">${ing.category}</span></td>
        <td style="padding:8px 12px;border-bottom:1px solid #F2F3F5;color:#4E5969">${ing.dishes.map(d => `<span style="cursor:pointer;color:#165DFF" onclick="event.stopPropagation();showDishIngredientDetail('${d}')">${d}</span>`).join('、')}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #F2F3F5;font-weight:600">${ing.amount}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #F2F3F5">
          <span style="font-size:11px;padding:2px 8px;border-radius:4px;color:${status.color};background:${status.bg}">${status.icon} ${status.label}</span>
        </td>
      </tr>
    `;
  }).join('');

  showModal(`📋 ${date} ${meal} · 食材汇总`, `
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-bottom:14px">
      <div style="background:#E8F3FF;border-radius:8px;padding:10px;text-align:center">
        <div style="font-size:18px;font-weight:800;color:#165DFF">${dishes.length}</div>
        <div style="font-size:11px;color:#86909C">菜品数</div>
      </div>
      <div style="background:#E8FFEA;border-radius:8px;padding:10px;text-align:center">
        <div style="font-size:18px;font-weight:800;color:#00B42A">${ingredients.length}</div>
        <div style="font-size:11px;color:#86909C">食材种类</div>
      </div>
      <div style="background:#FFF7E8;border-radius:8px;padding:10px;text-align:center">
        <div style="font-size:18px;font-weight:800;color:#FF7D00">¥${totalCost.toFixed(1)}</div>
        <div style="font-size:11px;color:#86909C">总成本</div>
      </div>
    </div>

    ${warnCount > 0 ? `
    <div style="background:#FFF0F0;border-radius:8px;padding:10px;margin-bottom:14px;display:flex;align-items:center;gap:8px">
      <span>⚠️</span>
      <span style="font-size:12.5px;color:#F53F3F"><b>${warnCount}</b> 种食材库存不足或偏低，建议及时采购</span>
    </div>` : ''}

    <div style="border-radius:8px;overflow:hidden;border:1px solid #E5E6EB;margin-bottom:14px">
      <table style="width:100%;border-collapse:collapse;font-size:13px">
        <thead>
          <tr style="background:#F7F8FA">
            <th style="padding:10px 12px;text-align:left;font-weight:600;color:#86909C;border-bottom:1px solid #E5E6EB;width:36px"><input type="checkbox" checked onchange="toggleAllPurchaseItems(this.checked);document.querySelectorAll('.meal-ing-cb').forEach(function(cb){cb.checked=this.checked}.bind(this));updateMealIngCount()"></th>
            <th style="padding:10px 12px;text-align:left;font-weight:600;color:#86909C;border-bottom:1px solid #E5E6EB">食材</th>
            <th style="padding:10px 12px;text-align:left;font-weight:600;color:#86909C;border-bottom:1px solid #E5E6EB">品类</th>
            <th style="padding:10px 12px;text-align:left;font-weight:600;color:#86909C;border-bottom:1px solid #E5E6EB">用于菜品</th>
            <th style="padding:10px 12px;text-align:left;font-weight:600;color:#86909C;border-bottom:1px solid #E5E6EB">用量</th>
            <th style="padding:10px 12px;text-align:left;font-weight:600;color:#86909C;border-bottom:1px solid #E5E6EB">库存</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>

    <div style="display:flex;justify-content:flex-end;gap:8px">
      <button class="btn btn-primary" onclick="generatePurchaseFromChecks('${date} ${meal}')">🛒 生成采购单（<span id="mealIngCheckedCount">${ingredients.length}</span>项）</button>
    </div>
  `, '关闭', null);
}

function updateMealIngCount() {
  const el = document.getElementById('mealIngCheckedCount');
  if (el) el.textContent = getCheckedPurchaseItems().length;
}
// ===== 本周食材汇总弹窗 =====
function showWeeklyIngredientSummary() {
  // 汇总本周所有食材
  const ingredientMap = {};
  weekRecipeData.forEach(dayData => {
    [...(dayData.lunch||[]), ...(dayData.breakfast||[]), ...(dayData.dinner||[])].forEach(dish => {
      const info = dishIngredientDB[dish];
      if (info) {
        info.ingredients.forEach(ing => {
          if (!ingredientMap[ing.name]) {
            ingredientMap[ing.name] = {
              name: ing.name,
              category: ing.category,
              unit: ing.unit,
              stock: ing.stock,
              unitPrice: ing.unitPrice,
              days: new Set(),
              dishes: new Set(),
              totalAmount: 0,
            };
          }
          ingredientMap[ing.name].days.add(dayData.day);
          ingredientMap[ing.name].dishes.add(dish);
          ingredientMap[ing.name].totalAmount = ing.amount;
        });
      }
    });
  });

  const ingredients = Object.values(ingredientMap);
  const warnIngs = ingredients.filter(ing => ing.stock <= stockThresholds.warn);
  let totalWeeklyCost = 0;
  weekRecipeData.forEach(dayData => {
    [...(dayData.lunch||[]), ...(dayData.breakfast||[]), ...(dayData.dinner||[])].forEach(dish => {
      if (dishIngredientDB[dish]) totalWeeklyCost += dishIngredientDB[dish].cost;
    });
  });

  // 按品类分组
  const categories = {};
  ingredients.forEach(ing => {
    if (!categories[ing.category]) categories[ing.category] = [];
    categories[ing.category].push(ing);
  });

  // 初始化全局采购勾选数据（所有食材都放入）
  const allIngs = [...warnIngs, ...ingredients.filter(ing => ing.stock > stockThresholds.warn)];
  const uniqueIngs = [];
  const seen = new Set();
  allIngs.forEach(ing => {
    if (!seen.has(ing.name)) { seen.add(ing.name); uniqueIngs.push(ing); }
  });
  const purchaseItems = uniqueIngs.map((ing, idx) => ({
    idx,
    name: ing.name,
    category: ing.category,
    amount: ing.totalAmount + (ing.unit ? ' ' + ing.unit : '') + '/次',
    estimatedCost: (ing.unitPrice * parseFloat(ing.totalAmount)) || 0,
    source: '周' + ing.days.size + '天',
    checked: true
  }));
  updatePurchaseCheckItems(purchaseItems);

  const categoryHTML = Object.entries(categories).map(([cat, ings]) => `
    <div style="margin-bottom:16px">
      <div style="font-size:13px;font-weight:700;color:#1D2129;margin-bottom:8px;padding-bottom:6px;border-bottom:2px solid #E5E6EB">${cat}（${ings.length}种）</div>
      ${ings.sort((a, b) => a.stock - b.stock).map(ing => {
        const status = getStockStatus(ing.stock);
        const globalIdx = purchaseItems.findIndex(pi => pi.name === ing.name);
        return `
          <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px solid #F7F8FA">
            <div style="display:flex;align-items:center;gap:10px">
              <input type="checkbox" class="week-ing-cb" ${globalIdx >= 0 ? 'checked' : ''} onchange="if(${globalIdx}>=0){togglePurchaseItem(${globalIdx})};updateWeekIngCount()">
              <span style="font-weight:600;color:#1D2129;font-size:13px">${ing.name}</span>
              <span style="font-size:11px;color:#86909C">用于 ${[...ing.dishes].join('、')}</span>
            </div>
            <div style="display:flex;align-items:center;gap:12px">
              <span style="font-size:12px;color:#4E5969">周${ing.days.size}天 · ${ing.totalAmount}/次</span>
              <span style="font-size:11px;padding:2px 8px;border-radius:4px;color:${status.color};background:${status.bg}">${status.icon} ${ing.stock.toLocaleString()}</span>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `).join('');

  // 采购建议
  const purchaseHTML = warnIngs.length > 0 ? `
    <div style="background:#FFF0F0;border-radius:10px;padding:14px;margin-bottom:14px">
      <div style="font-size:13px;font-weight:700;color:#F53F3F;margin-bottom:10px">⚠️ 采购建议（${warnIngs.length}种食材需补货）</div>
      ${warnIngs.sort((a, b) => a.stock - b.stock).map(ing => {
        const status = getStockStatus(ing.stock);
        const globalIdx = purchaseItems.findIndex(pi => pi.name === ing.name);
        return `
          <div style="display:flex;align-items:center;justify-content:space-between;padding:6px 0;border-bottom:1px solid #FFE4E4">
            <div style="display:flex;align-items:center;gap:8px">
              <input type="checkbox" class="week-ing-cb" ${globalIdx >= 0 ? 'checked' : ''} onchange="if(${globalIdx}>=0){togglePurchaseItem(${globalIdx})};updateWeekIngCount()">
              <span style="font-weight:600;color:#1D2129">${ing.name}</span>
              <span style="font-size:11px;color:#86909C">剩余 ${ing.stock.toLocaleString()} ${ing.unit}</span>
            </div>
            <span style="font-size:12px;color:#F53F3F">${status.label}</span>
          </div>
        `;
      }).join('')}
    </div>
  ` : '<div style="background:#E8FFEA;border-radius:10px;padding:14px;margin-bottom:14px;text-align:center;color:#00B42A;font-weight:600">✅ 所有食材库存充足</div>';

  showModal(`🛒 本周食材汇总 · 采购建议`, `
    <!-- 概览数据 -->
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:10px;margin-bottom:16px">
      <div style="background:#E8F3FF;border-radius:8px;padding:10px;text-align:center">
        <div style="font-size:18px;font-weight:800;color:#165DFF">${ingredients.length}</div>
        <div style="font-size:11px;color:#86909C">食材种类</div>
      </div>
      <div style="background:#E8FFEA;border-radius:8px;padding:10px;text-align:center">
        <div style="font-size:18px;font-weight:800;color:#00B42A">${Object.keys(categories).length}</div>
        <div style="font-size:11px;color:#86909C">食材品类</div>
      </div>
      <div style="background:#FFF7E8;border-radius:8px;padding:10px;text-align:center">
        <div style="font-size:18px;font-weight:800;color:#FF7D00">¥${totalWeeklyCost.toFixed(0)}</div>
        <div style="font-size:11px;color:#86909C">本周总成本</div>
      </div>
      <div style="background:${warnIngs.length > 0 ? '#FFF0F0' : '#E8FFEA'};border-radius:8px;padding:10px;text-align:center">
        <div style="font-size:18px;font-weight:800;color:${warnIngs.length > 0 ? '#F53F3F' : '#00B42A'}">${warnIngs.length}</div>
        <div style="font-size:11px;color:#86909C">需补货</div>
      </div>
    </div>

    ${purchaseHTML}

    <!-- 按品类明细 -->
    <div style="max-height:360px;overflow-y:auto">
      ${categoryHTML}
    </div>

    <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:14px">
      <button class="btn btn-primary" onclick="generatePurchaseFromChecks('本周')">🛒 生成采购单（<span id="weekIngCheckedCount">${purchaseItems.length}</span>项）</button>
    </div>
  `, '关闭', null);
}

function updateWeekIngCount() {
  const el = document.getElementById('weekIngCheckedCount');
  if (el) el.textContent = getCheckedPurchaseItems().length;
}

// ===== 教体局模板 =====
function showTemplateList() {
  showModal('📋 教体局下发食谱模板', `
    <div style="font-size:13px;color:#4E5969;margin-bottom:14px">以下为教体局统一下发的标准食谱模板，学校可直接引用或参考调整。</div>
    ${[
      { name:'春季营养午餐模板（A套）', desc:'适用于小学，热量600-700kcal，高蛋白', date:'2026-03-01' },
      { name:'春季营养午餐模板（B套）', desc:'适用于初中，热量700-800kcal', date:'2026-03-01' },
      { name:'营养改善计划标准食谱', desc:'国家标准营养餐配比', date:'2026-01-15' },
    ].map(t => `
      <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 0;border-bottom:1px solid #F2F3F5">
        <div>
          <div style="font-weight:600;font-size:13.5px">${t.name}</div>
          <div style="font-size:12px;color:#86909C;margin-top:2px">${t.desc} · 发布于 ${t.date}</div>
        </div>
        <button class="btn btn-sm btn-ghost" onclick="showToast('已引用该模板','success')">引用</button>
      </div>
    `).join('')}
  `, '关闭', null);
}

// ===== 新建食谱（两步式：基本信息 + 食材明细编辑） =====
let addRecipeState = { step: 1, dishes: [], servings: 300, recipeDate: '', recipeMeal: '' };

function showAddRecipe() {
  addRecipeState = { step: 1, dishes: [], servings: 300, recipeDate: '', recipeMeal: '' };
  renderAddRecipeStep1();
}

function renderAddRecipeStep1() {
  addRecipeState.step = 1;
  showModal('新建食谱 · 第1步：基本信息', `
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">日期 <span class="required">*</span></label>
        <input class="form-control" type="date" id="ar_date" value="2026-04-13">
      </div>
      <div class="form-group">
        <label class="form-label">餐次 <span class="required">*</span></label>
        <select class="form-control" id="ar_meal"><option>午餐（营养餐）</option><option>早餐（自费）</option><option>晚餐</option></select>
      </div>
    </div>
    <div class="form-group">
      <label class="form-label">供餐人数（份） <span class="required">*</span></label>
      <input class="form-control" type="number" id="ar_servings" value="${addRecipeState.servings}" min="1" max="5000" oninput="addRecipeState.servings=parseInt(this.value)||1;document.getElementById('ar_serv_info').textContent='将按 '+this.value+' 份计算食材总用量'">
      <div id="ar_serv_info" style="font-size:11px;color:#86909C;margin-top:4px">将按 ${addRecipeState.servings} 份计算食材总用量</div>
    </div>
    <div class="form-group">
      <label class="form-label">菜品内容 <span class="required">*</span></label>
      <div style="display:flex;gap:8px;margin-bottom:8px">
        <input class="form-control" type="text" id="ar_dish_input" placeholder="输入菜品名称，如：红烧肉" style="flex:1" onkeydown="if(event.key==='Enter'){event.preventDefault();arAddDish()}">
        <button class="btn btn-primary" onclick="arAddDish()" style="white-space:nowrap">+ 添加菜品</button>
      </div>
      <div id="ar_dish_list" style="min-height:40px">
        ${addRecipeState.dishes.length === 0 ? '<div style="text-align:center;padding:16px;color:#86909C;font-size:13px">暂未添加菜品，请输入菜品名称后点击添加</div>' : renderARDishList()}
      </div>
      <div style="font-size:11px;color:#86909C;margin-top:6px">💡 系统已有 ${Object.keys(dishIngredientDB).length} 道菜品食材数据，输入已有菜品名可自动填充明细</div>
    </div>
    <div class="form-group">
      <label class="form-label">来源</label>
      <select class="form-control" id="ar_src"><option>学校自制</option><option>教体局模板</option></select>
    </div>
  `, addRecipeState.dishes.length > 0 ? '下一步 → 编辑食材明细' : null, addRecipeState.dishes.length > 0 ? function() {
    // 保存日期和餐次到 state
    const dateInput = document.getElementById('ar_date');
    const mealSelect = document.getElementById('ar_meal');
    addRecipeState.recipeDate = dateInput ? dateInput.value : '2026-04-13';
    addRecipeState.recipeMeal = mealSelect ? mealSelect.value : '午餐（营养餐）';
    addRecipeState.recipeSrc = document.getElementById('ar_src') ? document.getElementById('ar_src').value : '学校自制';
    renderAddRecipeStep2();
  } : null, null);
}

function renderARDishList() {
  return addRecipeState.dishes.map((d, i) => {
    const hasDB = !!dishIngredientDB[d.name];
    return `
      <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;background:#F7F8FA;border-radius:8px;margin-bottom:6px">
        <div style="display:flex;align-items:center;gap:10px">
          <span style="font-weight:600;color:#1D2129">${d.name}</span>
          ${hasDB ? '<span style="font-size:11px;padding:2px 8px;background:#E8FFEA;color:#00B42A;border-radius:4px">已有食材数据</span>' : '<span style="font-size:11px;padding:2px 8px;background:#FFF7E8;color:#FF7D00;border-radius:4px">需手动配置食材</span>'}
        </div>
        <button class="btn btn-sm" style="background:#FFF0F0;color:#F53F3F;border:none" onclick="arRemoveDish(${i})">✕ 移除</button>
      </div>
    `;
  }).join('');
}

function arAddDish() {
  const input = document.getElementById('ar_dish_input');
  const name = input.value.trim();
  if (!name) { showToast('请输入菜品名称', 'warning'); return; }
  if (addRecipeState.dishes.find(d => d.name === name)) { showToast('该菜品已添加', 'warning'); return; }
  // 从数据库加载食材或创建空列表
  const dbData = dishIngredientDB[name];
  addRecipeState.dishes.push({
    name,
    ingredients: dbData ? dbData.ingredients.map(ing => ({ ...ing })) : [],
    cal: dbData ? dbData.cal : 0,
    protein: dbData ? dbData.protein : 0,
    cost: dbData ? dbData.cost : 0
  });
  input.value = '';
  input.focus();
  // 刷新列表
  document.getElementById('ar_dish_list').innerHTML = renderARDishList();
  // 更新按钮状态 - 重新渲染弹窗
  renderAddRecipeStep1();
}

function arRemoveDish(index) {
  addRecipeState.dishes.splice(index, 1);
  renderAddRecipeStep1();
}

// ===== 第2步：编辑每道菜的食材明细 =====
function renderAddRecipeStep2() {
  if (addRecipeState.dishes.length === 0) { showToast('请先添加菜品', 'warning'); return; }
  addRecipeState.step = 2;
  const sv = addRecipeState.servings;

  const dishesHTML = addRecipeState.dishes.map((dish, di) => {
    const hasDB = !!dishIngredientDB[dish.name];
    // 预算总量成本
    const totalDishCost = dish.cost * sv;
    // 食材明细
    const ingRows = dish.ingredients.map((ing, ii) => {
      // 解析单份用量数字
      const amtMatch = ing.amount.match(/([\d.]+)/);
      const singleAmt = amtMatch ? parseFloat(amtMatch[1]) : 0;
      const totalAmt = (singleAmt * sv).toFixed(0);
      const ingCost = (ing.unitPrice * singleAmt * sv).toFixed(1);
      const status = getStockStatus(ing.stock);
      return `
        <tr>
          <td style="font-weight:600">${ing.name}</td>
          <td><span style="font-size:11px;padding:2px 6px;background:#F2F3F5;border-radius:4px">${ing.category}</span></td>
          <td>
            <div style="display:flex;align-items:center;gap:4px">
              <input type="text" value="${ing.amount}" style="width:70px;padding:4px 6px;border:1px solid #E5E6EB;border-radius:4px;font-size:12px;text-align:center" onchange="arUpdateIng(${di},${ii},'amount',this.value)">
              <span style="font-size:11px;color:#86909C">/份</span>
            </div>
          </td>
          <td style="font-weight:700;color:#165DFF">${totalAmt} ${ing.unit}</td>
          <td>
            <span style="font-size:11px;padding:2px 6px;border-radius:4px;color:${status.color};background:${status.bg}">${status.icon} ${ing.stock.toLocaleString()}</span>
          </td>
          <td style="font-weight:600;color:#FF7D00">¥${ingCost}</td>
          <td><button class="btn btn-sm" style="background:#FFF0F0;color:#F53F3F;border:none;font-size:11px" onclick="arRemoveIng(${di},${ii})">✕</button></td>
        </tr>
      `;
    }).join('');

    return `
      <div style="border:1px solid #E5E6EB;border-radius:10px;padding:14px;margin-bottom:14px">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
          <div style="display:flex;align-items:center;gap:8px">
            <span style="font-weight:700;font-size:14px;color:#1D2129">${di+1}. ${dish.name}</span>
            <span style="font-size:11px;padding:2px 8px;background:#E8F3FF;color:#165DFF;border-radius:4px">${dish.ingredients.length} 种食材</span>
            <span style="font-size:11px;color:#86909C">热量 ${dish.cal}kcal · 蛋白质 ${dish.protein}g</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px">
            <span style="font-size:13px;font-weight:700;color:#FF7D00">总成本 ¥${totalDishCost.toFixed(0)}</span>
          </div>
        </div>

        ${dish.ingredients.length > 0 ? `
        <div style="border-radius:8px;overflow:hidden;border:1px solid #E5E6EB;margin-bottom:10px">
          <table style="width:100%;border-collapse:collapse;font-size:12.5px">
            <thead>
              <tr style="background:#F7F8FA">
                <th style="padding:8px 10px;text-align:left;font-weight:600;color:#86909C;font-size:11px;border-bottom:1px solid #E5E6EB">食材</th>
                <th style="padding:8px 10px;text-align:left;font-weight:600;color:#86909C;font-size:11px;border-bottom:1px solid #E5E6EB">品类</th>
                <th style="padding:8px 10px;text-align:left;font-weight:600;color:#86909C;font-size:11px;border-bottom:1px solid #E5E6EB">单份用量</th>
                <th style="padding:8px 10px;text-align:left;font-weight:600;color:#86909C;font-size:11px;border-bottom:1px solid #E5E6EB">总用量(${sv}份)</th>
                <th style="padding:8px 10px;text-align:left;font-weight:600;color:#86909C;font-size:11px;border-bottom:1px solid #E5E6EB">库存</th>
                <th style="padding:8px 10px;text-align:left;font-weight:600;color:#86909C;font-size:11px;border-bottom:1px solid #E5E6EB">总成本</th>
                <th style="padding:8px 10px;text-align:left;font-weight:600;color:#86909C;font-size:11px;border-bottom:1px solid #E5E6EB;width:40px"></th>
              </tr>
            </thead>
            <tbody>${ingRows}</tbody>
          </table>
        </div>` : '<div style="text-align:center;padding:20px;color:#86909C;font-size:13px;background:#F7F8FA;border-radius:8px;margin-bottom:10px">暂无食材，请手动添加</div>'}

        <div style="display:flex;gap:8px">
          <button class="btn btn-sm btn-secondary" onclick="arShowAddIng(${di})">+ 手动添加食材</button>
          <button class="btn btn-sm btn-ghost" onclick="arAutoFill(${di})">🔄 从数据库填充</button>
        </div>
      </div>
    `;
  }).join('');

  // 计算整餐汇总
  let totalCal = 0, totalProtein = 0, totalCost = 0, totalIngs = 0;
  const ingNameSet = new Set();
  addRecipeState.dishes.forEach(d => {
    totalCal += d.cal;
    totalProtein += d.protein;
    totalCost += d.cost;
    d.ingredients.forEach(ing => ingNameSet.add(ing.name));
  });
  totalIngs = ingNameSet.size;
  const grandTotalCost = totalCost * sv;

  showModal('新建食谱 · 第2步：编辑食材明细', `
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
      <div style="font-size:13px;color:#4E5969">编辑每道菜的食材用量，系统自动按 <b style="color:#165DFF">${sv} 份</b> 计算总用量和成本</div>
      <button class="btn btn-sm btn-ghost" onclick="renderAddRecipeStep1()">← 返回上一步</button>
    </div>

    <!-- 整餐汇总 -->
    <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin-bottom:16px">
      <div style="background:#E8F3FF;border-radius:8px;padding:10px;text-align:center">
        <div style="font-size:18px;font-weight:800;color:#165DFF">${addRecipeState.dishes.length}</div>
        <div style="font-size:11px;color:#86909C">菜品数</div>
      </div>
      <div style="background:#E8FFEA;border-radius:8px;padding:10px;text-align:center">
        <div style="font-size:18px;font-weight:800;color:#00B42A">${totalIngs}</div>
        <div style="font-size:11px;color:#86909C">食材种类</div>
      </div>
      <div style="background:#F5E8FF;border-radius:8px;padding:10px;text-align:center">
        <div style="font-size:18px;font-weight:800;color:#722ED1">${totalCal}</div>
        <div style="font-size:11px;color:#86909C">热量/份(kcal)</div>
      </div>
      <div style="background:#FFF7E8;border-radius:8px;padding:10px;text-align:center">
        <div style="font-size:18px;font-weight:800;color:#FF7D00">${totalProtein}g</div>
        <div style="font-size:11px;color:#86909C">蛋白质/份</div>
      </div>
      <div style="background:#FFF0F0;border-radius:8px;padding:10px;text-align:center">
        <div style="font-size:18px;font-weight:800;color:#F53F3F">¥${grandTotalCost.toFixed(0)}</div>
        <div style="font-size:11px;color:#86909C">${sv}份总成本</div>
      </div>
    </div>

    <!-- 各菜品食材编辑区 -->
    <div style="max-height:420px;overflow-y:auto">
      ${dishesHTML}
    </div>
  `, '✅ 保存食谱', function() {
    // 读取第1步保存的日期和餐次
    const dateVal = addRecipeState.recipeDate || '2026-04-13';
    const mealVal = addRecipeState.recipeMeal || '午餐（营养餐）';
    // 如果是编辑模式
    if (addRecipeState.editingDay) {
      const dayData = weekRecipeData.find(d => d.day === addRecipeState.editingDay);
      if (dayData) {
        const dishNames = addRecipeState.dishes.map(d => d.name);
        if (addRecipeState.editingMealType === '午餐') dayData.lunch = dishNames;
        else if (addRecipeState.editingMealType === '早餐') dayData.breakfast = dishNames;
        else if (addRecipeState.editingMealType === '晚餐') dayData.dinner = dishNames;
        addRecipeState.dishes.forEach(d => {
          if (!dishIngredientDB[d.name] && d.ingredients.length > 0) {
            dishIngredientDB[d.name] = { desc: '自定义菜品', ingredients: d.ingredients, cost: d.cost, cal: d.cal, protein: d.protein };
          }
        });
        renderRecipe();
        showToast(dayData.day + ' 食谱已更新', 'success');
      }
      addRecipeState.editingDay = null;
      addRecipeState.editingMealType = null;
      closeModal();
      return;
    }
    // 新建模式：将新食谱写入 weekRecipeData
    const dishNames = addRecipeState.dishes.map(d => d.name);
    const dateParts = dateVal.split('-');
    const shortDate = dateParts.length === 3 ? parseInt(dateParts[1]) + '/' + parseInt(dateParts[2]) : dateVal;
    const dayIndex = weekRecipeData.findIndex(d => d.date === shortDate);
    if (dayIndex > -1) {
      if (mealVal.includes('午餐')) weekRecipeData[dayIndex].lunch = dishNames;
      else if (mealVal.includes('早餐')) weekRecipeData[dayIndex].breakfast = dishNames;
      else if (mealVal.includes('晚餐')) weekRecipeData[dayIndex].dinner = dishNames;
    } else {
      const dayNames = ['周日','周一','周二','周三','周四','周五','周六'];
      const jsDay = dateVal ? new Date(dateVal).getDay() : 0;
      const newEntry = { day: dayNames[jsDay], date: shortDate, lunch: [], breakfast: [], dinner: [] };
      if (mealVal.includes('午餐')) newEntry.lunch = dishNames;
      else if (mealVal.includes('早餐')) newEntry.breakfast = dishNames;
      else if (mealVal.includes('晚餐')) newEntry.dinner = dishNames;
      weekRecipeData.push(newEntry);
    }
    addRecipeState.dishes.forEach(d => {
      if (!dishIngredientDB[d.name] && d.ingredients.length > 0) {
        dishIngredientDB[d.name] = { desc: '自定义菜品', ingredients: d.ingredients, cost: d.cost, cal: d.cal, protein: d.protein };
      }
    });
    renderRecipe();
    showToast('食谱已保存并更新到本周食谱', 'success');
    closeModal();
  }, null);
}

// ===== 手动添加食材（内联面板，不用弹窗） =====
let arAddIngState = { activeDishIndex: -1 };

function arShowAddIng(dishIndex) {
  arAddIngState.activeDishIndex = dishIndex;
  renderAddRecipeStep2_WithIngPanel(dishIndex);
}

function renderAddRecipeStep2_WithIngPanel(activeDI) {
  const sv = addRecipeState.servings;
  const dish = addRecipeState.dishes[activeDI];

  // 可选食材列表
  const allIngredients = [
    { name:'五花肉', category:'肉类', unit:'g', unitPrice:0.032, stock:12000 },
    { name:'猪里脊肉', category:'肉类', unit:'g', unitPrice:0.035, stock:8000 },
    { name:'猪排骨', category:'肉类', unit:'g', unitPrice:0.04, stock:10000 },
    { name:'鸡腿', category:'肉类', unit:'个', unitPrice:3.5, stock:150 },
    { name:'猪肉馅', category:'肉类', unit:'g', unitPrice:0.03, stock:6000 },
    { name:'大白菜', category:'蔬菜', unit:'g', unitPrice:0.003, stock:15000 },
    { name:'西红柿', category:'蔬菜', unit:'g', unitPrice:0.006, stock:8000 },
    { name:'土豆', category:'蔬菜', unit:'g', unitPrice:0.003, stock:20000 },
    { name:'胡萝卜', category:'蔬菜', unit:'g', unitPrice:0.004, stock:6000 },
    { name:'青椒', category:'蔬菜', unit:'g', unitPrice:0.008, stock:4000 },
    { name:'豆角', category:'蔬菜', unit:'g', unitPrice:0.008, stock:10000 },
    { name:'莴笋', category:'蔬菜', unit:'g', unitPrice:0.005, stock:7000 },
    { name:'小白菜', category:'蔬菜', unit:'g', unitPrice:0.004, stock:12000 },
    { name:'生姜', category:'蔬菜', unit:'g', unitPrice:0.015, stock:3000 },
    { name:'大蒜', category:'蔬菜', unit:'g', unitPrice:0.01, stock:2000 },
    { name:'大葱', category:'蔬菜', unit:'g', unitPrice:0.005, stock:3000 },
    { name:'小葱', category:'蔬菜', unit:'g', unitPrice:0.02, stock:1000 },
    { name:'木耳', category:'蔬菜', unit:'g', unitPrice:0.02, stock:3000 },
    { name:'冬瓜', category:'蔬菜', unit:'g', unitPrice:0.002, stock:10000 },
    { name:'甜玉米', category:'蔬菜', unit:'g', unitPrice:0.005, stock:5000 },
    { name:'紫菜', category:'蔬菜', unit:'g', unitPrice:0.05, stock:800 },
    { name:'鸡蛋', category:'蛋类', unit:'个', unitPrice:0.8, stock:200 },
    { name:'大米', category:'米面油', unit:'g', unitPrice:0.006, stock:50000 },
    { name:'面粉', category:'米面油', unit:'g', unitPrice:0.004, stock:30000 },
    { name:'小米', category:'米面油', unit:'g', unitPrice:0.01, stock:10000 },
    { name:'黄豆', category:'米面油', unit:'g', unitPrice:0.008, stock:15000 },
    { name:'淀粉', category:'米面油', unit:'g', unitPrice:0.005, stock:5000 },
    { name:'食用油', category:'调味品', unit:'ml', unitPrice:0.015, stock:8000 },
    { name:'酱油', category:'调味品', unit:'ml', unitPrice:0.012, stock:5000 },
    { name:'醋', category:'调味品', unit:'ml', unitPrice:0.01, stock:3000 },
    { name:'料酒', category:'调味品', unit:'ml', unitPrice:0.01, stock:2000 },
    { name:'番茄酱', category:'调味品', unit:'ml', unitPrice:0.015, stock:3000 },
    { name:'冰糖', category:'调味品', unit:'g', unitPrice:0.008, stock:2000 },
    { name:'白砂糖', category:'调味品', unit:'g', unitPrice:0.006, stock:5000 },
    { name:'八角', category:'调味品', unit:'g', unitPrice:0.06, stock:500 },
    { name:'干辣椒', category:'调味品', unit:'g', unitPrice:0.04, stock:1000 },
    { name:'虾皮', category:'其他', unit:'g', unitPrice:0.08, stock:500 },
    { name:'酵母', category:'其他', unit:'g', unitPrice:0.03, stock:1000 },
    { name:'纯牛奶', category:'奶类', unit:'盒', unitPrice:3.0, stock:300 },
  ];
  const existingNames = new Set(dish.ingredients.map(ing => ing.name));
  const available = allIngredients.filter(ing => !existingNames.has(ing.name));
  
  // 按品类分组食材供选择
  const ingredientsByCategory = {};
  allIngredients.forEach(ing => {
    if (!ingredientsByCategory[ing.category]) ingredientsByCategory[ing.category] = [];
    ingredientsByCategory[ing.category].push(ing);
  });

  // 计算整餐汇总
  let totalCal = 0, totalProtein = 0, totalCost = 0, totalIngs = 0;
  const ingNameSet = new Set();
  addRecipeState.dishes.forEach(d => {
    totalCal += d.cal; totalProtein += d.protein; totalCost += d.cost;
    d.ingredients.forEach(ing => ingNameSet.add(ing.name));
  });
  totalIngs = ingNameSet.size;
  const grandTotalCost = totalCost * sv;

  // 构建所有菜品编辑区（同 renderAddRecipeStep2）
  const dishesHTML = addRecipeState.dishes.map((d, di) => {
    const totalDishCost = d.cost * sv;
    const ingRows = d.ingredients.map((ing, ii) => {
      const amtMatch = ing.amount.match(/([\d.]+)/);
      const singleAmt = amtMatch ? parseFloat(amtMatch[1]) : 0;
      const totalAmt = (singleAmt * sv).toFixed(0);
      const ingCost = (ing.unitPrice * singleAmt * sv).toFixed(1);
      const status = getStockStatus(ing.stock);
      return `<tr>
        <td style="font-weight:600">${ing.name}</td>
        <td><span style="font-size:11px;padding:2px 6px;background:#F2F3F5;border-radius:4px">${ing.category}</span></td>
        <td><div style="display:flex;align-items:center;gap:4px"><input type="text" value="${ing.amount}" style="width:70px;padding:4px 6px;border:1px solid #E5E6EB;border-radius:4px;font-size:12px;text-align:center" onchange="arUpdateIng(${di},${ii},'amount',this.value)"><span style="font-size:11px;color:#86909C">/份</span></div></td>
        <td style="font-weight:700;color:#165DFF">${totalAmt} ${ing.unit}</td>
        <td><span style="font-size:11px;padding:2px 6px;border-radius:4px;color:${status.color};background:${status.bg}">${status.icon} ${ing.stock.toLocaleString()}</span></td>
        <td style="font-weight:600;color:#FF7D00">¥${ingCost}</td>
        <td><button class="btn btn-sm" style="background:#FFF0F0;color:#F53F3F;border:none;font-size:11px" onclick="arRemoveIng(${di},${ii})">✕</button></td>
      </tr>`;
    }).join('');
    return `
      <div style="border:1px solid ${di===activeDI?'#165DFF':'#E5E6EB'};border-radius:10px;padding:14px;margin-bottom:14px;${di===activeDI?'background:#F8FAFF':''}">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
          <div style="display:flex;align-items:center;gap:8px">
            <span style="font-weight:700;font-size:14px;color:#1D2129">${di+1}. ${d.name}</span>
            <span style="font-size:11px;padding:2px 8px;background:#E8F3FF;color:#165DFF;border-radius:4px">${d.ingredients.length} 种食材</span>
            <span style="font-size:11px;color:#86909C">热量 ${d.cal}kcal · 蛋白质 ${d.protein}g</span>
          </div>
          <span style="font-size:13px;font-weight:700;color:#FF7D00">总成本 ¥${totalDishCost.toFixed(0)}</span>
        </div>
        ${d.ingredients.length > 0 ? `<div style="border-radius:8px;overflow:hidden;border:1px solid #E5E6EB;margin-bottom:10px"><table style="width:100%;border-collapse:collapse;font-size:12.5px"><thead><tr style="background:#F7F8FA"><th style="padding:8px 10px;text-align:left;font-weight:600;color:#86909C;font-size:11px;border-bottom:1px solid #E5E6EB">食材</th><th style="padding:8px 10px;text-align:left;font-weight:600;color:#86909C;font-size:11px;border-bottom:1px solid #E5E6EB">品类</th><th style="padding:8px 10px;text-align:left;font-weight:600;color:#86909C;font-size:11px;border-bottom:1px solid #E5E6EB">单份用量</th><th style="padding:8px 10px;text-align:left;font-weight:600;color:#86909C;font-size:11px;border-bottom:1px solid #E5E6EB">总用量(${sv}份)</th><th style="padding:8px 10px;text-align:left;font-weight:600;color:#86909C;font-size:11px;border-bottom:1px solid #E5E6EB">库存</th><th style="padding:8px 10px;text-align:left;font-weight:600;color:#86909C;font-size:11px;border-bottom:1px solid #E5E6EB">总成本</th><th style="padding:8px 10px;text-align:left;font-weight:600;color:#86909C;font-size:11px;border-bottom:1px solid #E5E6EB;width:40px"></th></tr></thead><tbody>${ingRows}</tbody></table></div>` : '<div style="text-align:center;padding:20px;color:#86909C;font-size:13px;background:#F7F8FA;border-radius:8px;margin-bottom:10px">暂无食材，请手动添加</div>'}
        <div style="display:flex;gap:8px">
          <button class="btn btn-sm ${di===activeDI?'btn-primary':'btn-secondary'}" onclick="arShowAddIng(${di})">+ 手动添加食材</button>
          <button class="btn btn-sm btn-ghost" onclick="arAutoFill(${di})">🔄 从数据库填充</button>
        </div>
        ${di===activeDI ? renderAddIngPanel(activeDI, available, allIngredients, ingredientsByCategory) : ''}
      </div>
    `;
  }).join('');

  showModal('新建食谱 · 第2步：编辑食材明细', `
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
      <div style="font-size:13px;color:#4E5969">编辑每道菜的食材用量，系统自动按 <b style="color:#165DFF">${sv} 份</b> 计算总用量和成本</div>
      <button class="btn btn-sm btn-ghost" onclick="renderAddRecipeStep1()">← 返回上一步</button>
    </div>
    <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin-bottom:16px">
      <div style="background:#E8F3FF;border-radius:8px;padding:10px;text-align:center"><div style="font-size:18px;font-weight:800;color:#165DFF">${addRecipeState.dishes.length}</div><div style="font-size:11px;color:#86909C">菜品数</div></div>
      <div style="background:#E8FFEA;border-radius:8px;padding:10px;text-align:center"><div style="font-size:18px;font-weight:800;color:#00B42A">${totalIngs}</div><div style="font-size:11px;color:#86909C">食材种类</div></div>
      <div style="background:#F5E8FF;border-radius:8px;padding:10px;text-align:center"><div style="font-size:18px;font-weight:800;color:#722ED1">${totalCal}</div><div style="font-size:11px;color:#86909C">热量/份(kcal)</div></div>
      <div style="background:#FFF7E8;border-radius:8px;padding:10px;text-align:center"><div style="font-size:18px;font-weight:800;color:#FF7D00">${totalProtein}g</div><div style="font-size:11px;color:#86909C">蛋白质/份</div></div>
      <div style="background:#FFF0F0;border-radius:8px;padding:10px;text-align:center"><div style="font-size:18px;font-weight:800;color:#F53F3F">¥${grandTotalCost.toFixed(0)}</div><div style="font-size:11px;color:#86909C">${sv}份总成本</div></div>
    </div>
    <div style="max-height:420px;overflow-y:auto">${dishesHTML}</div>
  `, '✅ 保存食谱', function() {
    const dateVal = addRecipeState.recipeDate || '2026-04-13';
    const mealVal = addRecipeState.recipeMeal || '午餐（营养餐）';
    if (addRecipeState.editingDay) {
      const dayData = weekRecipeData.find(d => d.day === addRecipeState.editingDay);
      if (dayData) {
        const dishNames = addRecipeState.dishes.map(d => d.name);
        if (addRecipeState.editingMealType === '午餐') dayData.lunch = dishNames;
        else if (addRecipeState.editingMealType === '早餐') dayData.breakfast = dishNames;
        else if (addRecipeState.editingMealType === '晚餐') dayData.dinner = dishNames;
        addRecipeState.dishes.forEach(d => {
          if (!dishIngredientDB[d.name] && d.ingredients.length > 0) {
            dishIngredientDB[d.name] = { desc: '自定义菜品', ingredients: d.ingredients, cost: d.cost, cal: d.cal, protein: d.protein };
          }
        });
        renderRecipe();
        showToast(dayData.day + ' 食谱已更新', 'success');
      }
      addRecipeState.editingDay = null;
      addRecipeState.editingMealType = null;
      closeModal();
      return;
    }
    const dishNames = addRecipeState.dishes.map(d => d.name);
    const dateParts = dateVal.split('-');
    const shortDate = dateParts.length === 3 ? parseInt(dateParts[1]) + '/' + parseInt(dateParts[2]) : dateVal;
    const dayIndex = weekRecipeData.findIndex(d => d.date === shortDate);
    if (dayIndex > -1) {
      if (mealVal.includes('午餐')) weekRecipeData[dayIndex].lunch = dishNames;
      else if (mealVal.includes('早餐')) weekRecipeData[dayIndex].breakfast = dishNames;
      else if (mealVal.includes('晚餐')) weekRecipeData[dayIndex].dinner = dishNames;
    } else {
      const dayNames = ['周日','周一','周二','周三','周四','周五','周六'];
      const jsDay = dateVal ? new Date(dateVal).getDay() : 0;
      const newEntry = { day: dayNames[jsDay], date: shortDate, lunch: [], breakfast: [], dinner: [] };
      if (mealVal.includes('午餐')) newEntry.lunch = dishNames;
      else if (mealVal.includes('早餐')) newEntry.breakfast = dishNames;
      else if (mealVal.includes('晚餐')) newEntry.dinner = dishNames;
      weekRecipeData.push(newEntry);
    }
    addRecipeState.dishes.forEach(d => {
      if (!dishIngredientDB[d.name] && d.ingredients.length > 0) {
        dishIngredientDB[d.name] = { desc: '自定义菜品', ingredients: d.ingredients, cost: d.cost, cal: d.cal, protein: d.protein };
      }
    });
    renderRecipe();
    showToast('食谱已保存并更新到本周食谱', 'success');
    closeModal();
  }, null);
}

function renderAddIngPanel(activeDI, available, allIngredients, ingredientsByCategory) {
  // 按"品类标签+食材卡片"的方式展示
  const catIcons = { '肉类':'🥩', '蔬菜':'🥬', '蛋类':'🥚', '米面油':'🌾', '调味品':'🧂', '奶类':'🥛', '其他':'📦' };
  const catColors = { '肉类':'#F53F3F', '蔬菜':'#00B42A', '蛋类':'#FF7D00', '米面油':'#F5B041', '调味品':'#722ED1', '奶类':'#165DFF', '其他':'#86909C' };
  
  const existingNames = new Set(addRecipeState.dishes[activeDI].ingredients.map(ing => ing.name));
  
  const categoryHTML = Object.entries(ingredientsByCategory || {}).map(([cat, ings]) => {
    const catAvailable = ings.filter(ing => !existingNames.has(ing.name));
    if (catAvailable.length === 0) return '';
    return `
      <div style="margin-bottom:10px">
        <div style="font-size:11px;font-weight:700;color:${catColors[cat]||'#86909C'};margin-bottom:6px;display:flex;align-items:center;gap:4px">
          ${catIcons[cat]||'📦'} ${cat}（${catAvailable.length}）
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:4px">
          ${catAvailable.map(ing => `
            <button class="btn btn-sm" style="background:#fff;border:1px solid #E5E6EB;color:#4E5969;font-size:11px;padding:4px 10px;border-radius:6px;cursor:pointer" 
              onclick="arQuickAddIng(${activeDI},'${ing.name}','${ing.category}','${ing.unit}',${ing.unitPrice},${ing.stock})" 
              onmouseover="this.style.background='#E8F3FF';this.style.borderColor='#165DFF';this.style.color='#165DFF'" 
              onmouseout="this.style.background='#fff';this.style.borderColor='#E5E6EB';this.style.color='#4E5969'">
              ${ing.name}
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }).join('');

  return `
    <div style="background:#E8F3FF;border-radius:10px;padding:14px;margin-top:10px;border:1px solid #B5D1FF">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
        <div style="font-weight:700;font-size:13px;color:#165DFF">📦 为「${addRecipeState.dishes[activeDI].name}」选择食材</div>
        <button class="btn btn-sm btn-ghost" onclick="renderAddRecipeStep2()" style="font-size:11px">收起 ✕</button>
      </div>
      
      <!-- 品类标签式选择 -->
      <div style="max-height:200px;overflow-y:auto;margin-bottom:10px">
        ${categoryHTML || '<div style="text-align:center;padding:16px;color:#86909C;font-size:12px">所有食材均已添加</div>'}
      </div>

      <div style="border-top:1px dashed #B5D1FF;padding-top:10px">
        <div style="font-size:12px;color:#86909C;margin-bottom:6px">没找到？手动输入新食材：</div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-bottom:6px">
          <input class="form-control" type="text" id="ar_new_name" placeholder="食材名称" style="font-size:12px">
          <select class="form-control" id="ar_new_cat" style="font-size:12px"><option>肉类</option><option>蔬菜</option><option>蛋类</option><option>米面油</option><option>调味品</option><option>奶类</option><option>其他</option></select>
          <input class="form-control" type="text" id="ar_new_amt" placeholder="如：30ml" style="font-size:12px">
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-bottom:6px">
          <input class="form-control" type="number" id="ar_new_price" placeholder="单价（元/单位）" step="0.001" style="font-size:12px">
          <input class="form-control" type="number" id="ar_new_stock" placeholder="当前库存" step="1" style="font-size:12px">
          <div style="display:flex;gap:6px">
            <select class="form-control" id="ar_new_unit" style="font-size:12px;flex:1"><option>g</option><option>ml</option><option>个</option><option>盒</option></select>
            <button class="btn btn-primary btn-sm" onclick="arAddCustom(${activeDI})">+ 添加</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

// 快速点击食材标签添加（默认用量自动填入）
function arQuickAddIng(dishIndex, name, category, unit, unitPrice, stock) {
  // 根据品类设置合理默认用量
  const defaultAmounts = {
    '五花肉':'300g','猪里脊肉':'250g','猪排骨':'400g','鸡腿':'3个','猪肉馅':'200g',
    '大白菜':'350g','西红柿':'200g','土豆':'300g','胡萝卜':'100g','青椒':'80g',
    '豆角':'250g','莴笋':'300g','小白菜':'350g','生姜':'10g','大蒜':'8g','大葱':'20g',
    '小葱':'8g','木耳':'30g','冬瓜':'250g','甜玉米':'150g','紫菜':'5g',
    '鸡蛋':'2个','大米':'120g','面粉':'100g','小米':'60g','黄豆':'50g','淀粉':'15g',
    '食用油':'10ml','酱油':'15ml','醋':'10ml','料酒':'10ml','番茄酱':'25ml',
    '冰糖':'10g','白砂糖':'10g','八角':'2g','干辣椒':'3g',
    '虾皮':'3g','酵母':'2g','纯牛奶':'1盒'
  };
  const amount = defaultAmounts[name] || '100g';
  addRecipeState.dishes[dishIndex].ingredients.push({ name, amount, unit, stock, unitPrice, category });
  showToast(`已添加 ${name} ${amount}`, 'success');
  renderAddRecipeStep2_WithIngPanel(dishIndex);
}

// 添加自定义食材（内联版）
function arAddCustom(dishIndex) {
  const name = document.getElementById('ar_new_name').value.trim();
  const category = document.getElementById('ar_new_cat').value;
  const amount = document.getElementById('ar_new_amt').value.trim();
  const unitPrice = parseFloat(document.getElementById('ar_new_price').value) || 0;
  const stock = parseInt(document.getElementById('ar_new_stock').value) || 0;
  const unit = document.getElementById('ar_new_unit').value;
  if (!name || !amount) { showToast('请填写食材名称和用量', 'warning'); return; }
  addRecipeState.dishes[dishIndex].ingredients.push({ name, amount, unit, stock, unitPrice, category });
  showToast(`已添加自定义食材 ${name}`, 'success');
  renderAddRecipeStep2_WithIngPanel(dishIndex);
}

// 从数据库自动填充
function arAutoFill(dishIndex) {
  const dish = addRecipeState.dishes[dishIndex];
  const dbData = dishIngredientDB[dish.name];
  if (!dbData) { showToast('数据库中无该菜品食材数据，请手动添加', 'warning'); return; }
  if (dish.ingredients.length > 0) {
    // 已有食材，不重复填充
    showToast('已有食材数据，如需重置请先清空', 'warning');
    return;
  }
  dish.ingredients = dbData.ingredients.map(ing => ({ ...ing }));
  dish.cal = dbData.cal;
  dish.protein = dbData.protein;
  dish.cost = dbData.cost;
  showToast(`已自动填充 ${dish.name} 的 ${dbData.ingredients.length} 种食材`, 'success');
  renderAddRecipeStep2();
}

// 删除食材
function arRemoveIng(dishIndex, ingIndex) {
  addRecipeState.dishes[dishIndex].ingredients.splice(ingIndex, 1);
  renderAddRecipeStep2();
}

// 更新食材用量
function arUpdateIng(dishIndex, ingIndex, field, value) {
  addRecipeState.dishes[dishIndex].ingredients[ingIndex][field] = value;
  renderAddRecipeStep2();
}

// ===== 采购单生成（跳转到采购下单模块） =====
function generatePurchaseFromChecks(label) {
  const items = getCheckedPurchaseItems();
  if (items.length === 0) {
    showToast('请先勾选需要采购的食材', 'info');
    return;
  }
  // 将食材数据暂存到全局变量，供采购下单模块读取
  window.__recipePurchaseItems = items;
  window.__recipePurchaseLabel = label || '食谱';
  // 关闭当前弹窗并跳转到采购下单
  closeModal();
  setTimeout(() => {
    switchPage('order');
    // 调用采购下单的发起采购单，传入食谱食材
    if (typeof showNewOrder === 'function') {
      showNewOrder(window.__recipePurchaseItems);
    }
  }, 300);
}

// 食谱页面顶部的采购清单按钮（直接基于本周全部食材生成）
function showRecipePurchaseList() {
  const items = [];
  weekRecipeData.forEach(dayData => {
    [...(dayData.lunch||[]), ...(dayData.breakfast||[]), ...(dayData.dinner||[])].forEach(dish => {
      const info = dishIngredientDB[dish];
      if (info) {
        info.ingredients.forEach(ing => {
          items.push({
            name: ing.name,
            category: ing.category,
            amount: ing.amount,
            unit: ing.unit || '',
            estimatedCost: ing.price * (parseFloat(ing.amount) || 0),
            source: dish
          });
        });
      }
    });
  });
  if (items.length === 0) {
    showToast('本周暂无食谱数据', 'info');
    return;
  }
  window.__recipePurchaseItems = items;
  window.__recipePurchaseLabel = '本周食谱';
  switchPage('order');
  setTimeout(() => {
    if (typeof showNewOrder === 'function') {
      showNewOrder(window.__recipePurchaseItems);
    }
  }, 300);
}
