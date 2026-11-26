const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function setupDatabase() {
  let connection;
  
  try {
    console.log('Connecting to MySQL...');
    
    // Connect without database selection first
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      port: process.env.DB_PORT || 3306
    });

    console.log('Connected successfully!');

    // Create database if it doesn't exist
    const dbName = process.env.DB_NAME || 'store_rating_db';
    console.log(`Creating database: ${dbName}`);
    await connection.query(`CREATE DATABASE IF NOT EXISTS ${dbName}`);
    console.log('Database created successfully!');

    // Use the database
    await connection.query(`USE ${dbName}`);

    // Read and execute schema file
    console.log('Creating tables...');
    const schemaPath = path.join(__dirname, '../database/schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');
    
    // Split by semicolon and execute each statement
    const statements = schema.split(';').filter(stmt => stmt.trim());
    for (const statement of statements) {
      if (statement.trim()) {
        await connection.query(statement);
      }
    }
    console.log('Tables created successfully!');

    // Ask if user wants to seed data
    console.log('\nTo seed the database with sample data, run:');
    console.log(`mysql -u ${process.env.DB_USER} -p ${dbName} < database/seed.sql`);
    console.log('\nOr manually execute the seed.sql file.');
    console.log('\nSetup completed successfully!');

  } catch (error) {
    console.error('Error during setup:', error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

setupDatabase();
