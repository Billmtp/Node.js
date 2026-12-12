const { ObjectId } = require('mongodb');
const { getDB } = require('../config/db');

const COLLECTION = 'tasks';

const VALID_PRIORITIES = ['low', 'medium', 'high'];
const VALID_STATUSES = ['pending', 'in_progress', 'completed'];

// Dữ liệu mẫu khởi tạo sẵn (dùng khi MongoDB trống hoặc chạy chế độ bộ nhớ tạm)
let memoryTasks = [
  {
    _id: '65f000000000000000000001',
    title: 'Hoàn thành RESTful API Quản lý công việc',
    description: 'Xây dựng đầy đủ CRUD và lọc theo status, priority bằng Express + MongoDB.',
    dueDate: '2026-12-15',
    priority: 'high',
    status: 'completed',
    createdAt: '2026-12-11T08:00:00.000Z'
  },
  {
    _id: '65f000000000000000000002',
    title: 'Kiểm thử API bằng Postman',
    description: 'Kiểm tra các mã trạng thái HTTP 200, 201, 400, 404, 500.',
    dueDate: '2026-12-16',
    priority: 'high',
    status: 'pending',
    createdAt: '2026-12-11T09:00:00.000Z'
  },
  {
    _id: '65f000000000000000000003',
    title: 'Triển khai ứng dụng lên Render',
    description: 'Kết nối GitHub với Render và cấu hình biến môi trường MONGODB_URI.',
    dueDate: '2026-12-18',
    priority: 'medium',
    status: 'in_progress',
    createdAt: '2026-12-11T10:00:00.000Z'
  }
];

function buildIdFilter(id) {
  if (ObjectId.isValid(id)) {
    return { $or: [{ _id: new ObjectId(id) }, { _id: id }] };
  }
  return { _id: id };
}

async function seedIfEmpty() {
  const { db, isMongoConnected } = getDB();
  if (!isMongoConnected || !db) return;
  const col = db.collection(COLLECTION);
  const count = await col.countDocuments();
  if (count === 0) {
    await col.insertMany(memoryTasks.map(t => ({ ...t, _id: new ObjectId(t._id) })));
  }
}

async function findAll(filter = {}) {
  const { db, isMongoConnected } = getDB();
  if (isMongoConnected && db) {
    return db.collection(COLLECTION).find(filter).sort({ createdAt: -1 }).toArray();
  }
  return memoryTasks.filter(t => {
    if (filter.status && t.status !== filter.status) return false;
    if (filter.priority && t.priority !== filter.priority) return false;
    return true;
  });
}

async function findById(id) {
  const { db, isMongoConnected } = getDB();
  if (isMongoConnected && db) {
    return db.collection(COLLECTION).findOne(buildIdFilter(id));
  }
  return memoryTasks.find(t => String(t._id) === String(id)) || null;
}

async function create(data) {
  const now = new Date().toISOString();
  const doc = {
    title: data.title.trim(),
    description: (data.description || '').trim(),
    dueDate: (data.dueDate || '').trim(),
    priority: data.priority || 'medium',
    status: data.status || 'pending',
    createdAt: now
  };
  const { db, isMongoConnected } = getDB();
  if (isMongoConnected && db) {
    const res = await db.collection(COLLECTION).insertOne(doc);
    return { _id: res.insertedId, ...doc };
  }
  const newDoc = { _id: new ObjectId().toHexString(), ...doc };
  memoryTasks.unshift(newDoc);
  return newDoc;
}

async function updateById(id, data) {
  const updates = {};
  if (data.title !== undefined) updates.title = data.title.trim();
  if (data.description !== undefined) updates.description = String(data.description).trim();
  if (data.dueDate !== undefined) updates.dueDate = String(data.dueDate).trim();
  if (data.priority !== undefined) updates.priority = data.priority;
  if (data.status !== undefined) updates.status = data.status;
  updates.updatedAt = new Date().toISOString();

  const { db, isMongoConnected } = getDB();
  if (isMongoConnected && db) {
    const res = await db.collection(COLLECTION).findOneAndUpdate(
      buildIdFilter(id),
      { $set: updates },
      { returnDocument: 'after' }
    );
    return res || null;
  }
  const idx = memoryTasks.findIndex(t => String(t._id) === String(id));
  if (idx === -1) return null;
  memoryTasks[idx] = { ...memoryTasks[idx], ...updates };
  return memoryTasks[idx];
}

async function deleteById(id) {
  const { db, isMongoConnected } = getDB();
  if (isMongoConnected && db) {
    const res = await db.collection(COLLECTION).deleteOne(buildIdFilter(id));
    return res.deletedCount > 0;
  }
  const prev = memoryTasks.length;
  memoryTasks = memoryTasks.filter(t => String(t._id) !== String(id));
  return memoryTasks.length < prev;
}

module.exports = {
  VALID_PRIORITIES,
  VALID_STATUSES,
  seedIfEmpty,
  findAll,
  findById,
  create,
  updateById,
  deleteById
};
