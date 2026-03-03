const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, default: '' },
  price: { type: Number, required: true },
  image: { type: String, default: '' },      // path gambar
  demoLink: { type: String, default: '' },   // link demo online
  filePath: { type: String, default: '' },   // path file ZIP
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Product', productSchema);