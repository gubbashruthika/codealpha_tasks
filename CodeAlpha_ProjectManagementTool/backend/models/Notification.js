const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  recipient:  { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type:       { type: String, enum: ['task_assigned', 'task_updated', 'comment_added', 'project_member_added'], required: true },
  message:    { type: String, required: true },
  task:       { type: mongoose.Schema.Types.ObjectId, ref: 'Task' },
  project:    { type: mongoose.Schema.Types.ObjectId, ref: 'Project' },
  link:       { type: String, default: '' },
  read:       { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Notification', notificationSchema);
