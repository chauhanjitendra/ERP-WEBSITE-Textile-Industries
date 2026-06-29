const mongoose = require('mongoose');

const invoiceSchema = new mongoose.Schema({
  invoiceNumber: { type: String, required: true, unique: true },
  orderType: { type: String, enum: ['purchase', 'sale'], required: true },
  reference: { type: String, required: true },
  gstRate: { type: Number, default: 18 },
  totalAmount: { type: Number, required: true },
  gstAmount: { type: Number, required: true },
  netAmount: { type: Number, required: true },
  status: { type: String, enum: ['unpaid', 'paid'], default: 'unpaid' },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.models.Invoice || mongoose.model('Invoice', invoiceSchema);
