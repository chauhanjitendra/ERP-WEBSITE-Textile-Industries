const mongoose = require('mongoose');

const salesOrderSchema = new mongoose.Schema({
  customer: { type: String, required: true },
  item: { type: String, required: true },
  quantity: { type: Number, required: true },
  unitPrice: { type: Number, required: true },
  status: { type: String, enum: ['draft', 'confirmed', 'delivered'], default: 'draft' },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.models.SalesOrder || mongoose.model('SalesOrder', salesOrderSchema);
