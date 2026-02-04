const express = require('express');
const router = express.Router();
const aiService = require('../services/aiService');
const Task = require('../models/Task');
const Project = require('../models/Project');
const { protect } = require('../middleware/auth');

// @route   POST /api/ai/generate-tasks
// @desc    Generate tasks using AI
// @access  Private
router.post('/generate-tasks', protect, async (req, res) => {
  try {
    const { projectDescription, context } = req.body;

    if (!projectDescription) {
      return res.status(400).json({
        success: false,
        message: 'Project description is required'
      });
    }

    const tasks = await aiService.generateTasks(projectDescription, context);

    res.json({
      success: true,
      data: tasks,
      message: 'Tasks generated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   POST /api/ai/generate-subtasks
// @desc    Generate subtasks for a task
// @access  Private
router.post('/generate-subtasks', protect, async (req, res) => {
  try {
    const { taskTitle, taskDescription } = req.body;

    if (!taskTitle || !taskDescription) {
      return res.status(400).json({
        success: false,
        message: 'Task title and description are required'
      });
    }

    const subtasks = await aiService.generateSubTasks(taskTitle, taskDescription);

    res.json({
      success: true,
      data: subtasks,
      message: 'Subtasks generated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   POST /api/ai/analyze-sprint
// @desc    Analyze sprint performance
// @access  Private
router.post('/analyze-sprint', protect, async (req, res) => {
  try {
    const { projectId } = req.body;

    if (!projectId) {
      return res.status(400).json({
        success: false,
        message: 'Project ID is required'
      });
    }

    const tasks = await Task.find({ project: projectId })
      .populate('assignee', 'name')
      .populate('reporter', 'name');

    const analysis = await aiService.analyzeSprint(tasks);

    res.json({
      success: true,
      data: analysis,
      message: 'Sprint analysis completed'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   POST /api/ai/detect-blockers
// @desc    Detect potential blockers in a task
// @access  Private
router.post('/detect-blockers', protect, async (req, res) => {
  try {
    const { taskId } = req.body;

    if (!taskId) {
      return res.status(400).json({
        success: false,
        message: 'Task ID is required'
      });
    }

    const task = await Task.findById(taskId);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    const analysis = await aiService.detectBlockers(task);

    res.json({
      success: true,
      data: analysis,
      message: 'Blocker detection completed'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   POST /api/ai/project-summary
// @desc    Generate project summary
// @access  Private
router.post('/project-summary', protect, async (req, res) => {
  try {
    const { projectId } = req.body;

    if (!projectId) {
      return res.status(400).json({
        success: false,
        message: 'Project ID is required'
      });
    }

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    const tasks = await Task.find({ project: projectId });
    const summary = await aiService.generateProjectSummary(project, tasks);

    res.json({
      success: true,
      data: summary,
      message: 'Project summary generated'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   POST /api/ai/suggest-priority
// @desc    Suggest task priority using AI
// @access  Private
router.post('/suggest-priority', protect, async (req, res) => {
  try {
    const { taskTitle, taskDescription, projectContext } = req.body;

    if (!taskTitle) {
      return res.status(400).json({
        success: false,
        message: 'Task title is required'
      });
    }

    const priority = await aiService.suggestTaskPriority(
      taskTitle,
      taskDescription || '',
      projectContext || ''
    );

    res.json({
      success: true,
      data: { priority },
      message: 'Priority suggestion completed'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
