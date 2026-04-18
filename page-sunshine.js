// ===== 阳光厨房（视频监控版）=====

// ===== 摄像头配置数据 =====
// streamType: 'flv' | 'hls' | 'webrtc' | 'none'
let cameraConfig = [
  { id: 1, name: '操作间', location: '厨房1号操作台', school: '城关小学',
    status: 'online', streamType: 'none', streamUrl: '',
    brand: '海康威视', model: 'DS-2CD3T46WDV3-I5', ip: '192.168.1.101',
    rtspAddr: '', username: 'admin', password: '' },
  { id: 2, name: '配菜区', location: '配菜间', school: '城关小学',
    status: 'online', streamType: 'none', streamUrl: '',
    brand: '海康威视', model: 'DS-2CD3T46WDV3-I5', ip: '192.168.1.102',
    rtspAddr: '', username: 'admin', password: '' },
  { id: 3, name: '洗菜区', location: '清洗区', school: '城关小学',
    status: 'online', streamType: 'none', streamUrl: '',
    brand: '大华', model: 'DH-IPC-HFW5442T-ZE', ip: '192.168.1.103',
    rtspAddr: '', username: 'admin', password: '' },
  { id: 4, name: '储藏室', location: '食材仓库', school: '城关小学',
    status: 'online', streamType: 'none', streamUrl: '',
    brand: '大华', model: 'DH-IPC-HFW5442T-ZE', ip: '192.168.1.104',
    rtspAddr: '', username: 'admin', password: '' },
  { id: 5, name: '打餐区', location: '餐厅打餐台', school: '城关小学',
    status: 'offline', streamType: 'none', streamUrl: '',
    brand: '海康威视', model: 'DS-2CD3T46WDV3-I5', ip: '192.168.1.105',
    rtspAddr: '', username: 'admin', password: '' },
  { id: 6, name: '消毒间', location: '餐具消毒间', school: '城关小学',
    status: 'online', streamType: 'none', streamUrl: '',
    brand: '宇视', model: 'IPC6222-VRZ', ip: '192.168.1.106',
    rtspAddr: '', username: 'admin', password: '' },
];

// 视频播放器实例
const videoPlayers = {};
let currentSunshineSchool = '城关小学';

// ===== 渲染主页面 =====
function renderSunshine() {
  const el = document.getElementById('page-sunshine');
  const filtered = cameraConfig.filter(c => c.school === currentSunshineSchool);
  const onlineCount = filtered.filter(c => c.status === 'online').length;

  el.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <div class="page-title">阳光厨房</div>
        <div class="page-subtitle">后厨实时监控 · 菜单公示 · 食材来源公开 · 面向家长/社会透明可查</div>
      </div>
      <div class="page-actions" style="display:flex;gap:8px;align-items:center">
        <span class="badge badge-success badge-dot" style="padding:7px 14px" id="liveStatusBadge">● ${onlineCount}/${filtered.length} 在线</span>
        <button class="btn btn-primary" onclick="showToast('公示链接已复制，可分享给家长')">分享公示链接</button>
        <button class="btn btn-secondary" onclick="showCameraManager()">⚙️ 摄像头管理</button>
      </div>
    </div>

    <!-- 视频监控 -->
    <div class="card" style="margin-bottom:16px">
      <div class="card-header">
        <div class="card-title">🎥 后厨实时监控</div>
        <div style="display:flex;gap:8px;align-items:center">
          <select class="filter-select" style="padding:5px 10px;font-size:12px" onchange="switchSunshineSchool(this.value)">
            <option ${currentSunshineSchool==='城关小学'?'selected':''}>城关小学</option>
            <option ${currentSunshineSchool==='城关初中'?'selected':''}>城关初中</option>
            <option ${currentSunshineSchool==='红寺坝镇中学'?'selected':''}>红寺坝镇中学</option>
          </select>
          <button class="btn btn-ghost btn-sm" onclick="refreshAllStreams()" title="刷新所有画面">🔄 刷新</button>
        </div>
      </div>
      <div id="videoGrid" style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">
        ${filtered.map(cam => renderCameraCell(cam)).join('')}
      </div>
      <div style="display:flex;gap:16px;margin-top:12px;padding:10px 14px;background:#F7F8FA;border-radius:8px;font-size:12px;color:#86909C">
        <span>📹 当前布局：${filtered.length}画面</span>
        <span>⚡ 推荐流媒体：SRS / ZLMediaKit</span>
        <span>💡 配置摄像头流地址后即可播放实时画面</span>
      </div>
    </div>

    <div class="grid-2">
      <!-- 今日菜单公示 -->
      <div class="card">
        <div class="card-header">
          <div class="card-title">📋 今日菜单公示</div>
          <span style="font-size:12px;color:#86909C">${new Date().getFullYear()}年${new Date().getMonth()+1}月${new Date().getDate()}日 ${'周日 周一 周二 周三 周四 周五 周六'.split(' ')[new Date().getDay()]}</span>
        </div>
        <div style="margin-bottom:14px">
          <div style="font-size:12px;font-weight:700;color:#00B42A;margin-bottom:8px">营养午餐（政府免费提供）</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px">
            ${['红烧肉 80g','炒白菜 150g','西红柿蛋花汤','米饭 150g'].map(m => `<span class="badge badge-success">${m}</span>`).join('')}
          </div>
          <div style="margin-top:8px;font-size:12px;color:#86909C">热量约 650kcal · 蛋白质约 28g</div>
        </div>
        <div>
          <div style="font-size:12px;font-weight:700;color:#FF7D00;margin-bottom:8px">早餐（学生自费 ¥3-5）</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px">
            ${['豆浆 250ml','包子 × 2'].map(m => `<span class="badge badge-warning">${m}</span>`).join('')}
          </div>
        </div>
        <div style="margin-top:14px;padding:10px;background:#F7F8FA;border-radius:8px;font-size:12px;color:#4E5969">
          🏷️ 本周食材来源：蔬菜产自汉中本地，肉类来自南郑顺康，均经检验合格
        </div>
      </div>

      <!-- 食材来源公示 -->
      <div class="card">
        <div class="card-header">
          <div class="card-title">🌾 本周食材来源公示</div>
        </div>
        <div style="margin-bottom:14px">
          ${[
            { cat:'蔬菜类', src:'南郑绿源蔬菜配送中心', origin:'汉中本地', cert:'✓ 农残检测合格' },
            { cat:'肉类', src:'汉中顺康肉食品公司', origin:'南郑本地屠宰', cert:'✓ 检疫合格证' },
            { cat:'米面油', src:'汉中粮食供应有限公司', origin:'陕西省内', cert:'✓ 质量检验报告' },
            { cat:'蛋奶类', src:'本地经销商', origin:'南郑/汉中', cert:'✓ 卫生许可证' },
          ].map(f => `
            <div style="display:flex;align-items:center;justify-content:space-between;padding:9px 0;border-bottom:1px solid #F2F3F5">
              <div>
                <span class="badge badge-primary" style="margin-right:8px">${f.cat}</span>
                <span style="font-size:13px;color:#4E5969">${f.src}</span>
              </div>
              <span style="font-size:12px;color:#00B42A;font-weight:600">${f.cert}</span>
            </div>
          `).join('')}
        </div>
        <button class="btn btn-ghost btn-sm" onclick="showToast('检测报告已下载')">📄 下载检测报告</button>
        <button class="btn btn-secondary btn-sm" style="margin-left:8px" onclick="showToast('已生成公示二维码')">🔗 生成公示二维码</button>
      </div>
    </div>

    <style>
      @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }
      @keyframes scanline { 0%{top:-5%} 100%{top:105%} }
      .cam-cell { position:relative; border-radius:10px; overflow:hidden; cursor:pointer; transition:transform 0.2s }
      .cam-cell:hover { transform:scale(1.02) }
      .cam-cell video { width:100%; height:100%; object-fit:cover; background:#000; display:block }
      .cam-overlay { position:absolute; bottom:0; left:0; right:0; padding:8px 10px;
        background:linear-gradient(transparent,rgba(0,0,0,0.75)); display:flex;
        align-items:center; justify-content:space-between }
      .cam-overlay span { font-size:12px; color:#fff }
      .cam-badge-online { color:#00B42A; display:flex; align-items:center; gap:4px }
      .cam-badge-offline { color:#F53F3F }
      .cam-badge-unconfigured { color:#FF7D00 }
      .cam-top-right { position:absolute; top:8px; right:8px; display:flex; gap:4px }
      .cam-top-right button { background:rgba(0,0,0,0.5); border:none; color:#fff; width:26px;
        height:26px; border-radius:6px; cursor:pointer; font-size:13px; display:flex;
        align-items:center; justify-content:center }
      .cam-top-right button:hover { background:rgba(0,0,0,0.7) }
      .scanline { position:absolute; left:0; width:100%; height:2px;
        background:linear-gradient(90deg,transparent,rgba(0,180,42,0.3),transparent);
        animation:scanline 4s linear infinite; pointer-events:none }
      .cam-config-hint { position:absolute; inset:0; display:flex; align-items:center;
        justify-content:center; flex-direction:column; gap:6px;
        background:linear-gradient(135deg,#1a2640,#0d1520); border-radius:10px }
      .cam-config-hint svg { opacity:0.3 }
      .cam-config-hint .hint-text { font-size:12px; color:rgba(255,255,255,0.5) }
      .cam-config-hint .hint-btn { font-size:11px; color:#165DFF; cursor:pointer;
        text-decoration:underline; margin-top:4px }
      .cam-offline-bg { position:absolute; inset:0; background:#1a1a1a; border-radius:10px;
        display:flex; align-items:center; justify-content:center; flex-direction:column; gap:6px }
    </style>
  `;

  // 初始化视频播放器
  setTimeout(() => initVideoPlayers(), 100);
}

// ===== 渲染单个摄像头格子 =====
function renderCameraCell(cam) {
  const isConfigured = cam.streamType !== 'none' && cam.streamUrl;
  const isOnline = cam.status === 'online';

  let contentHTML = '';

  if (!isOnline) {
    // 离线
    contentHTML = `
      <div class="cam-offline-bg">
        <svg viewBox="0 0 24 24" width="28" height="28" fill="rgba(255,255,255,0.15)"><path d="M21 6.5l-4 4V7c0-.55-.45-1-1-1H9.82L21 17.18V6.5zM3.27 2L2 3.27 4.73 6H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.21 0 .39-.08.54-.18L19.73 21 21 19.73 3.27 2z"/></svg>
        <div style="font-size:12px;color:rgba(255,255,255,0.4)">${cam.name}</div>
        <div style="font-size:11px;color:#F53F3F">● 摄像头离线</div>
      </div>`;
  } else if (!isConfigured) {
    // 未配置流
    contentHTML = `
      <div class="cam-config-hint">
        <svg viewBox="0 0 24 24" width="32" height="32" fill="rgba(255,255,255,0.2)"><path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/></svg>
        <div style="font-size:13px;color:rgba(255,255,255,0.6)">${cam.name}</div>
        <div style="font-size:11px;color:rgba(255,255,255,0.35)">${cam.location}</div>
        <div class="hint-btn" onclick="event.stopPropagation();showCameraConfig(${cam.id})">⚙️ 配置视频流地址</div>
        <div style="display:flex;align-items:center;gap:4px;margin-top:2px"><div style="width:6px;height:6px;border-radius:50%;background:#FF7D00"></div><span style="font-size:11px;color:#FF7D00">待配置</span></div>
      </div>`;
  } else {
    // 已配置流，使用 video 元素
    contentHTML = `
      <div style="position:relative;height:100%;background:#000">
        <video id="video-cam-${cam.id}" muted autoplay playsinline style="width:100%;height:180px;object-fit:cover;background:#000"></video>
        <div class="scanline"></div>
      </div>`;
  }

  const statusBadge = !isOnline
    ? `<span class="cam-badge-offline">● 离线</span>`
    : !isConfigured
      ? `<span class="cam-badge-unconfigured">● 待配置</span>`
      : `<span class="cam-badge-online"><div style="width:6px;height:6px;border-radius:50%;background:#00B42A;animation:blink 1.5s infinite"></div> 直播中</span>`;

  return `
    <div class="cam-cell" style="height:210px;border-radius:10px;background:#0d1520" onclick="showCameraDetail(${cam.id})">
      <div class="cam-top-right">
        ${isOnline && isConfigured ? `
          <button onclick="event.stopPropagation();toggleFullscreen(${cam.id})" title="全屏">⛶</button>
          <button onclick="event.stopPropagation();refreshStream(${cam.id})" title="刷新">🔄</button>
        ` : ''}
        <button onclick="event.stopPropagation();showCameraConfig(${cam.id})" title="设置">⚙️</button>
      </div>
      ${contentHTML}
      <div class="cam-overlay">
        <span style="font-weight:600">${cam.name}</span>
        ${statusBadge}
      </div>
    </div>`;
}

// ===== 初始化视频播放器 =====
function initVideoPlayers() {
  // 销毁旧实例
  Object.keys(videoPlayers).forEach(id => {
    try {
      if (videoPlayers[id] && videoPlayers[id].destroy) videoPlayers[id].destroy();
    } catch(e) {}
    delete videoPlayers[id];
  });

  const filtered = cameraConfig.filter(c => c.school === currentSunshineSchool);

  filtered.forEach(cam => {
    if (cam.status !== 'online' || cam.streamType === 'none' || !cam.streamUrl) return;

    const videoEl = document.getElementById(`video-cam-${cam.id}`);
    if (!videoEl) return;

    try {
      if (cam.streamType === 'flv') {
        // FLV 格式（通过 flv.js）
        if (typeof flvjs !== 'undefined') {
          const player = flvjs.createPlayer({
            type: 'flv', url: cam.streamUrl, isLive: true,
            hasAudio: false, hasVideo: true
          }, { enableStashBuffer: false, stashInitialSize: 128 });
          player.attachMediaElement(videoEl);
          player.load();
          player.play().catch(() => {});
          videoPlayers[cam.id] = player;
        } else {
          videoEl.poster = '';
          videoEl.style.background = 'linear-gradient(135deg,#1a2640,#0d1520)';
        }
      } else if (cam.streamType === 'hls') {
        // HLS 格式（通过 hls.js）
        if (typeof Hls !== 'undefined' && Hls.isSupported()) {
          const hls = new Hls({ liveSyncDurationCount: 1, liveMaxLatencyDurationCount: 3 });
          hls.loadSource(cam.streamUrl);
          hls.attachMedia(videoEl);
          hls.on(Hls.Events.MANIFEST_PARSED, () => { videoEl.play().catch(() => {}); });
          videoPlayers[cam.id] = hls;
        } else if (videoEl.canPlayType('application/vnd.apple.mpegurl')) {
          // Safari 原生 HLS
          videoEl.src = cam.streamUrl;
          videoEl.play().catch(() => {});
        }
      } else if (cam.streamType === 'webrtc') {
        // WebRTC
        const pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] });
        pc.addTransceiver('video', { direction: 'recvonly' });
        pc.ontrack = (evt) => { videoEl.srcObject = evt.streams[0]; videoEl.play().catch(() => {}); };
        pc.createOffer().then(offer => {
          pc.setLocalDescription(offer);
          // 需要后端信令服务交换 SDP
          fetch(cam.streamUrl, { method: 'POST', body: offer.sdp })
            .then(r => r.text()).then(answer => {
              pc.setRemoteDescription(new RTCSessionDescription({ type: 'answer', sdp: answer }));
            }).catch(() => {});
        });
        videoPlayers[cam.id] = pc;
      }
    } catch(err) {
      console.warn(`摄像头 ${cam.name} 播放失败:`, err);
      videoEl.poster = '';
      videoEl.style.background = 'linear-gradient(135deg,#1a2640,#0d1520)';
    }
  });
}

// ===== 切换学校 =====
function switchSunshineSchool(school) {
  currentSunshineSchool = school;
  renderSunshine();
}

// ===== 刷新所有流 =====
function refreshAllStreams() {
  Object.keys(videoPlayers).forEach(id => refreshStream(parseInt(id)));
  showToast('正在刷新所有画面...');
}

// ===== 刷新单个流 =====
function refreshStream(camId) {
  const player = videoPlayers[camId];
  if (!player) return;
  try {
    if (player.unload) player.unload();       // flv.js
    if (player.load) player.load();
    if (player.play) player.play().catch(() => {});
    if (player.startLoad) player.startLoad(); // hls.js
  } catch(e) {}
  showToast(`摄像头 ${cameraConfig.find(c=>c.id===camId)?.name} 画面已刷新`);
}

// ===== 全屏 =====
function toggleFullscreen(camId) {
  const videoEl = document.getElementById(`video-cam-${camId}`);
  if (!videoEl) return;
  if (videoEl.requestFullscreen) videoEl.requestFullscreen();
  else if (videoEl.webkitRequestFullscreen) videoEl.webkitRequestFullscreen();
  else if (videoEl.webkitEnterFullscreen) videoEl.webkitEnterFullscreen();
}

// ===== 摄像头管理弹窗 =====
function showCameraManager() {
  const schools = [...new Set(cameraConfig.map(c => c.school))];
  const content = `
    <div style="margin-bottom:16px;display:flex;gap:8px;align-items:center;flex-wrap:wrap">
      <input type="text" id="camSearchInput" placeholder="🔍 搜索摄像头名称/IP..." 
        style="flex:1;min-width:180px;padding:7px 12px;border:1px solid #E5E6EB;border-radius:6px;font-size:13px"
        oninput="filterCameraList()">
      <select id="camFilterSchool" class="filter-select" onchange="filterCameraList()" style="padding:7px 10px;font-size:12px">
        <option value="">全部学校</option>
        ${schools.map(s => `<option>${s}</option>`).join('')}
      </select>
      <select id="camFilterStatus" class="filter-select" onchange="filterCameraList()" style="padding:7px 10px;font-size:12px">
        <option value="">全部状态</option>
        <option value="online">在线</option>
        <option value="offline">离线</option>
        <option value="unconfigured">待配置</option>
      </select>
      <button class="btn btn-primary btn-sm" onclick="showAddCamera()">+ 新增摄像头</button>
    </div>
    <div style="overflow-x:auto">
      <table class="data-table" style="width:100%;font-size:12px">
        <thead>
          <tr style="background:#F7F8FA">
            <th style="padding:8px 10px;text-align:left">摄像头</th>
            <th style="padding:8px 10px;text-align:left">学校</th>
            <th style="padding:8px 10px;text-align:left">品牌/型号</th>
            <th style="padding:8px 10px;text-align:left">IP地址</th>
            <th style="padding:8px 10px;text-align:left">流类型</th>
            <th style="padding:8px 10px;text-align:left">状态</th>
            <th style="padding:8px 10px;text-align:center">操作</th>
          </tr>
        </thead>
        <tbody id="cameraListBody">
          ${cameraConfig.map(cam => renderCameraTableRow(cam)).join('')}
        </tbody>
      </table>
    </div>
    <div style="margin-top:14px;padding:12px;background:#FFF7E8;border-radius:8px;font-size:12px;color:#FF7D00;line-height:1.8">
      <strong>💡 接入说明：</strong><br>
      ① 确保摄像头已连接网络并获取IP地址<br>
      ② 部署流媒体服务器（推荐 <strong>SRS</strong> 或 <strong>ZLMediaKit</strong>），将摄像头 RTSP 流转为 HTTP-FLV / HLS<br>
      ③ 在此处配置每个摄像头的流地址，格式如：<br>
      &nbsp;&nbsp;&nbsp;• FLV: <code style="background:#fff;padding:1px 4px;border-radius:3px">http://服务器IP:8080/live/摄像头名.flv</code><br>
      &nbsp;&nbsp;&nbsp;• HLS: <code style="background:#fff;padding:1px 4px;border-radius:3px">http://服务器IP:8080/live/摄像头名.m3u8</code>
    </div>
  `;
  showModal('⚙️ 摄像头管理', content, '关闭', () => hideModal());
}

// ===== 摄像头表格行 =====
function renderCameraTableRow(cam) {
  const streamLabel = cam.streamType === 'none' ? '<span style="color:#86909C">未配置</span>'
    : cam.streamType === 'flv' ? '<span class="badge badge-primary">HTTP-FLV</span>'
    : cam.streamType === 'hls' ? '<span class="badge badge-success">HLS</span>'
    : '<span class="badge badge-warning">WebRTC</span>';

  const statusLabel = cam.status === 'online' && cam.streamType !== 'none'
    ? '<span style="color:#00B42A">● 在线</span>'
    : cam.status === 'online' && cam.streamType === 'none'
      ? '<span style="color:#FF7D00">● 待配置</span>'
      : '<span style="color:#F53F3F">● 离线</span>';

  return `<tr style="border-bottom:1px solid #F2F3F5" data-cam-search="${cam.name} ${cam.location} ${cam.ip} ${cam.school}"
    data-cam-school="${cam.school}" data-cam-status="${cam.status === 'offline' ? 'offline' : cam.streamType === 'none' ? 'unconfigured' : 'online'}">
    <td style="padding:8px 10px"><strong>${cam.name}</strong><br><span style="color:#86909C;font-size:11px">${cam.location}</span></td>
    <td style="padding:8px 10px">${cam.school}</td>
    <td style="padding:8px 10px">${cam.brand}<br><span style="color:#86909C;font-size:11px">${cam.model}</span></td>
    <td style="padding:8px 10px;font-family:monospace">${cam.ip}</td>
    <td style="padding:8px 10px">${streamLabel}</td>
    <td style="padding:8px 10px">${statusLabel}</td>
    <td style="padding:8px 10px;text-align:center">
      <button class="btn btn-ghost btn-sm" onclick="showCameraConfig(${cam.id})" style="font-size:11px">配置</button>
      <button class="btn btn-ghost btn-sm" onclick="deleteCamera(${cam.id})" style="font-size:11px;color:#F53F3F">删除</button>
    </td>
  </tr>`;
}

// ===== 搜索/筛选摄像头列表 =====
function filterCameraList() {
  const search = (document.getElementById('camSearchInput')?.value || '').toLowerCase();
  const school = document.getElementById('camFilterSchool')?.value || '';
  const status = document.getElementById('camFilterStatus')?.value || '';

  document.querySelectorAll('#cameraListBody tr').forEach(tr => {
    const text = (tr.getAttribute('data-cam-search') || '').toLowerCase();
    const s = tr.getAttribute('data-cam-school') || '';
    const st = tr.getAttribute('data-cam-status') || '';
    const matchSearch = !search || text.includes(search);
    const matchSchool = !school || s === school;
    const matchStatus = !status || st === status;
    tr.style.display = (matchSearch && matchSchool && matchStatus) ? '' : 'none';
  });
}

// ===== 新增摄像头 =====
function showAddCamera() {
  const schools = [...new Set(cameraConfig.map(c => c.school))];
  const content = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
      <div class="form-group">
        <label class="form-label">摄像头名称 <span style="color:#F53F3F">*</span></label>
        <input type="text" id="newCamName" class="form-input" placeholder="如：烹饪间">
      </div>
      <div class="form-group">
        <label class="form-label">位置描述</label>
        <input type="text" id="newCamLocation" class="form-input" placeholder="如：厨房2号灶台">
      </div>
      <div class="form-group">
        <label class="form-label">所属学校 <span style="color:#F53F3F">*</span></label>
        <select id="newCamSchool" class="form-input">
          ${schools.map(s => `<option>${s}</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">摄像头品牌</label>
        <select id="newCamBrand" class="form-input">
          <option>海康威视</option><option>大华</option><option>宇视</option>
          <option>天地伟业</option><option>华为</option><option>其他</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">型号</label>
        <input type="text" id="newCamModel" class="form-input" placeholder="如：DS-2CD3T46WDV3-I5">
      </div>
      <div class="form-group">
        <label class="form-label">IP地址</label>
        <input type="text" id="newCamIP" class="form-input" placeholder="如：192.168.1.107" style="font-family:monospace">
      </div>
    </div>
  `;
  showModal('+ 新增摄像头', content, '保存', () => {
    const name = document.getElementById('newCamName').value.trim();
    const school = document.getElementById('newCamSchool').value;
    if (!name) { showToast('请填写摄像头名称', 'error'); return; }
    const maxId = Math.max(0, ...cameraConfig.map(c => c.id));
    cameraConfig.push({
      id: maxId + 1, name, school,
      location: document.getElementById('newCamLocation').value.trim() || name,
      status: 'online', streamType: 'none', streamUrl: '',
      brand: document.getElementById('newCamBrand').value,
      model: document.getElementById('newCamModel').value.trim(),
      ip: document.getElementById('newCamIP').value.trim() || '',
      rtspAddr: '', username: 'admin', password: ''
    });
    showToast(`摄像头「${name}」已添加`);
    showCameraManager(); // 刷新列表
    renderSunshine();
  }, '取消');
}

// ===== 删除摄像头 =====
function deleteCamera(camId) {
  const cam = cameraConfig.find(c => c.id === camId);
  if (!cam) return;
  if (videoPlayers[camId]) {
    try { videoPlayers[camId].destroy(); } catch(e) {}
    delete videoPlayers[camId];
  }
  showModal('确认删除', `
    <div style="text-align:center;padding:10px 0">
      <div style="font-size:40px;margin-bottom:10px">⚠️</div>
      <p>确定要删除摄像头 <strong>${cam.name}</strong>（${cam.school}）吗？</p>
      <p style="color:#F53F3F;font-size:13px;margin-top:6px">此操作不可撤销</p>
    </div>
  `, '确认删除', () => {
    const idx = cameraConfig.findIndex(c => c.id === camId);
    if (idx >= 0) cameraConfig.splice(idx, 1);
    showToast(`摄像头「${cam.name}」已删除`);
    showCameraManager();
    renderSunshine();
  }, '取消');
}

// ===== 配置摄像头流地址 =====
function showCameraConfig(camId) {
  const cam = cameraConfig.find(c => c.id === camId);
  if (!cam) return;

  // 根据 RTSP 自动推算 FLV/HLS 地址
  function autoGenerateUrl(type) {
    const rtsp = document.getElementById('cfgRtsp').value.trim();
    if (!rtsp) return '';
    // 从 RTSP 提取通道名
    const match = rtsp.match(/\/([\w-]+)(?:\/\d+)?$/);
    const channel = match ? match[1] : 'live';
    if (type === 'flv') {
      const host = document.getElementById('cfgServerIP').value.trim() || '服务器IP';
      const port = document.getElementById('cfgServerPort').value.trim() || '8080';
      return `http://${host}:${port}/live/${channel}.flv`;
    }
    if (type === 'hls') {
      const host = document.getElementById('cfgServerIP').value.trim() || '服务器IP';
      const port = document.getElementById('cfgServerPort').value.trim() || '8080';
      return `http://${host}:${port}/live/${channel}.m3u8`;
    }
    return '';
  }

  const content = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
      <!-- 基本信息 -->
      <div class="form-group">
        <label class="form-label">摄像头名称</label>
        <input type="text" class="form-input" value="${cam.name}" disabled style="background:#F7F8FA">
      </div>
      <div class="form-group">
        <label class="form-label">所属学校</label>
        <input type="text" class="form-input" value="${cam.school}" disabled style="background:#F7F8FA">
      </div>
      <div class="form-group">
        <label class="form-label">品牌 / 型号</label>
        <input type="text" class="form-input" value="${cam.brand} ${cam.model}" disabled style="background:#F7F8FA">
      </div>
      <div class="form-group">
        <label class="form-label">IP地址</label>
        <input type="text" id="cfgCamIP" class="form-input" value="${cam.ip}" style="font-family:monospace" 
          placeholder="摄像头局域网IP">
      </div>
    </div>

    <!-- 流媒体服务器配置 -->
    <div style="margin-top:16px;padding:12px;background:#F2F3F5;border-radius:8px">
      <div style="font-size:13px;font-weight:600;margin-bottom:10px">🖥️ 流媒体服务器</div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px">
        <div class="form-group">
          <label class="form-label">服务器IP <span style="color:#F53F3F">*</span></label>
          <input type="text" id="cfgServerIP" class="form-input" style="font-family:monospace" 
            placeholder="如：192.168.1.200">
        </div>
        <div class="form-group">
          <label class="form-label">HTTP端口</label>
          <input type="text" id="cfgServerPort" class="form-input" style="font-family:monospace" placeholder="8080">
        </div>
        <div class="form-group">
          <label class="form-label">流媒体类型</label>
          <select id="cfgStreamType" class="form-input" onchange="onStreamTypeChange()">
            <option value="none" ${cam.streamType==='none'?'selected':''}>未配置</option>
            <option value="flv" ${cam.streamType==='flv'?'selected':''}>HTTP-FLV（推荐，低延迟）</option>
            <option value="hls" ${cam.streamType==='hls'?'selected':''}>HLS（兼容性好）</option>
            <option value="webrtc" ${cam.streamType==='webrtc'?'selected':''}>WebRTC（超低延迟）</option>
          </select>
        </div>
      </div>
    </div>

    <!-- RTSP / 流地址 -->
    <div style="margin-top:14px;display:grid;grid-template-columns:1fr 1fr;gap:12px">
      <div class="form-group">
        <label class="form-label">摄像头 RTSP 地址</label>
        <input type="text" id="cfgRtsp" class="form-input" style="font-family:monospace" 
          value="${cam.rtspAddr}" placeholder="rtsp://admin:password@IP:554/Streaming/Channels/1">
      </div>
      <div class="form-group">
        <label class="form-label">播放流地址 <span style="color:#F53F3F">*</span></label>
        <input type="text" id="cfgStreamUrl" class="form-input" style="font-family:monospace" 
          value="${cam.streamUrl}" placeholder="http://服务器IP:8080/live/xxx.flv">
        <div style="margin-top:4px">
          <button class="btn btn-ghost btn-sm" onclick="document.getElementById('cfgStreamUrl').value=autoGenerateUrl(document.getElementById('cfgStreamType').value);showToast('已自动生成')" style="font-size:11px">🔗 从RTSP自动生成</button>
        </div>
      </div>
    </div>

    <!-- 常见RTSP格式参考 -->
    <div style="margin-top:10px;padding:10px;background:#EBF1FF;border-radius:6px;font-size:11px;color:#165DFF;line-height:1.8">
      <strong>📌 常见摄像头 RTSP 格式：</strong><br>
      海康威思：rtsp://admin:密码@IP:554/Streaming/Channels/1<br>
      大华：rtsp://admin:密码@IP:554/cam/realmonitor?channel=1&subtype=0<br>
      宇视：rtsp://admin:密码@IP:554/video1<br>
      <strong>SRS 推流命令：</strong>ffmpeg -i "RTSP地址" -c copy -f flv rtmp://服务器IP/live/通道名
    </div>
  `;
  showModal(`⚙️ 配置摄像头 - ${cam.name}`, content, '保存配置', () => {
    const streamType = document.getElementById('cfgStreamType').value;
    const streamUrl = document.getElementById('cfgStreamUrl').value.trim();
    const rtspAddr = document.getElementById('cfgRtsp').value.trim();
    const ip = document.getElementById('cfgCamIP').value.trim();

    if (streamType !== 'none' && !streamUrl) {
      showToast('请填写播放流地址', 'error');
      return;
    }

    cam.streamType = streamType;
    cam.streamUrl = streamUrl;
    cam.rtspAddr = rtspAddr;
    cam.ip = ip;

    // 切换状态
    if (streamType !== 'none' && streamUrl) {
      cam.status = 'online';
    }

    showToast(`摄像头「${cam.name}」配置已保存`);
    renderSunshine();
    // 如果从管理弹窗进来的，也刷新管理列表
    if (document.getElementById('cameraListBody')) showCameraManager();
  }, '取消');
}

function onStreamTypeChange() {
  const type = document.getElementById('cfgStreamType').value;
  const urlInput = document.getElementById('cfgStreamUrl');
  if (type === 'none') {
    urlInput.value = '';
    urlInput.disabled = true;
  } else {
    urlInput.disabled = false;
  }
}

// ===== 摄像头详情弹窗 =====
function showCameraDetail(camId) {
  const cam = cameraConfig.find(c => c.id === camId);
  if (!cam) return;

  const isConfigured = cam.streamType !== 'none' && cam.streamUrl;
  const statusText = cam.status === 'online'
    ? (isConfigured ? '● 在线播放中' : '● 在线（待配置流地址）')
    : '● 离线';
  const statusColor = cam.status === 'online'
    ? (isConfigured ? '#00B42A' : '#FF7D00')
    : '#F53F3F';

  const content = `
    <div style="margin-bottom:14px">
      ${isConfigured ? `
        <div style="width:100%;height:260px;background:#000;border-radius:10px;overflow:hidden;position:relative;margin-bottom:10px">
          <video id="video-detail-${cam.id}" muted autoplay playsinline style="width:100%;height:100%;object-fit:cover"></video>
          <div class="scanline"></div>
        </div>
      ` : `
        <div style="width:100%;height:200px;background:linear-gradient(135deg,#1a2640,#0d1520);border-radius:10px;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:8px;margin-bottom:10px">
          <svg viewBox="0 0 24 24" width="36" height="36" fill="rgba(255,255,255,0.2)"><path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/></svg>
          <span style="font-size:13px;color:rgba(255,255,255,0.5)">未配置视频流地址</span>
          <span style="font-size:12px;color:#165DFF;cursor:pointer" onclick="hideModal();showCameraConfig(${cam.id})">点击前往配置 →</span>
        </div>
      `}
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:13px">
      <div style="padding:10px;background:#F7F8FA;border-radius:8px">
        <div style="color:#86909C;margin-bottom:4px">摄像头名称</div>
        <div style="font-weight:600">${cam.name}</div>
      </div>
      <div style="padding:10px;background:#F7F8FA;border-radius:8px">
        <div style="color:#86909C;margin-bottom:4px">状态</div>
        <div style="font-weight:600;color:${statusColor}">${statusText}</div>
      </div>
      <div style="padding:10px;background:#F7F8FA;border-radius:8px">
        <div style="color:#86909C;margin-bottom:4px">所属学校</div>
        <div style="font-weight:600">${cam.school}</div>
      </div>
      <div style="padding:10px;background:#F7F8FA;border-radius:8px">
        <div style="color:#86909C;margin-bottom:4px">位置</div>
        <div style="font-weight:600">${cam.location}</div>
      </div>
      <div style="padding:10px;background:#F7F8FA;border-radius:8px">
        <div style="color:#86909C;margin-bottom:4px">品牌 / 型号</div>
        <div style="font-weight:600">${cam.brand} ${cam.model}</div>
      </div>
      <div style="padding:10px;background:#F7F8FA;border-radius:8px">
        <div style="color:#86909C;margin-bottom:4px">IP地址</div>
        <div style="font-weight:600;font-family:monospace">${cam.ip || '未设置'}</div>
      </div>
      <div style="padding:10px;background:#F7F8FA;border-radius:8px">
        <div style="color:#86909C;margin-bottom:4px">流类型</div>
        <div style="font-weight:600">${cam.streamType === 'none' ? '未配置' : cam.streamType.toUpperCase()}</div>
      </div>
      <div style="padding:10px;background:#F7F8FA;border-radius:8px">
        <div style="color:#86909C;margin-bottom:4px">流地址</div>
        <div style="font-weight:500;font-family:monospace;font-size:11px;word-break:break-all;color:#86909C">${cam.streamUrl || '—'}</div>
      </div>
      ${cam.rtspAddr ? `
      <div style="padding:10px;background:#F7F8FA;border-radius:8px;grid-column:span 2">
        <div style="color:#86909C;margin-bottom:4px">RTSP 地址</div>
        <div style="font-weight:500;font-family:monospace;font-size:11px;word-break:break-all;color:#86909C">${cam.rtspAddr}</div>
      </div>` : ''}
    </div>

    <div style="margin-top:14px;display:flex;gap:8px;justify-content:flex-end">
      <button class="btn btn-secondary btn-sm" onclick="hideModal();showCameraConfig(${cam.id})">⚙️ 修改配置</button>
      ${isConfigured ? `<button class="btn btn-primary btn-sm" onclick="toggleFullscreen(${cam.id})">⛶ 全屏播放</button>` : ''}
    </div>
  `;

  showModal(cam.name, content, '关闭', () => {
    // 关闭时停止详情播放
    const detailVideo = document.getElementById(`video-detail-${cam.id}`);
    if (detailVideo) detailVideo.src = '';
    hideModal();
  });

  // 详情弹窗中播放
  if (isConfigured) {
    setTimeout(() => {
      const detailVideo = document.getElementById(`video-detail-${cam.id}`);
      if (!detailVideo) return;
      try {
        if (cam.streamType === 'flv' && typeof flvjs !== 'undefined') {
          const player = flvjs.createPlayer({ type:'flv', url:cam.streamUrl, isLive:true }, { enableStashBuffer:false });
          player.attachMediaElement(detailVideo);
          player.load();
          player.play().catch(() => {});
        } else if (cam.streamType === 'hls' && typeof Hls !== 'undefined' && Hls.isSupported()) {
          const hls = new Hls({ liveSyncDurationCount:1 });
          hls.loadSource(cam.streamUrl);
          hls.attachMedia(detailVideo);
          hls.on(Hls.Events.MANIFEST_PARSED, () => detailVideo.play().catch(() => {}));
        } else {
          detailVideo.src = cam.streamUrl;
          detailVideo.play().catch(() => {});
        }
      } catch(e) {}
    }, 200);
  }
}

// ===== 页面切换时清理播放器 =====
const origSwitchPage = window.switchPage;
if (origSwitchPage) {
  window.switchPage = function(page) {
    // 离开阳光厨房页面时销毁播放器
    if (page !== 'sunshine') {
      Object.keys(videoPlayers).forEach(id => {
        try { if (videoPlayers[id] && videoPlayers[id].destroy) videoPlayers[id].destroy(); } catch(e) {}
        delete videoPlayers[id];
      });
    }
    origSwitchPage(page);
  };
}
