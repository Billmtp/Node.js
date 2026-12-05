const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

const products = [
  { id: 'SP01', name: 'Laptop Dell Inspiron 15', price: 15500000, category: 'Laptop' },
  { id: 'SP02', name: 'MacBook Air M2', price: 24900000, category: 'Laptop' },
  { id: 'SP03', name: 'Chuột Logitech G304', price: 790000, category: 'Phụ kiện' },
  { id: 'SP04', name: 'Bàn phím cơ Keychron K2', price: 1850000, category: 'Phụ kiện' },
  { id: 'SP05', name: 'Màn hình LG UltraGear 24 inch', price: 3650000, category: 'Màn hình' },
  { id: 'SP06', name: 'Tai nghe Sony WH-1000XM5', price: 7490000, category: 'Âm thanh' },
  { id: 'SP07', name: 'Ổ cứng SSD Samsung 1TB', price: 2290000, category: 'Linh kiện' },
  { id: 'SP08', name: 'RAM Kingston Fury 16GB', price: 1150000, category: 'Linh kiện' },
  { id: 'SP09', name: 'Webcam Logitech C922 Pro', price: 2100000, category: 'Phụ kiện' },
  { id: 'SP10', name: 'Loa Bluetooth JBL Flip 6', price: 2690000, category: 'Âm thanh' },
  { id: 'SP11', name: 'Laptop ASUS Vivobook 14', price: 13200000, category: 'Laptop' }
];

const formatVND = (n) => n.toLocaleString('vi-VN') + ' ₫';

function layout(title, body) {
  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} | Tra cứu sản phẩm</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Segoe UI', Arial, sans-serif; background: #f1f5f9; color: #0f172a; }
    header { background: #0f172a; color: #fff; padding: 16px 24px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; }
    header a { color: #38bdf8; text-decoration: none; font-weight: 600; margin-left: 14px; }
    main { max-width: 980px; margin: 28px auto; padding: 0 20px; }
    .toolbar { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 20px; }
    form { display: flex; gap: 8px; background: #fff; padding: 10px 12px; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.06); }
    input { padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 14px; }
    button, .btn { background: #0284c7; color: #fff; border: none; padding: 8px 14px; border-radius: 6px; cursor: pointer; text-decoration: none; font-size: 14px; font-weight: 600; display: inline-block; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 16px; }
    .card { background: #fff; border-radius: 12px; padding: 18px; box-shadow: 0 4px 12px rgba(15,23,42,0.06); border: 1px solid #e2e8f0; }
    .cat { display: inline-block; font-size: 12px; background: #e0f2fe; color: #0369a1; padding: 3px 10px; border-radius: 999px; margin-bottom: 8px; font-weight: 600; }
    .price { color: #dc2626; font-size: 18px; font-weight: 700; margin: 10px 0; }
    .empty { background: #fff; padding: 32px; border-radius: 12px; text-align: center; border: 1px solid #fecaca; color: #b91c1c; }
    footer { text-align: center; padding: 20px; color: #64748b; font-size: 13px; }
  </style>
</head>
<body>
  <header>
    <div><strong>🛒 Website Tra Cứu Sản Phẩm</strong> · Bài 04 - Bt02</div>
    <nav>
      <a href="/products">Danh sách</a>
      <a href="/search?name=Laptop">Tìm "Laptop"</a>
      <a href="/filter?maxPrice=3000000">Giá ≤ 3tr</a>
    </nav>
  </header>
  <main>
    <div class="toolbar">
      <form action="/search" method="get">
        <input type="text" name="name" placeholder="Tìm theo tên sản phẩm..." required />
        <button type="submit">Tìm kiếm</button>
      </form>
      <form action="/filter" method="get">
        <input type="number" name="maxPrice" placeholder="Giá tối đa (VNĐ)..." required />
        <button type="submit">Lọc theo giá</button>
      </form>
    </div>
    ${body}
  </main>
  <footer>Sinh viên: Lê Trần Thạnh (CD-CNTT18B27) · Lớp CĐ-CNTT18B</footer>
</body>
</html>`;
}

function renderList(heading, list) {
  if (list.length === 0) {
    return `<div class="empty"><h2>Không tìm thấy sản phẩm phù hợp</h2><p style="margin:10px 0;">Vui lòng thử từ khóa hoặc mức giá khác.</p><a class="btn" href="/products">Xem toàn bộ sản phẩm</a></div>`;
  }
  const cards = list.map(p => `
    <div class="card">
      <span class="cat">${p.category} · ${p.id}</span>
      <h3>${p.name}</h3>
      <div class="price">${formatVND(p.price)}</div>
      <a class="btn" href="/products/${p.id}">Xem chi tiết →</a>
    </div>
  `).join('');
  return `<h2 style="margin-bottom:14px;">${heading} (${list.length} sản phẩm)</h2><div class="grid">${cards}</div>`;
}

app.get('/', (req, res) => res.redirect('/products'));

app.get('/products', (req, res) => {
  res.send(layout('Danh sách sản phẩm', renderList('Danh sách tất cả sản phẩm', products)));
});

app.get('/products/:id', (req, res) => {
  const item = products.find(p => p.id.toLowerCase() === req.params.id.toLowerCase());
  if (!item) {
    return res.status(404).send(layout('Không tìm thấy sản phẩm', `
      <div class="empty">
        <h2>404 — Không tìm thấy sản phẩm có mã "${req.params.id}"</h2>
        <p style="margin:12px 0;">Sản phẩm không tồn tại trong hệ thống.</p>
        <a class="btn" href="/products">← Quay lại danh sách</a>
      </div>
    `));
  }
  res.send(layout(item.name, `
    <div class="card" style="max-width:560px; margin:0 auto;">
      <span class="cat">${item.category}</span>
      <h1 style="margin:8px 0;">${item.name}</h1>
      <p><strong>Mã sản phẩm:</strong> ${item.id}</p>
      <p><strong>Danh mục:</strong> ${item.category}</p>
      <div class="price">${formatVND(item.price)}</div>
      <a class="btn" href="/products">← Quay lại danh sách</a>
    </div>
  `));
});

app.get('/search', (req, res) => {
  const keyword = (req.query.name || '').trim();
  const matched = keyword
    ? products.filter(p => p.name.toLowerCase().includes(keyword.toLowerCase()))
    : [];
  const status = matched.length > 0 ? 200 : 404;
  res.status(status).send(layout(`Tìm kiếm: ${keyword}`, renderList(`Kết quả tìm kiếm cho "${keyword}"`, matched)));
});

app.get('/filter', (req, res) => {
  const maxPrice = Number(req.query.maxPrice);
  if (isNaN(maxPrice) || maxPrice < 0 || !req.query.maxPrice) {
    return res.status(400).send(layout('Giá lọc không hợp lệ', `
      <div class="empty"><h2>Tham số maxPrice không hợp lệ</h2><p style="margin:10px 0;">Ví dụ hợp lệ: <code>/filter?maxPrice=3000000</code></p><a class="btn" href="/products">Quay lại</a></div>
    `));
  }
  const filtered = products.filter(p => p.price <= maxPrice);
  const status = filtered.length > 0 ? 200 : 404;
  res.status(status).send(layout(`Lọc giá ≤ ${formatVND(maxPrice)}`, renderList(`Sản phẩm có giá ≤ ${formatVND(maxPrice)}`, filtered)));
});

app.use((req, res) => {
  res.status(404).send(layout('404 Not Found', `<div class="empty"><h2>404 — Đường dẫn không tồn tại</h2><a class="btn" style="margin-top:12px;" href="/products">Về trang sản phẩm</a></div>`));
});

app.listen(PORT, () => {
  console.log(`[Bài 04 - Bt02] Server tra cứu sản phẩm chạy tại http://localhost:${PORT}/products`);
});
