#!/bin/bash
# 南郑食堂智慧监管平台 - 原型本地服务器
# 双击此文件启动，浏览器将自动打开

DIR="$(cd "$(dirname "$0")" && pwd)"
PORT=8899
URL="http://localhost:${PORT}/index.html"

# 检查端口是否已被占用
if lsof -i :${PORT} > /dev/null 2>&1; then
    # 端口已占用，直接打开浏览器
    open "${URL}"
    echo "✅ 服务器已在运行"
    echo "📍 访问地址: ${URL}"
    echo ""
    echo "按回车键退出..."
    read
    exit 0
fi

# 启动服务器
echo "========================================="
echo "  南郑食堂智慧监管平台 - 原型服务器"
echo "========================================="
echo ""
echo "📍 访问地址: ${URL}"
echo "📱 局域网访问: http://$(ipconfig getifaddr en0 2>/dev/null || echo "127.0.0.1"):${PORT}/index.html"
echo ""
echo "⏹  关闭此窗口即可停止服务器"
echo "========================================="
echo ""

# 延迟打开浏览器（等服务器启动）
(sleep 1 && open "${URL}") &

# 启动 HTTP 服务器
cd "$DIR"
python3 -m http.server ${PORT}
