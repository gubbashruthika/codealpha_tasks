const express = require('express');
const router = express.Router({ mergeParams: true });
const { addComment, getComments } = require('../controllers/commentController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getComments);
router.post('/', protect, addComment);

module.exports = router;