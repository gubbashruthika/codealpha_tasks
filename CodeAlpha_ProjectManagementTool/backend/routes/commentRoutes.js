const express = require('express');
const {
  createComment,
  getTaskComments,
  updateComment,
  deleteComment
} = require('../controllers/commentController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', authMiddleware, createComment);
router.get('/task/:taskId', authMiddleware, getTaskComments);
router.put('/:id', authMiddleware, updateComment);
router.delete('/:id', authMiddleware, deleteComment);

module.exports = router;