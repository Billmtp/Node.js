const Book = require('../models/bookModel');

function validateBook(body, isCreate = false) {
  const id = (body.id || '').trim();
  const title = (body.title || '').trim();
  const author = (body.author || '').trim();
  const category = (body.category || '').trim();
  const year = Number(body.year);
  const quantity = Number(body.quantity);

  if (isCreate && !id) return 'Vui lòng nhập mã sách.';
  if (isCreate && Book.getById(id)) return `Mã sách "${id}" đã tồn tại.`;
  if (!title) return 'Vui lòng nhập tên sách.';
  if (!author) return 'Vui lòng nhập tên tác giả.';
  if (!category) return 'Vui lòng nhập thể loại.';
  if (!Number.isInteger(year) || year < 1900 || year > 2030) return 'Năm xuất bản không hợp lệ (1900 - 2030).';
  if (!Number.isInteger(quantity) || quantity < 0) return 'Số lượng phải là số nguyên lớn hơn hoặc bằng 0.';
  return null;
}

exports.listBooks = (req, res) => {
  const q = (req.query.q || '').trim();
  const list = q ? Book.search(q) : Book.getAll();
  res.render('index', { books: list, q });
};

exports.detailBook = (req, res, next) => {
  const book = Book.getById(req.params.id);
  if (!book) {
    const err = new Error(`Không tìm thấy sách có mã "${req.params.id}".`);
    err.status = 404;
    return next(err);
  }
  res.render('detail', { book });
};

exports.showCreateForm = (req, res) => {
  res.render('form', { mode: 'create', book: {}, error: null });
};

exports.createBook = (req, res) => {
  const error = validateBook(req.body, true);
  if (error) {
    return res.status(400).render('form', { mode: 'create', book: req.body, error });
  }
  Book.create({
    id: req.body.id.trim(),
    title: req.body.title.trim(),
    author: req.body.author.trim(),
    category: req.body.category.trim(),
    year: Number(req.body.year),
    quantity: Number(req.body.quantity)
  });
  res.redirect('/books');
};

exports.showEditForm = (req, res, next) => {
  const book = Book.getById(req.params.id);
  if (!book) {
    const err = new Error(`Không tìm thấy sách có mã "${req.params.id}" để chỉnh sửa.`);
    err.status = 404;
    return next(err);
  }
  res.render('form', { mode: 'edit', book, error: null });
};

exports.updateBook = (req, res, next) => {
  const existing = Book.getById(req.params.id);
  if (!existing) {
    const err = new Error(`Không tìm thấy sách có mã "${req.params.id}".`);
    err.status = 404;
    return next(err);
  }
  const error = validateBook(req.body, false);
  if (error) {
    return res.status(400).render('form', { mode: 'edit', book: { ...req.body, id: existing.id }, error });
  }
  Book.update(existing.id, {
    title: req.body.title.trim(),
    author: req.body.author.trim(),
    category: req.body.category.trim(),
    year: Number(req.body.year),
    quantity: Number(req.body.quantity)
  });
  res.redirect(`/books/${existing.id}`);
};

exports.deleteBook = (req, res, next) => {
  const deleted = Book.remove(req.params.id);
  if (!deleted) {
    const err = new Error(`Không tìm thấy sách có mã "${req.params.id}" để xóa.`);
    err.status = 404;
    return next(err);
  }
  res.redirect('/books');
};
