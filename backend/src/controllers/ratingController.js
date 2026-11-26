const Rating = require('../models/Rating');
const Store = require('../models/Store');

// Submit rating
const submitRating = async (req, res) => {
  try {
    const { store_id, rating } = req.body;
    const user_id = req.user.id;

    // Check if store exists
    const store = await Store.findById(store_id);
    if (!store) {
      return res.status(404).json({ message: 'Store not found' });
    }

    // Check if user already rated this store
    const existingRating = await Rating.findByUserAndStore(user_id, store_id);
    if (existingRating) {
      return res.status(400).json({ 
        message: 'You have already rated this store. Use update endpoint to modify your rating.' 
      });
    }

    // Create rating
    const ratingId = await Rating.create({
      user_id,
      store_id,
      rating
    });

    const newRating = await Rating.findById(ratingId);

    res.status(201).json({
      message: 'Rating submitted successfully',
      rating: newRating
    });
  } catch (error) {
    console.error('Submit rating error:', error);
    res.status(500).json({ message: 'Server error submitting rating' });
  }
};

// Update rating
const updateRating = async (req, res) => {
  try {
    const { id } = req.params;
    const { rating } = req.body;
    const user_id = req.user.id;

    // Check if rating exists
    const existingRating = await Rating.findById(id);
    if (!existingRating) {
      return res.status(404).json({ message: 'Rating not found' });
    }

    // Check if rating belongs to user
    if (existingRating.user_id !== user_id) {
      return res.status(403).json({ message: 'You can only update your own ratings' });
    }

    // Update rating
    await Rating.update(id, rating);

    const updatedRating = await Rating.findById(id);

    res.json({
      message: 'Rating updated successfully',
      rating: updatedRating
    });
  } catch (error) {
    console.error('Update rating error:', error);
    res.status(500).json({ message: 'Server error updating rating' });
  }
};

// Get user's ratings
const getMyRatings = async (req, res) => {
  try {
    const user_id = req.user.id;

    const ratings = await Rating.findByUserId(user_id);

    res.json({ ratings });
  } catch (error) {
    console.error('Get my ratings error:', error);
    res.status(500).json({ message: 'Server error fetching ratings' });
  }
};

module.exports = {
  submitRating,
  updateRating,
  getMyRatings
};
