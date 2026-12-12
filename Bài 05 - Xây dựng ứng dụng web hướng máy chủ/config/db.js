const { MongoClient } = require('mongodb');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
const DB_NAME = process.env.DB_NAME || 'quanlycv';

let db = null;
let client = null;
let isMongoConnected = false;

async function connectDB() {
  if (db) return { db, isMongoConnected };
  try {
    client = new MongoClient(MONGODB_URI, { serverSelectionTimeoutMS: 1000, connectTimeoutMS: 1000 });
    await client.connect();
    db = client.db(DB_NAME);
    isMongoConnected = true;
    console.log(`✅ Kết nối MongoDB thành công (${DB_NAME})`);
  } catch (err) {
    isMongoConnected = false;
    console.log(`⚠️ Không kết nối được MongoDB cục bộ (${err.message}). Chuyển sang bộ nhớ tạm để chạy thử API.`);
  }
  return { db, isMongoConnected };
}

function getDB() {
  return { db, isMongoConnected };
}

module.exports = { connectDB, getDB };
