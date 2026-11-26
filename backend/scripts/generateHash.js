// Script to generate bcrypt hash for password
// Run with: node scripts/generateHash.js
// After running npm install in backend directory

const bcrypt = require('bcryptjs');

const password = 'Admin@123';

bcrypt.hash(password, 10).then(hash => {
  console.log('Password:', password);
  console.log('Bcrypt hash:', hash);
  console.log('\nCopy this hash and update the seed.sql file.');
  console.log('\nSQL statement:');
  console.log(`INSERT INTO users (name, email, password, address, role) VALUES`);
  console.log(`('System Administrator Account', 'admin@store.com', '${hash}', '123 Admin Street, Admin City', 'admin');`);
}).catch(err => {
  console.error('Error generating hash:', err);
  console.error('\nMake sure you have run "npm install" in the backend directory first.');
});
