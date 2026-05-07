const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dns = require('dns');
require('dotenv').config();

// Force Google DNS for MongoDB Atlas SRV resolution
dns.setServers(['8.8.8.8', '8.8.4.4']);

const showtimeRoutes = require('./routes/showtimeRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Request Logger
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Routes
app.use('/api/showtimes', showtimeRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);

// --- DEPLOYMENT CONFIGURATION ---
// Serve static files from the React frontend 'dist' folder
app.use(express.static(path.join(__dirname, '../frontend/dist')));

// Catch-all route to serve index.html for React Router paths
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/dist', 'index.html'));
});
// -------------------------------

const { MongoMemoryServer } = require('mongodb-memory-server');

// Database Connection
const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/moviematrix';
    
    await mongoose.connect(uri);
    console.log(`Connected to MongoDB at: ${uri}`);
    
    // Auto-seed if empty
    const Showtime = require('./models/Showtime');
    const Movie = require('./models/Movie');
    const Theater = require('./models/Theater');
    const User = require('./models/User');
    
    // Seed Admin User
    const adminExists = await User.findOne({ email: 'admin@moviematrix.com' });
    if (!adminExists) {
      console.log('Seeding static admin user...');
      await User.create({
        name: 'System Admin',
        email: 'admin@moviematrix.com',
        password: 'admin123',
        role: 'admin'
      });
    }

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (err) {
    console.error('MongoDB connection error:', err);
  }
};

connectDB();
