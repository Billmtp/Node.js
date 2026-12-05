const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_KEY = process.env.ADMIN_KEY || 'admin123';

let totalRequests = 0;
const routeCounts = {};
const accessLogs = [];

// Middleware 1: Ghi nhật ký (thời gian, phương thức HTTP, đường dẫn)
app.use((req, res, next) => {
  const time = new Date().toLocaleString('vi-VN');
  const entry = { time, method: req.method, url: req.originalUrl };
  accessLogs.unshift(entry);
  if (accessLogs.length > 50) accessLogs.pop();
  console.log(`[LOG] ${time} | ${req.method} ${req.originalUrl}`);
  next();
});

// Middleware 2: Đếm số lượng yêu cầu gửi đến máy chủ
app.use((req, res, next) => {
  totalRequests += 1;
  routeCounts[req.path] = (routeCounts[req.path] || 0) + 1;
  next();
});

// Middleware 3: Kiểm soát truy cập trang quản trị (/admin)
function requireAdminKey(req, res, next) {
  const key = req.query.key || req.headers['x-access-key'];
  if (key !== ADMIN_KEY) {
    return res.status(403).send(layout('403 Forbidden', `
      <div class="card err">
        <span class="badge err-badge">HTTP 403 · Forbidden</span>
        <h1>Truy cập bị từ chối</h1>
        <p>Bạn cần cung cấp mã truy cập hợp lệ để vào khu vực quản trị.</p>
        <p>Thử truy cập với mã giả lập: <a href="/admin?key=${ADMIN_KEY}"><code>/admin?key=${ADMIN_KEY}</code></a></p>
      </div>
    `));
  }
  next();
}

function layout(title, content) {
  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} | Giám sát truy cập</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Segoe UI', Arial, sans-serif; background: #f1f5f9; color: #0f172a; }
    header { background: #0f172a; color: #fff; padding: 14px 24px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; }
    nav a { color: #38bdf8; text-decoration: none; margin-left: 14px; font-weight: 600; }
    main { max-width: 900px; margin: 28px auto; padding: 0 20px; }
    .card { background: #fff; border-radius: 12px; padding: 24px; box-shadow: 0 4px 12px rgba(15,23,42,0.06); margin-bottom: 18px; }
    .err { border-left: 5px solid #dc2626; }
    .badge { display: inline-block; background: #dbeafe; color: #1d4ed8; padding: 4px 12px; border-radius: 999px; font-size: 13px; font-weight: 600; margin-bottom: 10px; }
    .err-badge { background: #fee2e2; color: #b91c1c; }
    table { width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 14px; }
    th, td { border: 1px solid #e2e8f0; padding: 8px 10px; text-align: left; }
    th { background: #f8fafc; }
    footer { text-align: center; padding: 18px; color: #64748b; font-size: 13px; }
  </style>
</head>
<body>
  <header>
    <div><strong>📡 Hệ Thống Giám Sát Truy Cập</strong> · Bài 04 - Bt03</div>
    <nav>
      <a href="/">Trang chủ</a>
      <a href="/news">Tin tức</a>
      <a href="/stats">Thống kê</a>
      <a href="/admin">Admin (403)</a>
      <a href="/admin?key=${ADMIN_KEY}">Admin (Hợp lệ)</a>
    </nav>
  </header>
  <main>${content}</main>
  <footer>Sinh viên: Lê Trần Thạnh (CD-CNTT18B27) · Tổng lượt truy cập: ${totalRequests}</footer>
</body>
</html>`;
}

app.get('/', (req, res) => {
  res.status(200).send(layout('Trang chủ', `
    <div class="card">
      <span class="badge">HTTP 200 · OK</span>
      <h1>Chào mừng đến với Hệ thống Giám sát Truy cập</h1>
      <p style="margin-top:10px;">Mọi yêu cầu gửi tới máy chủ đều được Middleware ghi nhật ký (thời gian, phương thức HTTP, đường dẫn) và thống kê tự động.</p>
      <p style="margin-top:8px;">Tổng số yêu cầu đã ghi nhận: <strong>${totalRequests}</strong></p>
    </div>
  `));
});

app.get('/news', (req, res) => {
  res.status(200).send(layout('Tin tức', `
    <div class="card">
      <span class="badge">HTTP 200 · OK</span>
      <h1>Tin tức Công nghệ</h1>
      <ul style="margin:12px 0 0 20px; line-height:1.8;">
        <li>Express.js tiếp tục là framework backend phổ biến nhất hệ sinh thái Node.js.</li>
        <li>Middleware giúp tách bạch logic ghi nhật ký, đếm truy cập và xác thực quyền.</li>
        <li>Giám sát Server Logs giúp phát hiện sớm lỗi HTTP 403/404 và bất thường hệ thống.</li>
      </ul>
    </div>
  `));
});

app.get('/admin', requireAdminKey, (req, res) => {
  res.status(200).send(layout('Quản trị', `
    <div class="card">
      <span class="badge">HTTP 200 · Authorized</span>
      <h1>Trang Quản Trị Hệ Thống</h1>
      <p style="margin-top:10px;">Xác thực mã truy cập thành công! Quản trị viên: <strong>Lê Trần Thạnh (CD-CNTT18B27)</strong>.</p>
      <p style="margin-top:8px;">Tổng số lượt truy cập hiện tại: <strong>${totalRequests}</strong></p>
    </div>
  `));
});

app.get('/stats', (req, res) => {
  const routeRows = Object.entries(routeCounts)
    .map(([path, count]) => `<tr><td><code>${path}</code></td><td>${count}</td></tr>`)
    .join('');
  const logRows = accessLogs.slice(0, 15)
    .map(l => `<tr><td>${l.time}</td><td><strong>${l.method}</strong></td><td><code>${l.url}</code></td></tr>`)
    .join('');

  res.status(200).send(layout('Thống kê truy cập', `
    <div class="card">
      <span class="badge">HTTP 200 · Statistics</span>
      <h1>Thống kê & Nhật ký truy cập</h1>
      <p style="margin-top:8px;">Tổng số yêu cầu gửi đến máy chủ: <strong>${totalRequests}</strong></p>
      <h3 style="margin-top:16px;">Số lượt theo đường dẫn</h3>
      <table><thead><tr><th>Đường dẫn</th><th>Số lượt</th></tr></thead><tbody>${routeRows}</tbody></table>
      <h3 style="margin-top:18px;">Nhật ký truy cập gần nhất</h3>
      <table><thead><tr><th>Thời gian</th><th>Phương thức</th><th>Đường dẫn</th></tr></thead><tbody>${logRows}</tbody></table>
    </div>
  `));
});

app.use((req, res) => {
  res.status(404).send(layout('404 Not Found', `
    <div class="card err">
      <span class="badge err-badge">HTTP 404 · Not Found</span>
      <h1>404 — Không tìm thấy trang</h1>
      <p style="margin-top:10px;">Đường dẫn <code>${req.originalUrl}</code> không tồn tại.</p>
    </div>
  `));
});

app.listen(PORT, () => {
  console.log(`[Bài 04 - Bt03] Hệ thống giám sát truy cập chạy tại http://localhost:${PORT}`);
});
