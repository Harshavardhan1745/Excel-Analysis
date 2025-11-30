const mongoose = require('mongoose');
const DatasetSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  filename: String,
  sheets: [String],
  data: mongoose.Schema.Types.Mixed,
  uploadedAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Dataset', DatasetSchema);