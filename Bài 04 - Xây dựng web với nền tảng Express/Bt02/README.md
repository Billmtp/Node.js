# BÀI 04 (BT02) — BÀI 02. XÂY DỰNG WEBSITE TRA CỨU SẢN PHẨM

## 📌 Yêu cầu đề bài
> - Tạo mảng dữ liệu ít nhất 10 sản phẩm gồm mã, tên, giá và danh mục.
> - Hiển thị danh sách sản phẩm tại `/products`.
> - Xem chi tiết sản phẩm tại `/products/:id`.
> - Tìm kiếm theo tên tại `/search?name=...`.
> - Lọc sản phẩm theo giá tại `/filter?maxPrice=...`.
> - Xử lý trường hợp không tìm thấy sản phẩm.

## 👨‍🎓 Thông tin sinh viên
* **Họ và tên:** Lê Trần Thạnh · **MSSV:** CD-CNTT18B27 · **Lớp:** CĐ-CNTT18B

---

## 🚀 Phần 1: Các bước thực hiện và kết quả trên localhost

```powershell
cd "c:\baitap\Bài 04 - Xây dựng web với nền tảng Express\Bt02"
npm install
node app.js
```

### 1. Danh sách sản phẩm (`/products`)
![Danh sách sản phẩm](./products.png)

### 2. Chi tiết sản phẩm (`/products/SP01`)
![Chi tiết sản phẩm](./detail.png)

### 3. Tìm kiếm theo tên (`/search?name=Laptop`)
![Tìm kiếm sản phẩm](./search.png)

### 4. Lọc theo giá tối đa (`/filter?maxPrice=3000000`)
![Lọc sản phẩm theo giá](./filter.png)

### 5. Xử lý không tìm thấy sản phẩm (`/products/SP99` — HTTP 404)
![Không tìm thấy sản phẩm](./notfound.png)

---

## 🌐 Phần 2: Triển khai trên Free Host (Render)
1. Đăng nhập [https://dashboard.render.com/](https://dashboard.render.com/) bằng GitHub (`Billmtp`).
2. Chọn **New +** → **Web Service** → chọn repo `Billmtp/Node.js`.
3. Cấu hình:
   * **Root Directory:** `Bài 04 - Xây dựng web với nền tảng Express/Bt02`
   * **Build Command:** `npm install`
   * **Start Command:** `node app.js`
   * **Instance Type:** `Free`
4. Nhấn **Create Web Service** để triển khai và truy cập đường dẫn công khai `https://<ten-dich-vu>.onrender.com/products`.
