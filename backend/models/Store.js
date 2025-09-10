const db = require('../config/database');

class Store {
  constructor(data) {
    this.id = data.id;
    this.name = data.name;
    this.email = data.email;
    this.address = data.address;
    this.owner_id = data.owner_id;
    this.average_rating = data.average_rating;
    this.total_ratings = data.total_ratings;
  }

  static async create(storeData) {
    const { name, email, address, owner_id } = storeData;
    
    return new Promise((resolve, reject) => {
      db.query(
        'INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?)',
        [name, email, address, owner_id || null],
        (err, result) => {
          if (err) reject(err);
          resolve(result.insertId);
        }
      );
    });
  }

  static async findAll() {
    return new Promise((resolve, reject) => {
      db.query(`
        SELECT s.*, u.name as owner_name 
        FROM stores s 
        LEFT JOIN users u ON s.owner_id = u.id
        ORDER BY s.name
      `, (err, results) => {
        if (err) reject(err);
        resolve(results);
      });
    });
  }

  static async findById(id) {
    return new Promise((resolve, reject) => {
      db.query('SELECT * FROM stores WHERE id = ?', [id], (err, results) => {
        if (err) reject(err);
        resolve(results[0] ? new Store(results[0]) : null);
      });
    });
  }

  static async findByOwner(ownerId) {
    return new Promise((resolve, reject) => {
      db.query('SELECT * FROM stores WHERE owner_id = ?', [ownerId], (err, results) => {
        if (err) reject(err);
        resolve(results);
      });
    });
  }

  static async updateRating(storeId) {
    return new Promise((resolve, reject) => {
      db.query(`
        UPDATE stores 
        SET average_rating = (
          SELECT AVG(rating) FROM ratings WHERE store_id = ?
        ),
        total_ratings = (
          SELECT COUNT(*) FROM ratings WHERE store_id = ?
        )
        WHERE id = ?
      `, [storeId, storeId, storeId], (err, result) => {
        if (err) reject(err);
        resolve(result);
      });
    });
  }
}

module.exports = Store;