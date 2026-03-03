// authMiddleware.js
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// ======================
// Middleware proteksi route (harus login)
// ======================
exports.protect = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  if (!authHeader) {
    return res.status(401).json({ message: 'Token tidak ditemukan' });
  }

  const token = authHeader.split(' ')[1];
  if (!token) {
    return res.status(401).json({ message: 'Token tidak valid' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select('-password'); // jangan kirim password
    if (!user) {
      return res.status(401).json({ message: 'User tidak ditemukan' });
    }

    req.user = user;
    next(); // wajib dipanggil untuk lanjut ke middleware/handler berikutnya
  } catch (err) {
    console.error('JWT Error:', err);
    return res.status(403).json({ message: 'Token tidak valid' });
  }
};

// ======================
// Middleware khusus admin
// ======================
exports.admin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: 'User tidak ditemukan' });
  }
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Hanya admin yang bisa mengakses' });
  }
  next(); // wajib dipanggil
};