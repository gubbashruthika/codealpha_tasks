const Task = require('../models/Task');
const Project = require('../models/Project');
const Notification = require('../models/Notification');

// Create task
exports.createTask = async (req, res) => {
  try {
    const { title, description, projectId, assignee, priority, dueDate } = req.body;
    const task = new Task({
      title,
      description,
      project: projectId,
      assignee,
      priority,
      dueDate,
      createdBy: req.userId
    });
    await task.save();
    await Project.findByIdAndUpdate(projectId, { $push: { tasks: task._id } });

    // Create notification for assignee (and emit in real-time if connected)
    if (assignee) {
      try {
        const notif = await Notification.create({
          recipient: assignee,
          type: 'task_assigned',
          message: `You were assigned a task: ${title}`,
          task: task._id,
          project: task.project,
          link: `/project/${task.project}`
        });
        const socketId = req.io?.userSockets?.[assignee];
        if (socketId) {
          req.io.to(socketId).emit('notification', notif);
        }
      } catch (e) {
        console.error('Failed to create/emit task_assigned notification', e.message);
      }
    }

    // populate and return the task using a fresh query to avoid chaining issues
    const populatedTask = await Task.findById(task._id)
      .populate('assignee', '-password')
      .populate('createdBy', '-password');
    res.status(201).json(populatedTask);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get tasks for project
exports.getProjectTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ project: req.params.projectId })
      .populate('assignee', '-password')
      .populate('createdBy', '-password')
      .populate({ path: 'comments', populate: { path: 'author', select: '-password' } })
      .sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single task
exports.getTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate('assignee', '-password')
      .populate('createdBy', '-password')
      .populate({ path: 'comments', populate: { path: 'author', select: '-password' } });
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update task
exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found' });

    const oldAssignee = task.assignee?.toString();
    const newAssignee = req.body.assignee?.toString();

    Object.assign(task, req.body);
    task.updatedAt = Date.now();
    await task.save();

    // Notify new assignee if changed (persist + real-time emit)
    if (oldAssignee !== newAssignee && req.body.assignee) {
      try {
        const notif = await Notification.create({
          recipient: req.body.assignee,
          type: 'task_assigned',
          message: `You were assigned a task: ${task.title}`,
          task: task._id,
          project: task.project,
          link: `/project/${task.project}`
        });
        const socketId = req.io?.userSockets?.[req.body.assignee];
        if (socketId) {
          req.io.to(socketId).emit('notification', notif);
        }
      } catch (e) {
        console.error('Failed to create/emit task_assigned notification', e.message);
      }
    }

    const populatedTask = await Task.findById(task._id)
      .populate('assignee', '-password')
      .populate('createdBy', '-password');
    res.json(populatedTask);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update task status
exports.updateTaskStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { status, updatedAt: Date.now() },
      { new: true }
    ).populate('assignee', '-password').populate('createdBy', '-password');

    res.json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete task
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found' });

    await Project.findByIdAndUpdate(task.project, { $pull: { tasks: task._id } });
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: 'Task deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};