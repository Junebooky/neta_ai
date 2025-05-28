const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001; // This is already correct

// Middleware
// Dynamic CORS configuration
const allowedOrigins = process.env.CORS_ORIGIN 
  ? process.env.CORS_ORIGIN.split(',') 
  : ['http://localhost:3000'];

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) === -1) {
      const msg = 'The CORS policy for this site does not allow access from the specified Origin.';
      return callback(new Error(msg), false);
    }
    return callback(null, true);
  }
}));

app.use(express.json()); // Parse JSON request bodies

// Import routes
const authRoutes = require('./routes/auth');
const chatRoutes = require('./routes/chat'); // Import chat routes

// Use routes
app.use('/api/auth', authRoutes);
app.use('/api/chat', chatRoutes); // Mount chat routes under /api/chat prefix

app.get('/', (req, res) => {
  res.send('Hello from MVP Chat App Backend!');
});

// Start server only if this file is run directly
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(\`Server is running on port \${PORT}\`);
  });
}

module.exports = app; // Export app for testing
