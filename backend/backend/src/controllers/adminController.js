const bcrypt = require('bcryptjs');
const db = require('../config/db');

// Get dashboard statistics
exports.getDashboard = async (req, res) => {
  try {
    // Get total users
    const [userCount] = await db.query('SELECT COUNT(*) as count FROM users');
    
    // Get total stores
    const [storeCount] = await db.query('SELECT COUNT(*) as count FROM stores');
    
    // Get total ratings
    const [ratingCount] = await db.query('SELECT COUNT(*) as count FROM ratings');

    res.json({
      totalUsers: userCount[0].count,
      totalStores: storeCount[0].count,
      totalRatings: ratingCount[0].count
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({ message: 'Server error fetching dashboard data' });
  }
};

// Create new user
exports.createUser = async (req, res) => {
  try {
    const { name, email, password, address, role } = req.body;

    // Check if user already exists
    const [existingUsers] = await db.query(
      'SELECT id FROM users WHERE email = ?',
      [email]
    );

    if (existingUsers.length > 0) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user
    const [result] = await db.query(
      'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
      [name, email, hashedPassword, address, role]
    );

    // Get created user
    const [users] = await db.query(
      'SELECT id, name, email, address, role FROM users WHERE id = ?',
      [result.insertId]
    );

    res.status(201).json({
      message: 'User created successfully',
      user: users[0]
    });
  } catch (error) {
    console.error('Create user error:', error);
    res.status(500).json({ message: 'Server error creating user' });
  }
};

// Get all users with filters and sorting
exports.getUsers = async (req, res) => {
  try {
    const { name, email, address, role, sortBy = 'name', sortOrder = 'ASC' } = req.query;

    let query = 'SELECT id, name, email, address, role, created_at FROM users WHERE 1=1';
    const params = [];

    // Apply filters
    if (name) {
      query += ' AND name LIKE ?';
      params.push(`%${name}%`);
    }
    if (email) {
      query += ' AND email LIKE ?';
      params.push(`%${email}%`);
    }
    if (address) {
      query += ' AND address LIKE ?';
      params.push(`%${address}%`);
    }
    if (role) {
      query += ' AND role = ?';
      params.push(role);
    }

    // Apply sorting
    const validSortColumns = ['name', 'email', 'address', 'role', 'created_at'];
    const validSortOrders = ['ASC', 'DESC'];
    
    if (validSortColumns.includes(sortBy) && validSortOrders.includes(sortOrder.toUpperCase())) {
      query += ` ORDER BY ${sortBy} ${sortOrder.toUpperCase()}`;
    } else {
      query += ' ORDER BY name ASC';
    }

    const [users] = await db.query(query, params);

    res.json({ users });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ message: 'Server error fetching users' });
  }
};

// Get user details by ID
exports.getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    // Get user details
    const [users] = await db.query(
      'SELECT id, name, email, address, role, created_at FROM users WHERE id = ?',
      [id]
    );

    if (users.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    const user = users[0];

    // If user is a store_owner, get their store rating
    if (user.role === 'store_owner') {
      const [stores] = await db.query(
        'SELECT id FROM stores WHERE user_id = ?',
        [id]
      );

      if (stores.length > 0) {
        const storeId = stores[0].id;
        const [avgRating] = await db.query(
          'SELECT AVG(rating) as avgRating FROM ratings WHERE store_id = ?',
          [storeId]
        );
        user.rating = avgRating[0].avgRating || 0;
      } else {
        user.rating = 0;
      }
    }

    res.json({ user });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ message: 'Server error fetching user details' });
  }
};

// Create new store
exports.createStore = async (req, res) => {
  try {
    const { name, email, address, user_id } = req.body;

    // Verify user exists and is a store_owner
    const [users] = await db.query(
      'SELECT id, role FROM users WHERE id = ?',
      [user_id]
    );

    if (users.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (users[0].role !== 'store_owner') {
      return res.status(400).json({ message: 'User must have store_owner role' });
    }

    // Check if store already exists for this user
    const [existingStores] = await db.query(
      'SELECT id FROM stores WHERE user_id = ?',
      [user_id]
    );

    if (existingStores.length > 0) {
      return res.status(400).json({ message: 'Store already exists for this user' });
    }

    // Insert store
    const [result] = await db.query(
      'INSERT INTO stores (name, email, address, user_id) VALUES (?, ?, ?, ?)',
      [name, email, address, user_id]
    );

    // Get created store
    const [stores] = await db.query(
      'SELECT id, name, email, address, user_id FROM stores WHERE id = ?',
      [result.insertId]
    );

    res.status(201).json({
      message: 'Store created successfully',
      store: stores[0]
    });
  } catch (error) {
    console.error('Create store error:', error);
    res.status(500).json({ message: 'Server error creating store' });
  }
};

// Get all stores with filters and sorting
exports.getStores = async (req, res) => {
  try {
    const { name, email, address, sortBy = 'name', sortOrder = 'ASC' } = req.query;

    let query = `
      SELECT s.id, s.name, s.email, s.address, s.user_id,
             AVG(r.rating) as rating
      FROM stores s
      LEFT JOIN ratings r ON s.id = r.store_id
      WHERE 1=1
    `;
    const params = [];

    // Apply filters
    if (name) {
      query += ' AND s.name LIKE ?';
      params.push(`%${name}%`);
    }
    if (email) {
      query += ' AND s.email LIKE ?';
      params.push(`%${email}%`);
    }
    if (address) {
      query += ' AND s.address LIKE ?';
      params.push(`%${address}%`);
    }

    query += ' GROUP BY s.id, s.name, s.email, s.address, s.user_id';

    // Apply sorting
    const validSortColumns = ['name', 'email', 'address', 'rating'];
    const validSortOrders = ['ASC', 'DESC'];
    
    if (validSortColumns.includes(sortBy) && validSortOrders.includes(sortOrder.toUpperCase())) {
      if (sortBy === 'rating') {
        query += ` ORDER BY rating ${sortOrder.toUpperCase()}`;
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

// Get store details by ID
exports.getStoreById = async (req, res) => {
  try {
    const { id } = req.params;

    // Get store details with average rating
    const [stores] = await db.query(
      `SELECT s.id, s.name, s.email, s.address, s.user_id, s.created_at,
              AVG(r.rating) as rating
       FROM stores s
       LEFT JOIN ratings r ON s.id = r.store_id
       WHERE s.id = ?
       GROUP BY s.id, s.name, s.email, s.address, s.user_id, s.created_at`,
      [id]
    );

    if (stores.length === 0) {
      return res.status(404).json({ message: 'Store not found' });
    }

    res.json({ store: stores[0] });
  } catch (error) {
    console.error('Get store error:', error);
    res.status(500).json({ message: 'Server error fetching store details' });
  }
};
