const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  roomId:   { type: String, required: true, unique: true },
  name:     { type: String, required: true },
  host:     { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  password: { type: String, default: '' },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Room', roomSchema);