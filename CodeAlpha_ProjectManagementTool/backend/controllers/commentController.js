const Comment = require('../models/Comment');
const Task = require('../models/Task');
const Notification = require('../models/Notification');
const User = require('../models/User');

// Create comment
exports.createComment = async (req, res) => {
  try {
    const { text, taskId } = req.body;
    const comment = new Comment({
      text,
      task: taskId,
      author: req.userId
    });
    await comment.save();
    await Task.findByIdAndUpdate(taskId, { $push: { comments: comment._id } });

    // Get task to find assignee for notification
    const task = await Task.findById(taskId).populate('assignee');
    if (task.assignee && task.assignee._id.toString() !== req.userId) {
      try {
        const author = await User.findById(req.userId);
        const notif = await Notification.create({
          recipient: task.assignee._id,
          type: 'comment_added',
          message: `${author.name} commented on your task: ${task.title}`,
          task: taskId,
          project: task.project,
          link: `/project/${task.project}`
        });
        const recipientId = task.assignee._id.toString();
        const socketId = req.io?.userSockets?.[recipientId];
        if (socketId) {
          req.io.to(socketId).emit('notification', notif);
        }
      } catch (e) {
        console.error('Failed to create/emit comment_added notification', e.message);
      }
    }

    const populatedComment = await comment.populate('author', '-password');
    res.status(201).json(populatedComment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get comments for task
exports.getTaskComments = async (req, res) => {
  try {
    const comments = await Comment.find({ task: req.params.taskId })
      .populate('author', '-password')
      .sort({ createdAt: -1 });
    res.json(comments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update comment
exports.updateComment = async (req, res) => {
  try {
    const { text } = req.body;
    const comment = await Comment.findById(req.params.id);
    if (!comment) return res.status(404).json({ error: 'Comment not found' });
    if (comment.author.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized' });
    }
    comment.text = text;
    comment.updatedAt = Date.now();
    await comment.save();
    const populatedComment = await comment.populate('author', '-password');
    res.json(populatedComment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete comment
exports.deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) return res.status(404).json({ error: 'Comment not found' });
    if (comment.author.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized' });
    }
    await Task.findByIdAndUpdate(comment.task, { $pull: { comments: comment._id } });
    await Comment.findByIdAndDelete(req.params.id);
    res.json({ message: 'Comment deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};