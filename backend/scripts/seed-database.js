const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
require('dotenv').config();

async function seedDatabase() {
  let connection;
  
  try {
    console.log('Connecting to database...');
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'store_rating_db',
      port: process.env.DB_PORT || 3306
    });

    console.log('Connected! Hashing passwords...');
    const hashedPassword = await bcrypt.hash('Admin@123', 10);
    console.log('Password hash generated');

    // Clear existing data
    console.log('Clearing existing data...');
    await connection.query('DELETE FROM ratings');
    await connection.query('DELETE FROM stores');
    await connection.query('DELETE FROM users');
    console.log('Data cleared');

    // Insert users
    console.log('Inserting users...');
    
    // Admin user
    const [adminResult] = await connection.query(
      'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
      ['System Administrator Account', 'admin@storerating.com', hashedPassword, '123 Admin Street, Administrative District, Admin City, Admin State 12345', 'admin']
    );
    const adminId = adminResult.insertId;
    console.log('Admin user created with ID:', adminId);

    // Store owners
    const [owner1Result] = await connection.query(
      'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
      ['Electronics Store Owner Name', 'owner1@stores.com', hashedPassword, '456 Commerce Boulevard, Business District, Store City, Store State 23456', 'store_owner']
    );
    const owner1Id = owner1Result.insertId;
    
    const [owner2Result] = await connection.query(
      'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
      ['Fashion Boutique Owner Name', 'owner2@stores.com', hashedPassword, '789 Retail Avenue, Shopping District, Fashion City, Fashion State 34567', 'store_owner']
    );
    const owner2Id = owner2Result.insertId;
    console.log('Store owners created with IDs:', owner1Id, owner2Id);

    // Normal users
    const [user1Result] = await connection.query(
      'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
      ['Sample Regular User One Name', 'user1@example.com', hashedPassword, '321 Residential Road, Suburb Area, User City, User State 45678', 'user']
    );
    const user1Id = user1Result.insertId;
    
    const [user2Result] = await connection.query(
      'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
      ['Another Normal User Name Here', 'user2@example.com', hashedPassword, '654 Apartment Complex, Downtown District, Citizen City, Citizen State 56789', 'user']
    );
    const user2Id = user2Result.insertId;
    console.log('Normal users created with IDs:', user1Id, user2Id);

    // Insert stores
    console.log('Inserting stores...');
    const [store1Result] = await connection.query(
      'INSERT INTO stores (user_id, name, email, address) VALUES (?, ?, ?, ?)',
      [owner1Id, 'Reliance Digital', 'contact@reliancedigital.com', '1 MG Road, Pune']
    );
    const store1Id = store1Result.insertId;
    
    const [store2Result] = await connection.query(
      'INSERT INTO stores (user_id, name, email, address) VALUES (?, ?, ?, ?)',
      [owner2Id, 'D-Mart', 'info@dmart.com', '45 FC Road, Pune']
    );
    const store2Id = store2Result.insertId;
    console.log('Stores created with IDs:', store1Id, store2Id);

    // Insert ratings
    console.log('Inserting ratings...');
    // User 1 ratings for both stores
    await connection.query('INSERT INTO ratings (user_id, store_id, rating) VALUES (?, ?, ?)', [user1Id, store1Id, 5]);
    await connection.query('INSERT INTO ratings (user_id, store_id, rating) VALUES (?, ?, ?)', [user1Id, store2Id, 4]);
    
    // User 2 ratings for both stores
    await connection.query('INSERT INTO ratings (user_id, store_id, rating) VALUES (?, ?, ?)', [user2Id, store1Id, 4]);
    await connection.query('INSERT INTO ratings (user_id, store_id, rating) VALUES (?, ?, ?)', [user2Id, store2Id, 5]);
    
    // Create additional users and ratings for more realistic data
    console.log('Creating additional sample ratings...');
    
    // For Reliance Digital - create 118 more ratings (total 120)
    for (let i = 0; i < 118; i++) {
      const [tempUser] = await connection.query(
        'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
        [`Sample User ${i + 100}`, `sampleuser${i + 100}@example.com`, hashedPassword, 'Sample Address', 'user']
      );
      const rating = (i % 10 < 7) ? 5 : 4; // Mix of 5 and 4 stars for 4.5 average
      await connection.query('INSERT INTO ratings (user_id, store_id, rating) VALUES (?, ?, ?)', [tempUser.insertId, store1Id, rating]);
    }
    
    // For D-Mart - create 96 more ratings (total 98)
    for (let i = 0; i < 96; i++) {
      const [tempUser] = await connection.query(
        'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
        [`Sample User ${i + 300}`, `sampleuser${i + 300}@example.com`, hashedPassword, 'Sample Address', 'user']
      );
      const rating = (i % 10 < 5) ? 4 : 5; // Mix of 4 and 5 stars for 4.2 average
      await connection.query('INSERT INTO ratings (user_id, store_id, rating) VALUES (?, ?, ?)', [tempUser.insertId, store2Id, rating]);
    }
    
    console.log('Ratings created');

    console.log('\n✅ Database seeded successfully!');
    console.log('\nLogin credentials (All passwords: Admin@123):');
    console.log('Admin: admin@storerating.com');
    console.log('Store Owner 1: owner1@stores.com');
    console.log('Store Owner 2: owner2@stores.com');
    console.log('User 1: user1@example.com');
    console.log('User 2: user2@example.com');

  } catch (error) {
    console.error('Error seeding database:', error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

seedDatabase();
