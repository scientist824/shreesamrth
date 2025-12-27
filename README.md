# Shree Samarth Classes

This is the tuition application for Shree Samarth Classes Asond - a website for deploying and hosting the Samarth class platform.

## Deployment Instructions for Vercel

### Prerequisites

1. Create a MongoDB Atlas account and set up a cluster
2. Create a Vercel account
3. Install Vercel CLI: `npm i -g vercel`

### Steps to Deploy

1. **Update Environment Variables**

   - In `vercel.json`, update the `MONGO_URI` with your MongoDB Atlas connection string
   - Replace `<your_username>`, `<your_password>`, `<your_cluster>`, and `<your_database>` with your actual MongoDB Atlas credentials
   - For detailed instructions on setting up MongoDB Atlas and getting your connection string, see the [MongoDB Setup Guide](./MONGODB_SETUP.md)
   - You can also use the provided script to update the MongoDB URI automatically:
     ```bash
     # Navigate to the scripts directory
     cd scripts
     
     # Run the update script with your connection string
     node update-mongodb-uri.js "your-mongodb-connection-string"
     ```

2. **Update Client Environment**

   - In `client/.env`, update `REACT_APP_API_URL` with your actual Vercel deployment URL once deployed

3. **Deploy to Vercel**

   ```bash
   # Login to Vercel
   vercel login
   
   # Deploy
   vercel
   ```

4. **Configure Environment Variables in Vercel Dashboard**

   - Go to your project in the Vercel dashboard
   - Navigate to Settings > Environment Variables
   - Add the following environment variables:
     - `MONGO_URI`: Your MongoDB Atlas connection string
     - `JWT_SECRET`: Your JWT secret key
     - `NODE_ENV`: Set to `production`

5. **Redeploy if Needed**

   ```bash
   vercel --prod
   ```

## Troubleshooting Deployment Issues

1. **API Connection Issues**
   - Ensure `REACT_APP_API_URL` in `client/.env` points to your Vercel deployment URL
   - Check that MongoDB Atlas IP whitelist includes Vercel's IP ranges or is set to allow access from anywhere

2. **Build Failures**
   - Check Vercel build logs for specific errors
   - Ensure all dependencies are correctly listed in package.json files

3. **MongoDB Connection Issues**
   - Verify your MongoDB Atlas connection string is correct
   - Ensure your MongoDB Atlas user has the correct permissions
   - Use the provided test script to verify your connection:
     ```bash
     # Navigate to the scripts directory
     cd scripts
     
     # Install mongoose if not already installed
     npm install mongoose
     
     # Test the connection
     node test-mongodb-connection.js
     
     # Or test with a specific connection string
     node test-mongodb-connection.js "your-mongodb-connection-string"
     ```

4. **404 Errors on Routes**
   - Verify the routes configuration in `vercel.json`
   - Check that the server is correctly serving the React app for client-side routes
