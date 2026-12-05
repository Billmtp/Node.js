const express = require('express');
const path = require('path');
const bookRoutes = require('./routes/bookRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Middleware ghi nhật ký truy cập
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleString('vi-VN')}] ${req.method} ${req.originalUrl}`);
  next();
});

app.get('/', (req, res) => res.redirect('/books'));
app.use('/books', bookRoutes);

// Xử lý 404
app.use((req, res, next) => {
  const err = new Error(`Đường dẫn "${req.originalUrl}" không tồn tại.`);
  err.status = 404;
  next(err);
});

// Middleware xử lý lỗi tập trung
app.use((err, req, res, next) => {
  const status = err.status || 500;
  console.error(`[ERROR ${status}] ${err.message}`);
  res.status(status).render('error', { status, message: err.message });
});

app.listen(PORT, () => {
  console.log(`[Bài 04 - Bt05] Website quản lý thư viện MVC chạy tại http://localhost:${PORT}/books`);
});
