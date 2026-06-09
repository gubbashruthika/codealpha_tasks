const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name:      { type: String, required: true },
  email:     { type: String, required: true, unique: true },
  password:  { type: String, required: true },
  bio:       { type: String, default: '' },
  headline:  { type: String, default: 'Open to meaningful professional connections' },
  company:   { type: String, default: '' },
  location:  { type: String, default: '' },
  website:   { type: String, default: '' },
  skills:    [{ type: String }],
  avatar:    { type: String, default: '' },
  coverColor:{ type: String, default: '#2563eb' },
  followers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  following: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
