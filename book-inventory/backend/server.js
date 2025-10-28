const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Atlas connected successfully'))
  .catch((err) => console.error('❌ Database connection failed:', err));

// Import Routes
const bookRoutes = require('./routes/bookRoutes');

// API Routes
app.use('/api/books', bookRoutes);

// Serve frontend (optional for deployment)
const __dirname1 = path.resolve();
app.use(express.static(path.join(__dirname1, '/frontend/build')));
app.get('*', (req, res) =>
  res.sendFile(path.resolve(__dirname1, 'frontend', 'build', 'index.html'))
);

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
