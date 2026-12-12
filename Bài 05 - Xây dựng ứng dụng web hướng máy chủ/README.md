# BÀI 05 — BÀI TẬP. XÂY DỰNG RESTFUL API QUẢN LÝ CÔNG VIỆC CÁ NHÂN (`QuanlyCV`)

## 📌 Yêu cầu đề bài
> Xây dựng hệ thống RESTful API quản lý công việc hằng ngày (tiêu đề, mô tả, thời hạn, mức độ ưu tiên, trạng thái) bằng **Express.js** và **MongoDB**, tách riêng `models/`, `controllers/`, `routes/`, trao đổi dữ liệu JSON với mã HTTP `200`, `201`, `400`, `404`, `500` và kiểm thử đầy đủ bằng Postman.

## 👨‍🎓 Thông tin sinh viên
* **Họ và tên:** Lê Trần Thạnh · **MSSV:** CD-CNTT18B27 · **Lớp:** CĐ-CNTT18B
* **Repository GitHub:** https://github.com/Billmtp/Node.js

---

## 🛠️ Cấu trúc thư mục
```
Bài 05 - Xây dựng ứng dụng web hướng máy chủ/
├── app.js
├── package.json
├── config/db.js
├── models/taskModel.js
├── controllers/taskController.js
├── routes/taskRoutes.js
├── public/index.html
├── QuanlyCV.postman_collection.json
└── README.md
```

---

## 🚀 Phần 1: Các bước thực hiện và kết quả kiểm thử trên localhost

### Bước 1: Cài đặt thư viện và khởi chạy server
```powershell
cd "c:\baitap\Bài 05 - Xây dựng ứng dụng web hướng máy chủ"
npm install
node app.js
```

### Bước 2: Danh sách RESTful API Endpoints

| Method | Endpoint | Chức năng | Mã HTTP |
| :--- | :--- | :--- | :---: |
| `GET` | `/api/tasks` | Lấy danh sách công việc | `200` |
| `GET` | `/api/tasks/:id` | Xem chi tiết công việc | `200`, `404` |
| `POST` | `/api/tasks` | Thêm công việc mới | `201`, `400` |
| `PUT` | `/api/tasks/:id` | Cập nhật công việc | `200`, `400`, `404` |
| `DELETE` | `/api/tasks/:id` | Xóa công việc | `200`, `404` |
| `GET` | `/api/tasks?status=completed` | Lọc công việc đã hoàn thành | `200`, `400` |
| `GET` | `/api/tasks?priority=high` | Lọc công việc ưu tiên cao | `200`, `400` |

*(Import file [`QuanlyCV.postman_collection.json`](./QuanlyCV.postman_collection.json) vào Postman để chạy đủ 8 kịch bản kiểm thử, bao gồm trường hợp dữ liệu không hợp lệ `HTTP 400` và không tìm thấy `HTTP 404`.)*

### Bước 3: Kết quả thực tế trên trình duyệt & API

#### 1. Trang tổng quan & kiểm thử API (`http://localhost:3000/`)
![Trang tổng quan API](./api_dashboard.png)

#### 2. Lấy toàn bộ danh sách (`GET /api/tasks`)
![GET /api/tasks](./api_get_all.png)

#### 3. Xem chi tiết công việc (`GET /api/tasks/:id`)
![GET /api/tasks/:id](./api_detail.png)

#### 4. Lọc công việc đã hoàn thành (`GET /api/tasks?status=completed`)
![GET status=completed](./api_filter_completed.png)

#### 5. Lọc công việc ưu tiên cao (`GET /api/tasks?priority=high`)
![GET priority=high](./api_filter_high.png)

---

## 🌐 Phần 2: Triển khai trên Free Host (Render + MongoDB Atlas)

1. **Tạo cơ sở dữ liệu MongoDB Atlas miễn phí:**
   * Đăng ký tại https://www.mongodb.com/atlas → tạo Cluster **M0 Free** → tạo Database User và bật Network Access (`0.0.0.0/0`).
   * Lấy chuỗi kết nối `MONGODB_URI` dạng `mongodb+srv://<user>:<password>@<cluster>.mongodb.net/quanlycv`.
2. **Triển khai Web Service trên Render:**
   * Đăng nhập https://dashboard.render.com/ bằng GitHub (`Billmtp`) → **New +** → **Web Service** → chọn repo `Billmtp/Node.js`.
   * Cấu hình:
     * **Root Directory:** `Bài 05 - Xây dựng ứng dụng web hướng máy chủ`
     * **Build Command:** `npm install`
     * **Start Command:** `node app.js`
     * **Environment Variables:** `MONGODB_URI=<chuỗi kết nối Atlas>`, `DB_NAME=quanlycv`
     * **Instance Type:** `Free`
3. Nhấn **Create Web Service** và kiểm thử đường dẫn công khai `https://<ten-dich-vu>.onrender.com/api/tasks` bằng Postman.
