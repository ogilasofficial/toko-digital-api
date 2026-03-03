const Product = require('../models/Product');

// Tambah produk baru (Admin)
exports.createProduct = async (req, res) => {
  try {
    const { name, description, price, demoLink } = req.body;

    // File gambar
    const image = req.file ? `/uploads/images/${req.file.filename}` : '';

    // File produk (ZIP)
    const filePath = req.files && req.files.productFile
      ? `/uploads/products/${req.files.productFile[0].filename}`
      : '';

    const product = await Product.create({
      name,
      description,
      price,
      image,
      demoLink,
      filePath
    });

    res.status(201).json({ success: true, product });
  } catch (err) {
    console.error('Create Product Error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// Lihat semua produk
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json({ success: true, products });
  } catch (err) {
    console.error('Get All Products Error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// Lihat 1 produk detail
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Produk tidak ditemukan' });

    res.json({ success: true, product });
  } catch (err) {
    console.error('Get Product By ID Error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// Update produk (Admin)
exports.updateProduct = async (req, res) => {
  try {
    const { name, description, price, demoLink } = req.body;
    const updatedData = { name, description, price, demoLink };

    // Update file jika ada
    if (req.file) updatedData.image = `/uploads/images/${req.file.filename}`;
    if (req.files && req.files.productFile) updatedData.filePath = `/uploads/products/${req.files.productFile[0].filename}`;

    const product = await Product.findByIdAndUpdate(req.params.id, updatedData, { new: true });
    if (!product) return res.status(404).json({ success: false, message: 'Produk tidak ditemukan' });

    res.json({ success: true, product });
  } catch (err) {
    console.error('Update Product Error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// Hapus produk (Admin)
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Produk tidak ditemukan' });

    res.json({ success: true, message: 'Produk berhasil dihapus' });
  } catch (err) {
    console.error('Delete Product Error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
};