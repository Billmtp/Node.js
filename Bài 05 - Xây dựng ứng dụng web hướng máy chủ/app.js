const express = require('express');
const path = require('path');
const { connectDB } = require('./config/db');
const Task = require('./models/taskModel');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Middleware ghi log API
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString('vi-VN')}] ${req.method} ${req.originalUrl}`);
  next();
});

// Gắn tuyến đường RESTful API
app.use('/api/tasks', taskRoutes);

// Xử lý lỗi JSON không hợp lệ
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ success: false, message: 'JSON gửi lên không đúng cú pháp.' });
  }
  console.error('[SERVER ERROR]', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Lỗi máy chủ nội bộ (HTTP 500).'
  });
});

// Xử lý route không tồn tại (404)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Endpoint "${req.method} ${req.originalUrl}" không tồn tại.`
  });
});

async function start() {
  await connectDB();
  await Task.seedIfEmpty();
  app.listen(PORT, () => {
    console.log('======================================================================');
    console.log('   BÀI 05: RESTFUL API QUẢN LÝ CÔNG VIỆC CÁ NHÂN (QuanlyCV)          ');
    console.log('======================================================================');
    console.log('👤 Sinh viên thực hiện : Lê Trần Thạnh (MSSV: CD-CNTT18B27)');
    console.log(`🚀 API đang chạy tại   : http://localhost:${PORT}/api/tasks`);
    console.log('======================================================================');
  });
}

start();
