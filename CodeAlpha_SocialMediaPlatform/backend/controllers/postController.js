const Post = require('../models/Post');
const User = require('../models/User');
const Comment = require('../models/Comment');

// Create post
const createPost = async (req, res) => {
  const { content, title, category, tags, visibility } = req.body;
  try {
    const post = await Post.create({
      author: req.user.id,
      content,
      title,
      category,
      tags: Array.isArray(tags) ? tags : String(tags || '').split(',').map(tag => tag.trim()).filter(Boolean),
      visibility,
      image: req.file ? req.file.filename : '',
    });
    const populated = await post.populate('author', 'name avatar headline company');
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get feed posts
const getFeed = async (req, res) => {
  try {
    const { type } = req.query;
    let filter = {};
    let sort   = { createdAt: -1 };

    if (type === 'following') {
      const currentUser = await User.findById(req.user.id).select('following');
      filter.author = { $in: [req.user.id, ...(currentUser.following || [])] };
    }

    if (type === 'trending') {
      sort = { likes: -1, createdAt: -1 };
    }

    const posts = await Post.find(filter)
      .populate('author', 'name avatar headline company')
      .sort(sort);
    const commentCounts = await Comment.aggregate([
      { $match: { post: { $in: posts.map(post => post._id) } } },
      { $group: { _id: '$post', count: { $sum: 1 } } },
    ]);
    const countMap = new Map(commentCounts.map(item => [item._id.toString(), item.count]));
    res.json(posts.map(post => ({
      ...post.toObject(),
      commentCount: countMap.get(post._id.toString()) || 0,
    })));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Like / Unlike post
const likePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    const alreadyLiked = post.likes.includes(req.user.id);
    if (alreadyLiked) {
      post.likes = post.likes.filter(id => id.toString() !== req.user.id);
    } else {
      post.likes.push(req.user.id);
    }
    await post.save();
    res.json({ likes: post.likes.length, liked: !alreadyLiked });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete post
const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    if (post.author.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    await post.deleteOne();
    res.json({ message: 'Post deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { createPost, getFeed, likePost, deletePost };
