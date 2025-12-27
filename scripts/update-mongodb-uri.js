/**
 * Update MongoDB URI Script
 * 
 * This script updates the MongoDB URI in the vercel.json file
 * with a connection string provided as a command line argument.
 * 
 * Usage:
 * node update-mongodb-uri.js "your-mongodb-connection-string"
 */

const fs = require('fs');
const path = require('path');

// Get the MongoDB URI from command line argument
const newMongoURI = process.argv[2];

if (!newMongoURI) {
  console.error('Error: No MongoDB connection string provided.');
  console.error('Usage: node update-mongodb-uri.js "your-mongodb-connection-string"');
  process.exit(1);
}

// Path to vercel.json file
const vercelJsonPath = path.join(__dirname, '..', 'vercel.json');

// Check if vercel.json exists
if (!fs.existsSync(vercelJsonPath)) {
  console.error(`Error: vercel.json not found at ${vercelJsonPath}`);
  process.exit(1);
}

try {
  // Read the vercel.json file
  const vercelJson = JSON.parse(fs.readFileSync(vercelJsonPath, 'utf8'));
  
  // Update the MONGO_URI
  if (vercelJson.env && vercelJson.env.MONGO_URI) {
    // Store the old URI for display (with credentials masked)
    const oldUri = vercelJson.env.MONGO_URI.replace(/\/\/(.+):(.+)@/, '//***:***@');
    
    // Update the URI
    vercelJson.env.MONGO_URI = newMongoURI;
    
    // Write the updated JSON back to the file
    fs.writeFileSync(vercelJsonPath, JSON.stringify(vercelJson, null, 2));
    
    // Mask the new URI for display
    const maskedNewUri = newMongoURI.replace(/\/\/(.+):(.+)@/, '//***:***@');
    
    console.log('✅ MongoDB URI updated successfully in vercel.json!');
    console.log(`Old URI: ${oldUri}`);
    console.log(`New URI: ${maskedNewUri}`);
  } else {
    console.error('Error: MONGO_URI not found in vercel.json env section.');
    process.exit(1);
  }
} catch (error) {
  console.error('Error updating vercel.json:', error.message);
  process.exit(1);
}