/**
 * MongoDB Connection Test Script
 * 
 * This script tests the connection to MongoDB using the connection string
 * from your .env file or a provided connection string.
 * 
 * Usage:
 * 1. Make sure you have Node.js installed
 * 2. Run: node test-mongodb-connection.js
 * 3. Or with a specific connection string: node test-mongodb-connection.js "your-connection-string"
 */

const mongoose = require('mongoose');
require('dotenv').config({ path: '../server/.env' });

// Get connection string from command line argument or .env file
const connectionString = process.argv[2] || process.env.MONGO_URI;

if (!connectionString) {
  console.error('Error: No MongoDB connection string provided.');
  console.error('Please either:');
  console.error('1. Add MONGO_URI to your server/.env file');
  console.error('2. Pass the connection string as an argument: node test-mongodb-connection.js "your-connection-string"');
  process.exit(1);
}

console.log('Testing MongoDB connection...');
console.log(`Connection string: ${connectionString.replace(/\/\/(.+):(.+)@/, '//***:***@')}`);

mongoose.connect(connectionString, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('✅ MongoDB connection successful!');
  console.log('Connection details:');
  
  // Get connection information
  const conn = mongoose.connection;
  console.log(`Connected to: ${conn.name}`);
  console.log(`Host: ${conn.host}`);
  console.log(`Port: ${conn.port}`);
  
  // List collections
  console.log('\nCollections in this database:');
  conn.db.listCollections().toArray()
    .then(collections => {
      if (collections.length === 0) {
        console.log('No collections found (empty database)');
      } else {
        collections.forEach(collection => {
          console.log(`- ${collection.name}`);
        });
      }
      
      // Close connection and exit
      mongoose.connection.close();
      console.log('\nConnection closed.');
      process.exit(0);
    })
    .catch(err => {
      console.error('Error listing collections:', err);
      mongoose.connection.close();
      process.exit(1);
    });
})
.catch(err => {
  console.error('❌ MongoDB connection failed!');
  console.error('Error details:', err.message);
  
  // Provide troubleshooting tips based on error message
  if (err.message.includes('ENOTFOUND')) {
    console.error('\nTroubleshooting tips:');
    console.error('- Check if the cluster name in your connection string is correct');
    console.error('- Verify that your MongoDB Atlas cluster is active');
  } else if (err.message.includes('Authentication failed')) {
    console.error('\nTroubleshooting tips:');
    console.error('- Check if your username and password are correct');
    console.error('- Ensure the username has access to the database');
  } else if (err.message.includes('ETIMEDOUT')) {
    console.error('\nTroubleshooting tips:');
    console.error('- Check your network connection');
    console.error('- Verify that your IP address is whitelisted in MongoDB Atlas');
  }
  
  process.exit(1);
});