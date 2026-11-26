const db = require('../config/db');

class User {
  // Create new user
  static async create(userData) {
    const { name, email, password, address, role } = userData;
    const query = `
      INSERT INTO users (name, email, password, address, role)
      VALUES (?, ?, ?, ?, ?)
    `;
    const [result] = await db.execute(query, [name, email, password, address, role]);
    return result.insertId;
  }

  // Find user by email
  static async findByEmail(email) {
    const query = 'SELECT * FROM users WHERE email = ?';
    const [rows] = await db.execute(query, [email]);
    return rows[0];
  }

  // Find user by ID
  static async findById(id) {
    const query = 'SELECT id, name, email, address, role, created_at FROM users WHERE id = ?';
    const [rows] = await db.execute(query, [id]);
    return rows[0];
  }

  // Get all users with optional filters and sorting
  static async findAll(filters = {}, sortBy = 'created_at', sortOrder = 'DESC') {
    let query = 'SELECT id, name, email, address, role, created_at FROM users WHERE 1=1';
    const params = [];

    if (filters.name) {
      query += ' AND name LIKE ?';
      params.push(`%${filters.name}%`);
    }

    if (filters.email) {
      query += ' AND email LIKE ?';
      params.push(`%${filters.email}%`);
    }

    if (filters.address) {
      query += ' AND address LIKE ?';
      params.push(`%${filters.address}%`);
    }

    if (filters.role) {
      query += ' AND role = ?';
      params.push(filters.role);
    }

    // Add sorting
    const allowedSortFields = ['name', 'email', 'address', 'role', 'created_at'];
    const sortField = allowedSortFields.includes(sortBy) ? sortBy : 'created_at';
    const order = sortOrder.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';
    query += ` ORDER BY ${sortField} ${order}`;

    const [rows] = await db.execute(query, params);
    return rows;
  }

  // Update password
  static async updatePassword(userId, newPassword) {
    const query = 'UPDATE users SET password = ? WHERE id = ?';
    await db.execute(query, [newPassword, userId]);
  }

  // Count total users
  static async count() {
    const query = 'SELECT COUNT(*) as count FROM users';
    const [rows] = await db.execute(query);
    return rows[0].count;
  }

  // Count users by role
  static async countByRole(role) {
    const query = 'SELECT COUNT(*) as count FROM users WHERE role = ?';
    const [rows] = await db.execute(query, [role]);
    return rows[0].count;
  }

  // Check if email exists
  static async emailExists(email) {
    const query = 'SELECT id FROM users WHERE email = ?';
    const [rows] = await db.execute(query, [email]);
    return rows.length > 0;
  }

  // Delete user
  static async delete(id) {
    const query = 'DELETE FROM users WHERE id = ?';
    await db.execute(query, [id]);
  }
}

module.exports = User;
