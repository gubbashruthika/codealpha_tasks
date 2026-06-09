const express = require('express');
const router = express.Router();
const { createPost, getFeed, likePost, deletePost } = require('../controllers/postController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getFeed);
router.post('/', protect, createPost);
router.put('/:id/like', protect, likePost);
router.delete('/:id', protect, deletePost);

module.exports = router;