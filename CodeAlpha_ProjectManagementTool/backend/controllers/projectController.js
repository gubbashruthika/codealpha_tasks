const Project = require('../models/Project');
const User = require('../models/User');
const Notification = require('../models/Notification');

// Create project
exports.createProject = async (req, res) => {
  try {
    const { name, description, color } = req.body;
    const project = new Project({
      name,
      description,
      color,
      owner: req.userId,
      members: [req.userId]
    });
    await project.save();
    await User.findByIdAndUpdate(req.userId, { $push: { projects: project._id } });
    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all projects for user
exports.getUserProjects = async (req, res) => {
  try {
    const projects = await Project.find({
      $or: [{ owner: req.userId }, { members: req.userId }]
    }).populate('owner').populate('members', '-password').sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single project
exports.getProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('owner')
      .populate('members', '-password')
      .populate({ path: 'tasks', populate: { path: 'assignee', select: '-password' } });
    if (!project) return res.status(404).json({ error: 'Project not found' });
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update project
exports.updateProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ error: 'Project not found' });
    if (project.owner.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized' });
    }
    Object.assign(project, req.body);
    project.updatedAt = Date.now();
    await project.save();
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Add member to project
exports.addMember = async (req, res) => {
  try {
    const { memberId } = req.body;
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ error: 'Project not found' });
    if (project.owner.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized' });
    }
    if (!project.members.includes(memberId)) {
      project.members.push(memberId);
      await project.save();

      // Create notification
      const notif = await Notification.create({
        recipient: memberId,
        type: 'project_member_added',
        message: `You were added to project: ${project.name}`,
        project: project._id,
        link: `/project/${project._id}`
      });

      // emit real-time notification if recipient is connected
      try {
        const socketId = req.io?.userSockets?.[memberId];
        if (socketId) {
          req.io.to(socketId).emit('notification', notif);
        }
      } catch (e) {
        console.error('Failed to emit project_member_added notification', e.message);
      }
    }
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Remove member from project
exports.removeMember = async (req, res) => {
  try {
    const { memberId } = req.body;
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ error: 'Project not found' });
    if (project.owner.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized' });
    }
    project.members = project.members.filter(m => m.toString() !== memberId);
    await project.save();
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete project
exports.deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ error: 'Project not found' });
    if (project.owner.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized' });
    }
    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: 'Project deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
