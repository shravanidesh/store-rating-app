const db = require('../config/database');

class Rating {
  constructor(data) {
    this.id = data.id;
    this.user_id = data.user_id;
    this.store_id = data.store_id;
    this.rating = data.rating;
    this.created_at = data.created_at;
  }

  static async create(ratingData) {
    const { user_id, store_id, rating } = ratingData;
    
    return new Promise((resolve, reject) => {
      db.query(
        'INSERT INTO ratings (user_id, store_id, rating) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE rating = VALUES(rating)',
        [user_id, store_id, rating],
        (err, result) => {
          if (err) reject(err);
          resolve(result.insertId || result.info);
        }
      );
    });
  }

  static async findByStore(storeId) {
    return new Promise((resolve, reject) => {
      db.query(`
        SELECT r.*, u.name as user_name 
        FROM ratings r 
        JOIN users u ON r.user_id = u.id 
        WHERE r.store_id = ?
        ORDER BY r.created_at DESC
      `, [storeId], (err, results) => {
        if (err) reject(err);
        resolve(results);
      });
    });
  }

  static async findByUser(userId) {
    return new Promise((resolve, reject) => {
      db.query(`
        SELECT r.*, s.name as store_name 
        FROM ratings r 
        JOIN stores s ON r.store_id = s.id 
        WHERE r.user_id = ?
        ORDER BY r.created_at DESC
      `, [userId], (err, results) => {
        if (err) reject(err);
        resolve(results);
      });
    });
  }

  static async findUserStoreRating(userId, storeId) {
    return new Promise((resolve, reject) => {
      db.query(
        'SELECT * FROM ratings WHERE user_id = ? AND store_id = ?',
        [userId, storeId],
        (err, results) => {
          if (err) reject(err);
          resolve(results[0] || null);
        }
      );
    });
  }
}

module.exports = Rating;