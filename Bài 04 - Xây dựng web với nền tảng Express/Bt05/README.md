# BÀI 04 (BT05) — BÀI 05. XÂY DỰNG WEBSITE QUẢN LÝ THƯ VIỆN (MVC)

## 📌 Yêu cầu đề bài
> - Tổ chức mã nguồn theo mô hình MVC: `models/`, `views/`, `controllers/`, `routes/`.
> - Tạo dữ liệu ít nhất 10 quyển sách gồm mã, tên, tác giả, thể loại, năm xuất bản và số lượng.
> - Xây dựng đầy đủ chức năng: xem danh sách, xem chi tiết, thêm, sửa, xóa và tìm kiếm sách.
> - Xây dựng giao diện bằng Template Engine (Pug) kết hợp HTML/CSS.
> - Sử dụng Middleware ghi nhật ký và xử lý lỗi; kiểm tra tính hợp lệ dữ liệu.

## 👨‍🎓 Thông tin sinh viên
* **Họ và tên:** Lê Trần Thạnh · **MSSV:** CD-CNTT18B27 · **Lớp:** CĐ-CNTT18B

---

## 🛠️ Cấu trúc thư mục MVC
```
Bt05/
├── app.js
├── package.json
├── models/bookModel.js
├── controllers/bookController.js
├── routes/bookRoutes.js
├── views/ (layout.pug, index.pug, detail.pug, form.pug, error.pug)
└── public/style.css
```

---

## 🚀 Phần 1: Các bước thực hiện và kết quả trên localhost

```powershell
cd "c:\baitap\Bài 04 - Xây dựng web với nền tảng Express\Bt05"
npm install
node app.js
```

### 1. Danh sách 10 quyển sách (`/books`)
![Danh sách sách](./list.png)

### 2. Xem chi tiết sách (`/books/S01`)
![Chi tiết sách](./detail.png)

### 3. Biểu mẫu thêm sách mới (`/books/new`)
![Thêm sách mới](./create_form.png)

### 4. Chỉnh sửa sách (`/books/S01/edit`)
![Chỉnh sửa sách](./edit_form.png)

### 5. Tìm kiếm sách (`/books?q=Node`)
![Tìm kiếm sách](./search.png)

### 6. Xử lý lỗi khi không tìm thấy sách (`/books/S99` — HTTP 404)
![Lỗi 404](./error_404.png)

---

## 🌐 Phần 2: Triển khai trên Free Host (Render) & Kiểm thử
1. Vào [https://dashboard.render.com/](https://dashboard.render.com/) → **New +** → **Web Service** → chọn repo `Billmtp/Node.js`.
2. Cấu hình:
   * **Root Directory:** `Bài 04 - Xây dựng web với nền tảng Express/Bt05`
   * **Build Command:** `npm install`
   * **Start Command:** `node app.js`
3. Sau khi triển khai, chia sẻ đường dẫn công khai để các bạn học kiểm thử các chức năng thêm/sửa/xóa/tìm kiếm, ghi nhận phản hồi về giao diện và kiểm tra hợp lệ dữ liệu (năm xuất bản, số lượng, trùng mã sách).
