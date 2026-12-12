const Task = require('../models/taskModel');

function validatePayload(body, isUpdate = false) {
  if (!isUpdate) {
    if (!body.title || typeof body.title !== 'string' || !body.title.trim()) {
      return 'Trường "title" (tiêu đề công việc) là bắt buộc và không được để trống.';
    }
  } else if (body.title !== undefined && (typeof body.title !== 'string' || !body.title.trim())) {
    return 'Trường "title" không hợp lệ.';
  }

  if (body.priority !== undefined && !Task.VALID_PRIORITIES.includes(body.priority)) {
    return `Trường "priority" chỉ chấp nhận: ${Task.VALID_PRIORITIES.join(', ')}.`;
  }

  if (body.status !== undefined && !Task.VALID_STATUSES.includes(body.status)) {
    return `Trường "status" chỉ chấp nhận: ${Task.VALID_STATUSES.join(', ')}.`;
  }

  if (body.dueDate !== undefined && body.dueDate !== '' && isNaN(Date.parse(body.dueDate))) {
    return 'Trường "dueDate" phải đúng định dạng ngày (VD: YYYY-MM-DD).';
  }

  return null;
}

exports.getTasks = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status) {
      if (!Task.VALID_STATUSES.includes(req.query.status)) {
        return res.status(400).json({
          success: false,
          message: `Tham số status không hợp lệ. Chỉ chấp nhận: ${Task.VALID_STATUSES.join(', ')}.`
        });
      }
      filter.status = req.query.status;
    }
    if (req.query.priority) {
      if (!Task.VALID_PRIORITIES.includes(req.query.priority)) {
        return res.status(400).json({
          success: false,
          message: `Tham số priority không hợp lệ. Chỉ chấp nhận: ${Task.VALID_PRIORITIES.join(', ')}.`
        });
      }
      filter.priority = req.query.priority;
    }

    const tasks = await Task.findAll(filter);
    res.status(200).json({ success: true, count: tasks.length, data: tasks });
  } catch (err) {
    next(err);
  }
};

exports.getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: `Không tìm thấy công việc với id: ${req.params.id}`
      });
    }
    res.status(200).json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
};

exports.createTask = async (req, res, next) => {
  try {
    const error = validatePayload(req.body || {}, false);
    if (error) {
      return res.status(400).json({ success: false, message: error });
    }
    const created = await Task.create(req.body);
    res.status(201).json({ success: true, message: 'Thêm công việc thành công.', data: created });
  } catch (err) {
    next(err);
  }
};

exports.updateTask = async (req, res, next) => {
  try {
    const error = validatePayload(req.body || {}, true);
    if (error) {
      return res.status(400).json({ success: false, message: error });
    }
    const updated = await Task.updateById(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({
        success: false,
        message: `Không tìm thấy công việc với id: ${req.params.id}`
      });
    }
    res.status(200).json({ success: true, message: 'Cập nhật công việc thành công.', data: updated });
  } catch (err) {
    next(err);
  }
};

exports.deleteTask = async (req, res, next) => {
  try {
    const deleted = await Task.deleteById(req.params.id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: `Không tìm thấy công việc với id: ${req.params.id}`
      });
    }
    res.status(200).json({ success: true, message: 'Xóa công việc thành công.' });
  } catch (err) {
    next(err);
  }
};
