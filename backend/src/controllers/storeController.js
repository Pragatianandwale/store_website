const Store = require('../models/Store');

// Get all stores (for normal users)
const getStores = async (req, res) => {
  try {
    const { name, address, sortBy, sortOrder } = req.query;
    const userId = req.user.id;

    const filters = {};
    if (name) filters.name = name;
    if (address) filters.address = address;

    // Get stores with user's ratings
    const stores = await Store.findAll(filters, sortBy, sortOrder, userId);

    res.json({ stores });
  } catch (error) {
    console.error('Get stores error:', error);
    res.status(500).json({ message: 'Server error fetching stores' });
  }
};

// Search stores by name or address
const searchStores = async (req, res) => {
  try {
    const { name, address, sortBy, sortOrder } = req.query;
    const userId = req.user.id;

    const filters = {};
    if (name) filters.name = name;
    if (address) filters.address = address;

    const stores = await Store.findAll(filters, sortBy, sortOrder, userId);

    res.json({ stores });
  } catch (error) {
    console.error('Search stores error:', error);
    res.status(500).json({ message: 'Server error searching stores' });
  }
};

module.exports = {
  getStores,
  searchStores
};
