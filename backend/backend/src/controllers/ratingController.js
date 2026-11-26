const db = require('../config/db');

// Submit a new rating
exports.createRating = async (req, res) => {
  try {
    const { store_id, rating } = req.body;
    const userId = req.user.id;

    // Check if store exists
    const [stores] = await db.query('SELECT id FROM stores WHERE id = ?', [store_id]);
    if (stores.length === 0) {
      return res.status(404).json({ message: 'Store not found' });
    }

    // Check if user already rated this store
    const [existingRatings] = await db.query(
      'SELECT id FROM ratings WHERE user_id = ? AND store_id = ?',
      [userId, store_id]
    );

    if (existingRatings.length > 0) {
      return res.status(400).json({ message: 'You have already rated this store. Use update to modify your rating.' });
    }

    // Insert rating
    const [result] = await db.query(
      'INSERT INTO ratings (user_id, store_id, rating) VALUES (?, ?, ?)',
      [userId, store_id, rating]
    );

    res.status(201).json({
      message: 'Rating submitted successfully',
      rating: {
        id: result.insertId,
        user_id: userId,
        store_id,
        rating
      }
    });
  } catch (error) {
    console.error('Create rating error:', error);
    res.status(500).json({ message: 'Server error submitting rating' });
  }
};

// Update existing rating
exports.updateRating = async (req, res) => {
  try {
    const { id } = req.params;
    const { rating } = req.body;
    const userId = req.user.id;

    // Check if rating exists and belongs to user
    const [existingRatings] = await db.query(
      'SELECT id, user_id FROM ratings WHERE id = ?',
      [id]
    );

    if (existingRatings.length === 0) {
      return res.status(404).json({ message: 'Rating not found' });
    }

    if (existingRatings[0].user_id !== userId) {
      return res.status(403).json({ message: 'You can only update your own ratings' });
    }

    // Update rating
    await db.query(
      'UPDATE ratings SET rating = ? WHERE id = ?',
      [rating, id]
    );

    res.json({ message: 'Rating updated successfully' });
  } catch (error) {
    console.error('Update rating error:', error);
    res.status(500).json({ message: 'Server error updating rating' });
  }
};

// Get user's own ratings
exports.getMyRatings = async (req, res) => {
  try {
    const userId = req.user.id;

    const [ratings] = await db.query(
      `SELECT r.id, r.rating, r.created_at, r.updated_at,
              s.id as store_id, s.name as store_name, s.address as store_address
       FROM ratings r
       JOIN stores s ON r.store_id = s.id
       WHERE r.user_id = ?
       ORDER BY r.created_at DESC`,
      [userId]
    );

    res.json({ ratings });
  } catch (error) {
    console.error('Get ratings error:', error);
    res.status(500).json({ message: 'Server error fetching ratings' });
  }
};
