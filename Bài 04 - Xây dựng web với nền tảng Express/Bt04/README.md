# BÀI 04 (BT04) — BÀI 04. XÂY DỰNG ỨNG DỤNG TÍNH ĐIỂM HỌC TẬP

## 📌 Yêu cầu đề bài
> - Sử dụng Pug để xây dựng giao diện.
> - Tạo biểu mẫu nhập họ tên, điểm thường xuyên, điểm giữa kỳ và điểm cuối kỳ.
> - Sử dụng phương thức `POST` để tiếp nhận dữ liệu.
> - Tính điểm trung bình theo trọng số `20%`, `30%` và `50%`.
> - Hiển thị kết quả điểm trung bình và xếp loại học tập.
> - Kiểm tra dữ liệu đầu vào và xây dựng Middleware xử lý lỗi.

## 👨‍🎓 Thông tin sinh viên
* **Họ và tên:** Lê Trần Thạnh · **MSSV:** CD-CNTT18B27 · **Lớp:** CĐ-CNTT18B

---

## 🚀 Phần 1: Các bước thực hiện và kết quả trên localhost

```powershell
cd "c:\baitap\Bài 04 - Xây dựng web với nền tảng Express\Bt04"
npm install
node app.js
```

### Giao diện biểu mẫu Pug (`http://localhost:3000/`)
![Biểu mẫu tính điểm Pug](./form.png)

* **Kiểm thử POST `/calculate`:** Nhập `Lê Trần Thạnh`, TX = `8`, GK = `8.5`, CK = `9` → Điểm TB = `8 × 0.2 + 8.5 × 0.3 + 9 × 0.5 = 8.65` → Xếp loại **Giỏi**.
* **Kiểm thử Middleware lỗi:** Nhập điểm ngoài khoảng `0–10` hoặc để trống họ tên → Middleware xử lý lỗi trả về `HTTP 400` kèm thông báo lỗi rõ ràng trên giao diện.

---

## 🌐 Phần 2: Triển khai trên Free Host (Render) & Cập nhật qua GitHub
1. Vào [https://dashboard.render.com/](https://dashboard.render.com/) → **New +** → **Web Service** → chọn repo `Billmtp/Node.js`.
2. Cấu hình:
   * **Root Directory:** `Bài 04 - Xây dựng web với nền tảng Express/Bt04`
   * **Build Command:** `npm install`
   * **Start Command:** `node app.js`
3. **Cập nhật tự động (Auto-Deploy):** Bật **Auto-Deploy** cho nhánh `main`; mỗi khi chỉnh sửa mã nguồn và chạy `git push origin main`, Render sẽ tự động build lại và cập nhật phiên bản mới nhất lên hosting.
