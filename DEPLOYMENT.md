# Deploying Your DataSaver Application

This guide will show you how to deploy your full-stack application.

## Prerequisites
- Node.js installed on the server.

## Deployment Steps

1. **Build the Frontend**
   Open your terminal in the project folder and run:
   ```bash
   npm run build
   ```
   This creates a `dist` folder with your optimized frontend files.

2. **Prepare the Server**
   Ensure your `server/index.js` allows serving static files (already configured):
   ```javascript
   const distPath = path.join(__dirname, '../dist');
   app.use(express.static(distPath));
   ```

3. **Run the Application**
   To start the application in production mode:
   ```bash
   npm start
   ```
   This command runs `node server/index.js`, which starts the backend API and serves the frontend from the `dist` folder at port 5000 (or your configured port).

4. **Verify Deployment**
   Open your browser and navigate to `http://localhost:5000`. You should see your application running.

## Database
The application uses SQLite, which stores data in a `database.sqlite` file in the `server` directory. Ensure this file is persisted if you move environments.

## Deployment to Hosting Providers (e.g., Render, Railway)
1. **Push your code to GitHub**.
2. **Connect your repository** to the hosting provider.
3. **Build Command**: `npm install && npm run build`
4. **Start Command**: `npm start`
