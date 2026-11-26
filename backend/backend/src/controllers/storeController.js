const db = require('../config/db');

// Get all stores with user's ratings (for normal users)
exports.getStores = async (req, res) => {
  try {
    const { name, address, sortBy = 'name', sortOrder = 'ASC' } = req.query;
    const userId = req.user.id;

    let query = `
      SELECT s.id, s.name, s.address,
             AVG(r.rating) as overallRating,
             ur.rating as userRating,
             ur.id as userRatingId
      FROM stores s
      LEFT JOIN ratings r ON s.id = r.store_id
      LEFT JOIN ratings ur ON s.id = ur.store_id AND ur.user_id = ?
      WHERE 1=1
    `;
    const params = [userId];

    // Apply filters
    if (name) {
      query += ' AND s.name LIKE ?';
      params.push(`%${name}%`);
    }
    if (address) {
      query += ' AND s.address LIKE ?';
      params.push(`%${address}%`);
    }

    query += ' GROUP BY s.id, s.name, s.address, ur.rating, ur.id';

    // Apply sorting
    const validSortColumns = ['name', 'address', 'overallRating'];
    const validSortOrders = ['ASC', 'DESC'];
    
    if (validSortColumns.includes(sortBy) && validSortOrders.includes(sortOrder.toUpperCase())) {
      if (sortBy === 'overallRating') {
        query += ` ORDER BY overallRating ${sortOrder.toUpperCase()}`;
      } else {
        query += ` ORDER BY s.${sortBy} ${sortOrder.toUpperCase()}`;
      }
    } else {
      query += ' ORDER BY s.name ASC';
    }

    const [stores] = await db.query(query, params);

    res.json({ stores });
  } catch (error) {
    console.error('Get stores error:', error);
    res.status(500).json({ message: 'Server error fetching stores' });
  }
};
