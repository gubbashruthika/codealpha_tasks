const express = require('express');
const {
  createProject,
  getUserProjects,
  getProject,
  updateProject,
  addMember,
  removeMember,
  deleteProject
} = require('../controllers/projectController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', authMiddleware, createProject);
router.get('/', authMiddleware, getUserProjects);
router.get('/:id', authMiddleware, getProject);
router.put('/:id', authMiddleware, updateProject);
router.post('/:id/members', authMiddleware, addMember);
router.delete('/:id/members', authMiddleware, removeMember);
router.delete('/:id', authMiddleware, deleteProject);

module.exports = router;