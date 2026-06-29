const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  sku: { type: String, required: true, unique: true },
  quantity: { type: Number, default: 0 },
  unitPrice: { type: Number, default: 0 },
  category: { type: String },
  updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.models.InventoryItem || mongoose.model('InventoryItem', inventorySchema);
