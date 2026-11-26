const Store = require('../models/Store');
const Rating = require('../models/Rating');

// Get store owner dashboard
const getDashboard = async (req, res) => {
  try {
    const userId = req.user.id;

    // Get store for this owner
    const store = await Store.findByOwnerId(userId);
    if (!store) {
      return res.status(404).json({ message: 'No store found for this owner' });
    }

    // Get all ratings for the store
    const ratings = await Rating.findByStoreId(store.id);

    res.json({
      store: {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
        average_rating: parseFloat(store.average_rating).toFixed(2),
        total_ratings: store.total_ratings
      },
      ratings: ratings.map(r => ({
        id: r.id,
        user_name: r.user_name,
        user_email: r.user_email,
        rating: r.rating,
        created_at: r.created_at
      }))
    });
  } catch (error) {
    console.error('Store owner dashboard error:', error);
    res.status(500).json({ message: 'Server error fetching dashboard' });
  }
};

// Get ratings for store owner's store
const getRatings = async (req, res) => {
  try {
    const userId = req.user.id;

    // Get store for this owner
    const store = await Store.findByOwnerId(userId);
    if (!store) {
      return res.status(404).json({ message: 'No store found for this owner' });
    }

    // Get all ratings for the store
    const ratings = await Rating.findByStoreId(store.id);

    res.json({ 
      ratings: ratings.map(r => ({
        id: r.id,
        user_name: r.user_name,
        user_email: r.user_email,
        rating: r.rating,
        created_at: r.created_at
      }))
    });
  } catch (error) {
    console.error('Get ratings error:', error);
    res.status(500).json({ message: 'Server error fetching ratings' });
  }
};

module.exports = {
  getDashboard,
  getRatings
};
