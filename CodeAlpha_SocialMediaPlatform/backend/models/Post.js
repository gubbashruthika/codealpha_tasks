const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  author:  { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  content: { type: String, required: true },
  title:   { type: String, default: '' },
  category:{ type: String, enum: ['Update', 'Hiring', 'Project', 'Learning', 'Question'], default: 'Update' },
  tags:    [{ type: String }],
  visibility: { type: String, enum: ['Public', 'Connections'], default: 'Public' },
  image:   { type: String, default: '' },
  likes:   [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
}, { timestamps: true });

module.exports = mongoose.model('Post', postSchema);
