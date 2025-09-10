const db = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
  constructor(data) {
    this.id = data.id;
    this.name = data.name;
    this.email = data.email;
    this.password = data.password;
    this.address = data.address;
    this.role = data.role;
  }

  static async create(userData) {
    const { name, email, password, address, role } = userData;
    const hashedPassword = await bcrypt.hash(password, 12);
    
    return new Promise((resolve, reject) => {
      db.query(
        'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
        [name, email, hashedPassword, address, role || 'Normal User'],
        (err, result) => {
          if (err) reject(err);
          resolve(result.insertId);
        }
      );
    });
  }

  static async findByEmail(email) {
    return new Promise((resolve, reject) => {
      db.query('SELECT * FROM users WHERE email = ?', [email], (err, results) => {
        if (err) reject(err);
        resolve(results[0] ? new User(results[0]) : null);
      });
    });
  }

  static async findById(id) {
    return new Promise((resolve, reject) => {
      db.query('SELECT * FROM users WHERE id = ?', [id], (err, results) => {
        if (err) reject(err);
        resolve(results[0] ? new User(results[0]) : null);
      });
    });
  }

  static async findAll() {
    return new Promise((resolve, reject) => {
      db.query('SELECT id, name, email, address, role, created_at FROM users', (err, results) => {
        if (err) reject(err);
        resolve(results);
      });
    });
  }

  async comparePassword(password) {
    return await bcrypt.compare(password, this.password);
  }
}

module.exports = User;