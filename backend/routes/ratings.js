const express = require('express');
const Rating = require('../models/Ratings');
const Store = require('../models/Store');
const { auth, authorize } = require('../middleware/auth');
const router = express.Router();

// Submit or update rating
router.post('/', auth, authorize('Normal User'), async (req, res) => {
  try {
    const { store_id, rating } = req.body;
    
    if (!store_id || !rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Valid store_id and rating (1-5) required' });
    }

    await Rating.create({
      user_id: req.user.id,
      store_id,
      rating
    });

    // Update store's average rating
    await Store.updateRating(store_id);

    res.json({ message: 'Rating submitted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user's ratings
router.get('/my-ratings', auth, async (req, res) => {
  try {
    const ratings = await Rating.findByUser(req.user.id);
    res.json(ratings);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get ratings for a specific store
router.get('/store/:storeId', async (req, res) => {
  try {
    const ratings = await Rating.findByStore(req.params.storeId);
    res.json(ratings);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Check if user has rated a store
router.get('/check/:storeId', auth, async (req, res) => {
  try {
    const rating = await Rating.findUserStoreRating(req.user.id, req.params.storeId);
    res.json({ hasRated: !!rating, rating: rating ? rating.rating : null });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;