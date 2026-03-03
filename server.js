const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path');
const morgan = require('morgan');

dotenv.config();
const connectDB = require('./config/db');

// Routes
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();

// ======================
// Connect MongoDB
// ======================
connectDB();

// ======================
// Middleware
// ======================
app.use(cors());
app.use(express.json()); // Parse JSON body
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded body
app.use(morgan('dev')); // Logging HTTP request ke console

// ======================
// Static folder for uploaded files
// ======================
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ======================
// API Routes
// ======================
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// ======================
// Health Check
// ======================
app.get('/', (req, res) => {
  res.send('Toko Digital API is running...');
});

// ======================
// 404 Not Found
// ======================
app.use((req, res, next) => {
  res.status(404).json({ message: 'Route not found' });
});

// ======================
// Global Error Handler
// ======================
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: 'Server error',
    error: err.message
  });
});

// ======================
// Start server
// ======================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});