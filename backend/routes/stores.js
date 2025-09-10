const express = require('express');
const Store = require('../models/Store');
const Rating = require('../models/Ratings');
const { auth, authorize } = require('../middleware/auth');
const router = express.Router();

// Get all stores
router.get('/', async (req, res) => {
  try {
    const stores = await Store.findAll();
    res.json(stores);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new store (Admin only)
router.post('/', auth, authorize('System Administrator'), async (req, res) => {
  try {
    const { name, email, address, owner_id } = req.body;
    const storeId = await Store.create({ name, email, address, owner_id });
    res.status(201).json({ id: storeId, message: 'Store created successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get store by ID with ratings
router.get('/:id', async (req, res) => {
  try {
    const store = await Store.findById(req.params.id);
    if (!store) {
      return res.status(404).json({ message: 'Store not found' });
    }
    
    const ratings = await Rating.findByStore(req.params.id);
    res.json({ ...store, ratings });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Search stores by name or address
router.get('/search/:query', async (req, res) => {
  try {
    const query = req.params.query;
    // Search implementation would go here
    res.json({ message: `Searching for: ${query}` });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get stores owned by current user
router.get('/owner/my-stores', auth, authorize('Store Owner'), async (req, res) => {
  try {
    const stores = await Store.findByOwner(req.user.id);
    res.json(stores);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;