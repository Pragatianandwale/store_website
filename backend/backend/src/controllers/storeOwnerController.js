const db = require('../config/db');

// Get store owner dashboard
exports.getDashboard = async (req, res) => {
  try {
    const userId = req.user.id;

    // Get store for this owner
    const [stores] = await db.query(
      'SELECT id, name, email, address FROM stores WHERE user_id = ?',
      [userId]
    );

    if (stores.length === 0) {
      return res.status(404).json({ message: 'No store found for this owner' });
    }

    const store = stores[0];

    // Get average rating
    const [avgRating] = await db.query(
      'SELECT AVG(rating) as avgRating FROM ratings WHERE store_id = ?',
      [store.id]
    );

    // Get list of users who rated with their ratings
    const [ratings] = await db.query(
      `SELECT r.id, r.rating, r.created_at,
              u.id as user_id, u.name as user_name, u.email as user_email
       FROM ratings r
       JOIN users u ON r.user_id = u.id
       WHERE r.store_id = ?
       ORDER BY r.created_at DESC`,
      [store.id]
    );

    res.json({
      store: {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
        averageRating: avgRating[0].avgRating || 0
      },
      ratings
    });
  } catch (error) {
    console.error('Store owner dashboard error:', error);
    res.status(500).json({ message: 'Server error fetching dashboard data' });
  }
};
