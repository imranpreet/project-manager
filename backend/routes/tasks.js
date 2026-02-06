const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const Project = require('../models/Project');
const { protect } = require('../middleware/auth');

// @route   POST /api/tasks
// @desc    Create a new task
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const {
      title,
      description,
      project,
      status,
      priority,
      assignee,
      dueDate,
      estimatedTime,
      tags,
      subTasks
    } = req.body;

    // Validate required fields
    if (!title || !title.trim()) {
      return res.status(400).json({ success: false, message: 'Task title is required' });
    }

    if (!project) {
      return res.status(400).json({ success: false, message: 'Project ID is required. Please select a project.' });
    }

    // Verify project exists
    const projectDoc = await Project.findById(project);
    if (!projectDoc) {
      return res.status(404).json({ 
        success: false, 
        message: 'Project not found. Please select a valid project or create a new one.' 
      });
    }

    // Check if user has access to this project (owner or member)
    const isOwner = projectDoc.owner.toString() === req.user._id.toString();
    const isMember = projectDoc.members && projectDoc.members.some(member => {
      const memberId = member.user ? member.user.toString() : member.toString();
      return memberId === req.user._id.toString();
    });
    
    if (!isOwner && !isMember) {
      return res.status(403).json({ 
        success: false, 
        message: 'You do not have permission to create tasks in this project' 
      });
    }

    // Prepare task data with defaults
    const taskData = {
      title: title.trim(),
      description: description ? description.trim() : '',
      project,
      status: status || 'todo',
      priority: priority || 'medium',
      reporter: req.user._id,
      dueDate,
      estimatedTime: estimatedTime || 0,
      tags: tags || [],
      subTasks: subTasks || []
    };

    // Only add assignee if it's a valid value (not empty string)
    if (assignee && assignee.trim() !== '') {
      taskData.assignee = assignee;
    }

    // Create task
    const task = await Task.create(taskData);

    // Populate task details
    const populatedTask = await Task.findById(task._id)
      .populate('assignee', 'name email avatar')
      .populate('reporter', 'name email avatar')
      .populate('project', 'name key');

    // Emit socket event safely
    const io = req.app.get('io');
    if (io) {
      io.to(`project-${project}`).emit('task-created', populatedTask);
      io.emit('task-updated', populatedTask); // For general updates
    }

    res.status(201).json({ success: true, data: populatedTask });
  } catch (error) {
    console.error('Task creation error:', error);
    
    // Handle specific errors
    if (error.name === 'CastError') {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid project ID format' 
      });
    }
    
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Failed to create task. Please try again.' 
    });
  }
});

// @route   GET /api/tasks
// @desc    Get all tasks (with filters)
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const { project, status, assignee, priority } = req.query;

    const filter = {};
    if (project) filter.project = project;
    if (status) filter.status = status;
    if (assignee) filter.assignee = assignee;
    if (priority) filter.priority = priority;

    const tasks = await Task.find(filter)
      .populate('assignee', 'name email avatar')
      .populate('reporter', 'name email avatar')
      .populate('project', 'name key')
      .sort({ position: 1, createdAt: -1 });

    res.json({ success: true, data: tasks || [] });
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Failed to fetch tasks',
      data: [] 
    });
  }
});

// @route   GET /api/tasks/:id
// @desc    Get task by ID
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate('assignee', 'name email avatar')
      .populate('reporter', 'name email avatar')
      .populate('project', 'name key');

    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    res.json({ success: true, data: task });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   PUT /api/tasks/:id
// @desc    Update task
// @access  Private
router.put('/:id', protect, async (req, res) => {
  try {
    let task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    // Update task with new data
    task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
      .populate('assignee', 'name email avatar')
      .populate('reporter', 'name email avatar')
      .populate('project', 'name key');

    // Emit socket events for real-time updates
    const io = req.app.get('io');
    if (io && task.project) {
      const projectId = task.project._id || task.project;
      io.to(`project-${projectId}`).emit('task-updated', task);
      io.emit('task-updated', task); // General update for all listeners
    }

    res.json({ success: true, data: task });
  } catch (error) {
    console.error('Task update error:', error);
    res.status(500).json({ success: false, message: error.message || 'Failed to update task' });
  }
});

// @route   PATCH /api/tasks/:id/status
// @desc    Update task status (for Kanban drag & drop)
// @access  Private
router.patch('/:id/status', protect, async (req, res) => {
  try {
    const { status, position } = req.body;

    if (!status) {
      return res.status(400).json({ success: false, message: 'Status is required' });
    }

    // Prepare update data
    const updateData = { status };
    if (position !== undefined) {
      updateData.position = position;
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    )
      .populate('assignee', 'name email avatar')
      .populate('reporter', 'name email avatar')
      .populate('project', 'name key');

    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    // Emit socket events for real-time Kanban updates
    const io = req.app.get('io');
    if (io && task.project) {
      const projectId = task.project._id || task.project;
      io.to(`project-${projectId}`).emit('task-updated', task);
      io.to(`project-${projectId}`).emit('task-status-changed', { taskId: task._id, status, position });
      io.emit('task-updated', task); // General update
    }

    res.json({ success: true, data: task });
  } catch (error) {
    console.error('Task status update error:', error);
    res.status(500).json({ success: false, message: error.message || 'Failed to update task status' });
  }
});

// @route   PATCH /api/tasks/:id/position
// @desc    Update task position (for drag and drop)
// @access  Private
router.patch('/:id/position', protect, async (req, res) => {
  try {
    const { position, status } = req.body;

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { position, status },
      { new: true }
    )
      .populate('assignee', 'name email avatar')
      .populate('reporter', 'name email avatar')
      .populate('project', 'name key');

    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    // Emit socket event
    const io = req.app.get('io');
    io.to(`project-${task.project._id}`).emit('task-moved', task);

    res.json({ success: true, data: task });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   DELETE /api/tasks/:id
// @desc    Delete task
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    const projectId = task.project;
    await task.deleteOne();

    // Emit socket event
    const io = req.app.get('io');
    io.to(`project-${projectId}`).emit('task-deleted', req.params.id);

    res.json({ success: true, message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   POST /api/tasks/:id/subtasks
// @desc    Add subtask
// @access  Private
router.post('/:id/subtasks', protect, async (req, res) => {
  try {
    const { title } = req.body;

    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    task.subTasks.push({ title, completed: false });
    await task.save();

    const updatedTask = await Task.findById(req.params.id)
      .populate('assignee', 'name email avatar')
      .populate('reporter', 'name email avatar')
      .populate('project', 'name key');

    // Emit socket event
    const io = req.app.get('io');
    io.to(`project-${task.project}`).emit('task-updated', updatedTask);

    res.json({ success: true, data: updatedTask });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   PUT /api/tasks/:id/subtasks/:subtaskId
// @desc    Update subtask
// @access  Private
router.put('/:id/subtasks/:subtaskId', protect, async (req, res) => {
  try {
    const { completed, title } = req.body;

    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    const subtask = task.subTasks.id(req.params.subtaskId);
    if (!subtask) {
      return res.status(404).json({ success: false, message: 'Subtask not found' });
    }

    if (title !== undefined) subtask.title = title;
    if (completed !== undefined) subtask.completed = completed;

    await task.save();

    const updatedTask = await Task.findById(req.params.id)
      .populate('assignee', 'name email avatar')
      .populate('reporter', 'name email avatar')
      .populate('project', 'name key');

    // Emit socket event
    const io = req.app.get('io');
    io.to(`project-${task.project}`).emit('task-updated', updatedTask);

    res.json({ success: true, data: updatedTask });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   POST /api/tasks/:id/blockers
// @desc    Add blocker to task
// @access  Private
router.post('/:id/blockers', protect, async (req, res) => {
  try {
    const { description } = req.body;

    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    task.blockers.push({ description, resolved: false });
    task.isDelayed = true;
    await task.save();

    const updatedTask = await Task.findById(req.params.id)
      .populate('assignee', 'name email avatar')
      .populate('reporter', 'name email avatar')
      .populate('project', 'name key');

    // Emit socket event
    const io = req.app.get('io');
    io.to(`project-${task.project}`).emit('blocker-added', updatedTask);

    res.json({ success: true, data: updatedTask });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
