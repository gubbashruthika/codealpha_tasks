const express = require('express');
const router = express.Router();
const { getAllUsers, getUserProfile, updateProfile, getUserPosts, followUser } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getAllUsers);
router.get('/:id/posts', protect, getUserPosts);
router.put('/:id', protect, updateProfile);
router.put('/:id/follow', protect, followUser);
router.get('/:id', protect, getUserProfile);

module.exports = router;