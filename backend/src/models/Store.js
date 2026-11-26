const db = require('../config/db');

class Store {
  // Create new store
  static async create(storeData) {
    const { user_id, name, email, address } = storeData;
    const query = `
      INSERT INTO stores (user_id, name, email, address)
      VALUES (?, ?, ?, ?)
    `;
    const [result] = await db.execute(query, [user_id, name, email, address]);
    return result.insertId;
  }

  // Find store by ID
  static async findById(id) {
    const query = `
      SELECT s.*, 
             COALESCE(AVG(r.rating), 0) as average_rating,
             COUNT(r.id) as total_ratings
      FROM stores s
      LEFT JOIN ratings r ON s.id = r.store_id
      WHERE s.id = ?
      GROUP BY s.id
    `;
    const [rows] = await db.execute(query, [id]);
    return rows[0];
  }

  // Find store by user_id (store owner)
  static async findByOwnerId(userId) {
    const query = `
      SELECT s.*, 
             COALESCE(AVG(r.rating), 0) as average_rating,
             COUNT(r.id) as total_ratings
      FROM stores s
      LEFT JOIN ratings r ON s.id = r.store_id
      WHERE s.user_id = ?
      GROUP BY s.id
    `;
    const [rows] = await db.execute(query, [userId]);
    return rows[0];
  }

  // Get all stores with optional filters, sorting, and user-specific ratings
  static async findAll(filters = {}, sortBy = 'created_at', sortOrder = 'DESC', userId = null) {
    let query = `
      SELECT s.id, s.name, s.email, s.address, s.created_at,
             COALESCE(AVG(r.rating), 0) as average_rating,
             COUNT(DISTINCT r.id) as total_ratings
    `;

    if (userId) {
      query += `, ur.rating as user_rating, ur.id as user_rating_id`;
    }

    query += `
      FROM stores s
      LEFT JOIN ratings r ON s.id = r.store_id
    `;

    if (userId) {
      query += `LEFT JOIN ratings ur ON s.id = ur.store_id AND ur.user_id = ?`;
    }

    query += ' WHERE 1=1';

    const params = userId ? [userId] : [];

    if (filters.name) {
      query += ' AND s.name LIKE ?';
      params.push(`%${filters.name}%`);
    }

    if (filters.email) {
      query += ' AND s.email LIKE ?';
      params.push(`%${filters.email}%`);
    }

    if (filters.address) {
      query += ' AND s.address LIKE ?';
      params.push(`%${filters.address}%`);
    }

    query += ' GROUP BY s.id';

    if (userId) {
      query += ', ur.rating, ur.id';
    }

    // Add sorting
    const allowedSortFields = ['name', 'email', 'address', 'average_rating', 'created_at'];
    const sortField = allowedSortFields.includes(sortBy) ? sortBy : 'created_at';
    const order = sortOrder.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';
    query += ` ORDER BY ${sortField} ${order}`;

    const [rows] = await db.execute(query, params);
    return rows;
  }

  // Count total stores
  static async count() {
    const query = 'SELECT COUNT(*) as count FROM stores';
    const [rows] = await db.execute(query);
    return rows[0].count;
  }

  // Update store
  static async update(id, storeData) {
    const { name, email, address } = storeData;
    const query = `
      UPDATE stores 
      SET name = ?, email = ?, address = ?
      WHERE id = ?
    `;
    await db.execute(query, [name, email, address, id]);
  }

  // Delete store
  static async delete(id) {
    const query = 'DELETE FROM stores WHERE id = ?';
    await db.execute(query, [id]);
  }
}

module.exports = Store;
