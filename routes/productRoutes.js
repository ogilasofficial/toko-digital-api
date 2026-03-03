// routes/productRoutes.js
const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');

const { protect, admin } = require('../middleware/authMiddleware');

// ======================
// Pastikan folder upload ada
// ======================
const ensureFolder = (folder) => {
  if (!fs.existsSync(folder)) {
    fs.mkdirSync(folder, { recursive: true });
  }
};
ensureFolder('uploads/images');
ensureFolder('uploads/products');

// ======================
// Multer storage setup
// ======================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.fieldname === 'image') cb(null, 'uploads/images');
    else if (file.fieldname === 'productFile') cb(null, 'uploads/products');
    else cb(new Error('Field tidak dikenal'));
  },
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});

const upload = multer({ storage });

// ======================
// Upload multi-file: image + productFile
// ======================
const cpUpload = (req, res, next) => {
  const uploadHandler = upload.fields([
    { name: 'image', maxCount: 1 },
    { name: 'productFile', maxCount: 1 }
  ]);
  uploadHandler(req, res, function (err) {
    if (err) {
      console.error('Upload Error:', err);
      return res.status(400).json({ message: err.message });
    }
    next(); // Lanjut ke controller
  });
};

// ======================
// Product Routes
// ======================

// Lihat semua produk (publik)
router.get('/', getAllProducts);

// Lihat detail 1 produk (publik)
router.get('/:id', getProductById);

// Tambah produk baru (admin)
router.post('/', protect, admin, cpUpload, createProduct);

// Update produk (admin)
router.put('/:id', protect, admin, cpUpload, updateProduct);

// Hapus produk (admin)
router.delete('/:id', protect, admin, deleteProduct);

module.exports = router;