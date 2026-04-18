// ===== 个人中心页面 =====

function renderProfile() {
  const user = currentUser || {};
  const isSupplier = user.role === 'supplier';

  const page = document.getElementById('page-profile');
  page.innerHTML = `
    <div style="padding:24px;max-width:800px;margin:0 auto">
      <div class="card" style="padding:0;overflow:hidden">
        <!-- 头部信息卡 -->
        <div style="background:linear-gradient(135deg,#165DFF 0%,#4080FF 100%);padding:32px;color:white;text-align:center">
          <div style="width:72px;height:72px;border-radius:50%;background:rgba(255,255,255,0.2);display:flex;align-items:center;justify-content:center;margin:0 auto 14px;font-size:32px;font-weight:800">
            ${isSupplier ? '🚚' : '🏫'}
          </div>
          <div style="font-size:20px;font-weight:700;margin-bottom:6px">${user.name || '未知用户'}</div>
          <div style="font-size:14px;opacity:0.85">${isSupplier ? user.company || '供应商' : '教体局管理员'}</div>
          <div style="margin-top:10px;display:inline-block;padding:4px 14px;border-radius:12px;background:rgba(255,255,255,0.2);font-size:12px">
            ${isSupplier ? '🚚 供应商账号' : '🏫 管理员账号'}
          </div>
        </div>

        <!-- 信息列表 -->
        <div style="padding:24px">
          <div style="font-size:15px;font-weight:700;color:#1D2129;margin-bottom:16px">基本信息</div>
          ${isSupplier ? `
            <div style="display:grid;gap:12px">
              <div style="display:flex;justify-content:space-between;padding:12px 16px;background:#F7F8FA;border-radius:8px">
                <span style="color:#86909C;font-size:13px">供应商名称</span>
                <span style="font-size:14px;font-weight:600">${user.company || '—'}</span>
              </div>
              <div style="display:flex;justify-content:space-between;padding:12px 16px;background:#F7F8FA;border-radius:8px">
                <span style="color:#86909C;font-size:13px">登录账号</span>
                <span style="font-size:14px;font-weight:600">${user.username || '—'}</span>
              </div>
              <div style="display:flex;justify-content:space-between;padding:12px 16px;background:#F7F8FA;border-radius:8px">
                <span style="color:#86909C;font-size:13px">供应品类</span>
                <span style="font-size:14px;font-weight:600">${user.categories || '—'}</span>
              </div>
              <div style="display:flex;justify-content:space-between;padding:12px 16px;background:#F7F8FA;border-radius:8px">
                <span style="color:#86909C;font-size:13px">联系电话</span>
                <span style="font-size:14px;font-weight:600">${user.phone || '—'}</span>
              </div>
              <div style="display:flex;justify-content:space-between;padding:12px 16px;background:#F7F8FA;border-radius:8px">
                <span style="color:#86909C;font-size:13px">状态</span>
                <span style="font-size:14px;font-weight:600;color:#00B42A">● 已激活</span>
              </div>
            </div>
          ` : `
            <div style="display:grid;gap:12px">
              <div style="display:flex;justify-content:space-between;padding:12px 16px;background:#F7F8FA;border-radius:8px">
                <span style="color:#86909C;font-size:13px">用户名</span>
                <span style="font-size:14px;font-weight:600">${user.username || 'admin'}</span>
              </div>
              <div style="display:flex;justify-content:space-between;padding:12px 16px;background:#F7F8FA;border-radius:8px">
                <span style="color:#86909C;font-size:13px">角色</span>
                <span style="font-size:14px;font-weight:600">超级管理员</span>
              </div>
              <div style="display:flex;justify-content:space-between;padding:12px 16px;background:#F7F8FA;border-radius:8px">
                <span style="color:#86909C;font-size:13px">管辖范围</span>
                <span style="font-size:14px;font-weight:600">南郑区全境</span>
              </div>
            </div>
          `}

          <!-- 修改密码 -->
          <div style="margin-top:24px;padding-top:20px;border-top:1px solid #E5E6EB">
            <div style="font-size:15px;font-weight:700;color:#1D2129;margin-bottom:16px">修改密码</div>
            <div style="display:grid;gap:12px;max-width:400px">
              <div class="form-group">
                <label class="form-label">当前密码</label>
                <input class="form-control" type="password" id="profileOldPwd" placeholder="请输入当前密码">
              </div>
              <div class="form-group">
                <label class="form-label">新密码</label>
                <input class="form-control" type="password" id="profileNewPwd" placeholder="请输入新密码（至少6位）">
              </div>
              <div class="form-group">
                <label class="form-label">确认新密码</label>
                <input class="form-control" type="password" id="profileConfirmPwd" placeholder="请再次输入新密码">
              </div>
              <button class="btn btn-primary" style="width:fit-content;padding:8px 24px" onclick="changePassword()">确认修改</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function changePassword() {
  const oldPwd = document.getElementById('profileOldPwd').value;
  const newPwd = document.getElementById('profileNewPwd').value;
  const confirmPwd = document.getElementById('profileConfirmPwd').value;

  if (!oldPwd || !newPwd || !confirmPwd) {
    showToast('请填写完整信息', 'warning');
    return;
  }
  if (oldPwd !== currentUser.password) {
    showToast('当前密码不正确', 'error');
    return;
  }
  if (newPwd.length < 6) {
    showToast('新密码至少6位', 'warning');
    return;
  }
  if (newPwd !== confirmPwd) {
    showToast('两次输入的新密码不一致', 'warning');
    return;
  }

  // 更新密码
  currentUser.password = newPwd;
  // 同步到 accounts 列表
  if (typeof accounts !== 'undefined') {
    const acc = accounts.find(a => a.username === currentUser.username);
    if (acc) acc.password = newPwd;
  }
  showToast('密码修改成功', 'success');
  // 清空输入框
  document.getElementById('profileOldPwd').value = '';
  document.getElementById('profileNewPwd').value = '';
  document.getElementById('profileConfirmPwd').value = '';
}
