# BÀI 04 (BT03) — BÀI 03. XÂY DỰNG HỆ THỐNG GIÁM SÁT TRUY CẬP

## 📌 Yêu cầu đề bài
> - Xây dựng các trang `/`, `/news`, `/admin`, `/stats`.
> - Tạo Middleware ghi nhật ký gồm thời gian, phương thức HTTP và đường dẫn truy cập.
> - Tạo Middleware đếm số lượng yêu cầu gửi đến máy chủ.
> - Kiểm soát truy cập trang quản trị bằng mã truy cập giả lập (`?key=admin123`).
> - Xử lý các trạng thái HTTP `200`, `403` và `404`.
> - Quan sát Server Logs trên hosting khi người dùng truy cập ứng dụng.

## 👨‍🎓 Thông tin sinh viên
* **Họ và tên:** Lê Trần Thạnh · **MSSV:** CD-CNTT18B27 · **Lớp:** CĐ-CNTT18B

---

## 🚀 Phần 1: Các bước thực hiện và kết quả trên localhost

```powershell
cd "c:\baitap\Bài 04 - Xây dựng web với nền tảng Express\Bt03"
npm install
node app.js
```

### 1. Trang chủ (`/`) — HTTP 200
![Trang chủ](./home.png)

### 2. Trang tin tức (`/news`) — HTTP 200
![Trang tin tức](./news.png)

### 3. Trang quản trị thiếu/sai mã (`/admin`) — HTTP 403 Forbidden
![Admin 403](./admin_403.png)

### 4. Trang quản trị hợp lệ (`/admin?key=admin123`) — HTTP 200
![Admin 200](./admin_200.png)

### 5. Đường dẫn không tồn tại (`/khong-ton-tai`) — HTTP 404
![Lỗi 404](./notfound_404.png)

### 6. Thống kê & Nhật ký truy cập (`/stats`)
![Thống kê truy cập](./stats.png)

---

## 🌐 Phần 2: Triển khai trên Free Host (Render) & Quan sát Server Logs
1. Vào [https://dashboard.render.com/](https://dashboard.render.com/) → **New +** → **Web Service** → chọn repo `Billmtp/Node.js`.
2. Cấu hình:
   * **Root Directory:** `Bài 04 - Xây dựng web với nền tảng Express/Bt03`
   * **Build Command:** `npm install`
   * **Start Command:** `node app.js`
   * **Environment Variable (tùy chọn):** `ADMIN_KEY=admin123`
3. Sau khi deploy, mở tab **Logs** trên Render Dashboard và truy cập các route `/`, `/news`, `/admin`, `/stats` để quan sát trực tiếp dòng log `[LOG] <thời gian> | <METHOD> <URL>`.
