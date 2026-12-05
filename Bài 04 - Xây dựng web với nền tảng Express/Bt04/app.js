const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));

function xepLoai(dtb) {
  if (dtb >= 9.0) return 'Xuất sắc';
  if (dtb >= 8.0) return 'Giỏi';
  if (dtb >= 6.5) return 'Khá';
  if (dtb >= 5.0) return 'Trung bình';
  return 'Yếu';
}

app.get('/', (req, res) => {
  res.render('index', { result: null, error: null, form: {} });
});

app.post('/calculate', (req, res, next) => {
  const hoTen = (req.body.hoTen || '').trim();
  const tx = Number(req.body.thuongXuyen);
  const gk = Number(req.body.giuaKy);
  const ck = Number(req.body.cuoiKy);

  if (!hoTen) {
    const err = new Error('Vui lòng nhập họ tên sinh viên.');
    err.status = 400;
    return next(err);
  }
  const scores = [
    { label: 'Điểm thường xuyên', val: tx, raw: req.body.thuongXuyen },
    { label: 'Điểm giữa kỳ', val: gk, raw: req.body.giuaKy },
    { label: 'Điểm cuối kỳ', val: ck, raw: req.body.cuoiKy }
  ];
  for (const s of scores) {
    if (s.raw === '' || s.raw === undefined || isNaN(s.val) || s.val < 0 || s.val > 10) {
      const err = new Error(`${s.label} phải là số hợp lệ trong khoảng 0 đến 10.`);
      err.status = 400;
      return next(err);
    }
  }

  const dtb = Number((tx * 0.2 + gk * 0.3 + ck * 0.5).toFixed(2));
  const loai = xepLoai(dtb);

  res.render('index', {
    result: { hoTen, tx, gk, ck, dtb, loai },
    error: null,
    form: req.body
  });
});

// Middleware xử lý lỗi đầu vào và lỗi máy chủ
app.use((err, req, res, next) => {
  const status = err.status || 500;
  console.error(`[ERROR ${status}] ${err.message}`);
  res.status(status).render('index', {
    result: null,
    error: err.message || 'Đã xảy ra lỗi trên máy chủ.',
    form: req.body || {}
  });
});

app.listen(PORT, () => {
  console.log(`[Bài 04 - Bt04] Ứng dụng tính điểm học tập chạy tại http://localhost:${PORT}`);
});
