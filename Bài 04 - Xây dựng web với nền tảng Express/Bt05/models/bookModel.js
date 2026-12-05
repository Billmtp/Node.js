let books = [
  { id: 'S01', title: 'Lập trình Node.js thực chiến', author: 'Nguyễn Văn An', category: 'Công nghệ thông tin', year: 2023, quantity: 12 },
  { id: 'S02', title: 'Cơ sở dữ liệu MongoDB', author: 'Trần Thị Bình', category: 'Cơ sở dữ liệu', year: 2022, quantity: 8 },
  { id: 'S03', title: 'Express.js từ cơ bản đến nâng cao', author: 'Lê Minh Khôi', category: 'Lập trình Web', year: 2024, quantity: 10 },
  { id: 'S04', title: 'JavaScript ES6 hiện đại', author: 'Phạm Quốc Bảo', category: 'Lập trình Web', year: 2023, quantity: 15 },
  { id: 'S05', title: 'Kiến trúc MVC trong ứng dụng Web', author: 'Hoàng Gia Huy', category: 'Kiến trúc phần mềm', year: 2021, quantity: 6 },
  { id: 'S06', title: 'React Native cho người mới bắt đầu', author: 'Đỗ Thanh Tùng', category: 'Lập trình di động', year: 2024, quantity: 9 },
  { id: 'S07', title: 'Cấu trúc dữ liệu và giải thuật', author: 'Vũ Thị Hạnh', category: 'Khoa học máy tính', year: 2020, quantity: 14 },
  { id: 'S08', title: 'Mạng máy tính căn bản', author: 'Ngô Đức Mạnh', category: 'Hệ thống mạng', year: 2021, quantity: 7 },
  { id: 'S09', title: 'Thiết kế giao diện HTML & CSS', author: 'Bùi Lan Anh', category: 'Thiết kế Web', year: 2022, quantity: 11 },
  { id: 'S10', title: 'Git & GitHub cho lập trình viên', author: 'Lê Trần Thạnh', category: 'Công cụ phát triển', year: 2025, quantity: 20 }
];

module.exports = {
  getAll: () => books,
  getById: (id) => books.find(b => b.id.toLowerCase() === String(id).toLowerCase()),
  search: (q) => {
    const key = (q || '').trim().toLowerCase();
    if (!key) return books;
    return books.filter(
      b =>
        b.title.toLowerCase().includes(key) ||
        b.author.toLowerCase().includes(key) ||
        b.category.toLowerCase().includes(key) ||
        b.id.toLowerCase().includes(key)
    );
  },
  create: (book) => {
    books.unshift(book);
    return book;
  },
  update: (id, data) => {
    const idx = books.findIndex(b => b.id.toLowerCase() === String(id).toLowerCase());
    if (idx === -1) return null;
    books[idx] = { ...books[idx], ...data, id: books[idx].id };
    return books[idx];
  },
  remove: (id) => {
    const prev = books.length;
    books = books.filter(b => b.id.toLowerCase() !== String(id).toLowerCase());
    return books.length < prev;
  }
};
