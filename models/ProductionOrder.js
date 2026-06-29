const mongoose = require('mongoose');

const productionOrderSchema = new mongoose.Schema({
  productName: { type: String, required: true },
  quantity: { type: Number, required: true },
  status: { type: String, enum: ['planned', 'in-progress', 'completed'], default: 'planned' },
  startDate: { type: Date, default: Date.now },
  endDate: { type: Date },
});

module.exports = mongoose.models.ProductionOrder || mongoose.model('ProductionOrder', productionOrderSchema);
