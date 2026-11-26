const User = require('../models/User');
const Store = require('../models/Store');
const Rating = require('../models/Rating');
const { hashPassword } = require('../utils/passwordUtils');

// Get dashboard stats
const getDashboard = async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalStores = await Store.count();
    const totalRatings = await Rating.count();

    res.json({
      totalUsers,
      totalStores,
      totalRatings
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({ message: 'Server error fetching dashboard data' });
  }
};

// Create user (any role)
const createUser = async (req, res) => {
  try {
    const { name, email, password, address, role } = req.body;

    // Check if email already exists
    const existingUser = await User.findByEmail(email);
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create user
    const userId = await User.create({
      name,
      email,
      password: hashedPassword,
      address,
      role: role || 'user'
    });

    const user = await User.findById(userId);

    res.status(201).json({
      message: 'User created successfully',
      user
    });
  } catch (error) {
    console.error('Create user error:', error);
    res.status(500).json({ message: 'Server error creating user' });
  }
};

// Get all users with filters
const getUsers = async (req, res) => {
  try {
    const { name, email, address, role, sortBy, sortOrder } = req.query;

    const filters = {};
    if (name) filters.name = name;
    if (email) filters.email = email;
    if (address) filters.address = address;
    if (role) filters.role = role;

    const users = await User.findAll(filters, sortBy, sortOrder);

    res.json({ users });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ message: 'Server error fetching users' });
  }
};

// Get user details by ID
const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // If user is a store owner, get their store rating
    if (user.role === 'store_owner') {
      const store = await Store.findByOwnerId(id);
      if (store) {
        user.store = {
          id: store.id,
          name: store.name,
          email: store.email,
          address: store.address,
          average_rating: store.average_rating
        };
      }
    }

    res.json({ user });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ message: 'Server error fetching user' });
  }
};

// Create store
const createStore = async (req, res) => {
  try {
    const { user_id, name, email, address } = req.body;

    // Verify user exists and is a store owner
    const user = await User.findById(user_id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.role !== 'store_owner') {
      return res.status(400).json({ message: 'User must be a store owner' });
    }

    // Check if user already has a store
    const existingStore = await Store.findByOwnerId(user_id);
    if (existingStore) {
      return res.status(400).json({ message: 'User already has a store' });
    }

    // Create store
    const storeId = await Store.create({
      user_id,
      name,
      email,
      address
    });

    const store = await Store.findById(storeId);

    res.status(201).json({
      message: 'Store created successfully',
      store
    });
  } catch (error) {
    console.error('Create store error:', error);
    res.status(500).json({ message: 'Server error creating store' });
  }
};

// Get all stores with filters
const getStores = async (req, res) => {
  try {
    const { name, email, address, sortBy, sortOrder } = req.query;

    const filters = {};
    if (name) filters.name = name;
    if (email) filters.email = email;
    if (address) filters.address = address;

    const stores = await Store.findAll(filters, sortBy, sortOrder);

    res.json({ stores });
  } catch (error) {
    console.error('Get stores error:', error);
    res.status(500).json({ message: 'Server error fetching stores' });
  }
};

// Get store details by ID
const getStoreById = async (req, res) => {
  try {
    const { id } = req.params;

    const store = await Store.findById(id);
    if (!store) {
      return res.status(404).json({ message: 'Store not found' });
    }

    res.json({ store });
  } catch (error) {
    console.error('Get store error:', error);
    res.status(500).json({ message: 'Server error fetching store' });
  }
};

module.exports = {
  getDashboard,
  createUser,
  getUsers,
  getUserById,
  createStore,
  getStores,
  getStoreById
};
