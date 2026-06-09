const Comment = require('../models/Comment');

const addComment = async (req, res) => {
  const { content } = req.body;
  try {
    const comment = await Comment.create({
      post: req.params.postId,
      author: req.user.id,
      content,
    });
    const populated = await comment.populate('author', 'name avatar');
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getComments = async (req, res) => {
  try {
    const comments = await Comment.find({ post: req.params.postId })
      .populate('author', 'name avatar')
      .sort({ createdAt: -1 });
    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { addComment, getComments };