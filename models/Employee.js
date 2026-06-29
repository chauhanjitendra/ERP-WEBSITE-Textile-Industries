const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, default: 'worker' },
  phone: { type: String },
  email: { type: String },
  joinedAt: { type: Date, default: Date.now },
  status: { type: String, enum: ['active', 'inactive'], default: 'active' },
});

module.exports = mongoose.models.Employee || mongoose.model('Employee', employeeSchema);
