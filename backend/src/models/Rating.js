const db = require('../config/db');

class Rating {
  // Create new rating
  static async create(ratingData) {
    const { user_id, store_id, rating } = ratingData;
    const query = `
      INSERT INTO ratings (user_id, store_id, rating)
      VALUES (?, ?, ?)
    `;
    const [result] = await db.execute(query, [user_id, store_id, rating]);
    return result.insertId;
  }

  // Find rating by ID
  static async findById(id) {
    const query = `
      SELECT r.*, u.name as user_name, s.name as store_name
      FROM ratings r
      JOIN users u ON r.user_id = u.id
      JOIN stores s ON r.store_id = s.id
      WHERE r.id = ?
    `;
    const [rows] = await db.execute(query, [id]);
    return rows[0];
  }

  // Find rating by user and store
  static async findByUserAndStore(userId, storeId) {
    const query = `
      SELECT * FROM ratings 
      WHERE user_id = ? AND store_id = ?
    `;
    const [rows] = await db.execute(query, [userId, storeId]);
    return rows[0];
  }

  // Get all ratings for a user
  static async findByUserId(userId) {
    const query = `
      SELECT r.*, s.name as store_name, s.address as store_address
      FROM ratings r
      JOIN stores s ON r.store_id = s.id
      WHERE r.user_id = ?
      ORDER BY r.created_at DESC
    `;
    const [rows] = await db.execute(query, [userId]);
    return rows;
  }

  // Get all ratings for a store with user details
  static async findByStoreId(storeId) {
    const query = `
      SELECT r.*, u.name as user_name, u.email as user_email
      FROM ratings r
      JOIN users u ON r.user_id = u.id
      WHERE r.store_id = ?
      ORDER BY r.created_at DESC
    `;
    const [rows] = await db.execute(query, [storeId]);
    return rows;
  }

  // Update rating
  static async update(id, newRating) {
    const query = `
      UPDATE ratings 
      SET rating = ?
      WHERE id = ?
    `;
    await db.execute(query, [newRating, id]);
  }

  // Delete rating
  static async delete(id) {
    const query = 'DELETE FROM ratings WHERE id = ?';
    await db.execute(query, [id]);
  }

  // Count total ratings
  static async count() {
    const query = 'SELECT COUNT(*) as count FROM ratings';
    const [rows] = await db.execute(query);
    return rows[0].count;
  }

  // Get average rating for a store
  static async getAverageRating(storeId) {
    const query = `
      SELECT COALESCE(AVG(rating), 0) as average_rating
      FROM ratings
      WHERE store_id = ?
    `;
    const [rows] = await db.execute(query, [storeId]);
    return rows[0].average_rating;
  }
}

module.exports = Rating;
