const express = require('express');
const db = require('../config/database');
const { auth, authorize } = require('../middleware/auth');
const router = express.Router();

// Get dashboard statistics (Admin only)
router.get('/stats', auth, authorize('System Administrator'), async (req, res) => {
  try {
    const stats = await Promise.all([
      // Total users
      new Promise((resolve, reject) => {
        db.query('SELECT COUNT(*) as total FROM users', (err, results) => {
          if (err) reject(err);
          resolve(results[0].total);
        });
      }),
      
      // Total stores
      new Promise((resolve, reject) => {
        db.query('SELECT COUNT(*) as total FROM stores', (err, results) => {
          if (err) reject(err);
          resolve(results[0].total);
        });
      }),
      
      // Total ratings
      new Promise((resolve, reject) => {
        db.query('SELECT COUNT(*) as total FROM ratings', (err, results) => {
          if (err) reject(err);
          resolve(results[0].total);
        });
      })
    ]);

    res.json({
      totalUsers: stats[0],
      totalStores: stats[1],
      totalRatings: stats[2]
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;