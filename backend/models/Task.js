const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a task title'],
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  project: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project',
    required: true
  },
  status: {
    type: String,
    enum: ['todo', 'in-progress', 'review', 'done'],
    default: 'todo'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  assignee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  reporter: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  dueDate: {
    type: Date
  },
  estimatedTime: {
    type: Number, // in hours
    default: 0
  },
  actualTime: {
    type: Number, // in hours
    default: 0
  },
  tags: [String],
  attachments: [{
    name: String,
    url: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  subTasks: [{
    title: String,
    completed: {
      type: Boolean,
      default: false
    }
  }],
  blockers: [{
    description: String,
    detectedAt: {
      type: Date,
      default: Date.now
    },
    resolved: {
      type: Boolean,
      default: false
    }
  }],
  position: {
    type: Number,
    default: 0
  },
  isDelayed: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Create index for faster searches
taskSchema.index({ title: 'text', description: 'text' });
taskSchema.index({ project: 1, status: 1 });

// Virtual for checking if task is overdue
taskSchema.virtual('isOverdue').get(function() {
  return this.dueDate && new Date() > this.dueDate && this.status !== 'done';
});

module.exports = mongoose.model('Task', taskSchema);
