import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProject } from '../context/ProjectContext';
import { DndContext, DragOverlay, closestCorners, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { FiPlus, FiArrowLeft } from 'react-icons/fi';
import KanbanColumn from '../components/KanbanColumn';
import TaskCard from '../components/TaskCard';
import { toast } from 'react-toastify';

const KanbanBoard = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentProject, fetchProject, tasks, fetchTasks, createTask, updateTaskStatus, projects, fetchProjects } = useProject();
  const [activeId, setActiveId] = useState(null);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [selectedColumn, setSelectedColumn] = useState('todo');
  const [selectedProjectId, setSelectedProjectId] = useState(id || '');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    assignee: '',
    dueDate: '',
    estimatedTime: 0,
  });

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const columns = [
    { id: 'todo', title: 'To Do', color: 'from-slate-500 to-slate-600', bgColor: 'bg-slate-50', borderColor: 'border-slate-200' },
    { id: 'in-progress', title: 'In Progress', color: 'from-blue-500 to-blue-600', bgColor: 'bg-blue-50', borderColor: 'border-blue-200' },
    { id: 'review', title: 'Review', color: 'from-purple-500 to-purple-600', bgColor: 'bg-purple-50', borderColor: 'border-purple-200' },
    { id: 'done', title: 'Done', color: 'from-emerald-500 to-emerald-600', bgColor: 'bg-emerald-50', borderColor: 'border-emerald-200' },
  ];

  useEffect(() => {
    fetchProjects();
  }, []);

  useEffect(() => {
    if (selectedProjectId) {
      fetchProject(selectedProjectId);
      fetchTasks(selectedProjectId);
    }
  }, [selectedProjectId]);

  const getTasksByStatus = (status) => {
    return tasks.filter(task => task.status === status);
  };

  const handleDragStart = (event) => {
    setActiveId(event.active.id);
  };

  const handleDragEnd = async (event) => {
    const { active, over } = event;
    
    if (!over) {
      setActiveId(null);
      return;
    }

    const activeTask = tasks.find(t => t._id === active.id);
    const overColumn = columns.find(c => c.id === over.id);

    if (overColumn && activeTask && activeTask.status !== overColumn.id) {
      try {
        await updateTaskStatus(activeTask._id, overColumn.id);
        toast.success(`Task moved to ${overColumn.title}! 🎯`);
      } catch (error) {
        toast.error('Failed to update task status');
      }
    }

    setActiveId(null);
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    
    if (!selectedProjectId) {
      toast.error('Please select a project first');
      return;
    }

    try {
      await createTask({
        ...formData,
        project: selectedProjectId,
        status: selectedColumn,
      });
      toast.success('Task created successfully! ✨');
      setShowTaskModal(false);
      setFormData({
        title: '',
        description: '',
        priority: 'medium',
        assignee: '',
        dueDate: '',
        estimatedTime: 0,
      });
    } catch (error) {
      toast.error('Failed to create task');
      console.error('Error creating task:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const activeTask = tasks.find(t => t._id === activeId);

  // If no project selected and we have projects, show project selector
  if (!selectedProjectId && projects.length > 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 fade-in">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl shadow-2xl mb-6 transform hover:scale-110 transition-transform duration-300">
              <span className="text-4xl">📋</span>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-3">Kanban Board</h1>
            <p className="text-gray-600 text-lg">Select a project to view its board</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 slide-up">
            {projects.map((project) => (
              <div
                key={project._id}
                onClick={() => setSelectedProjectId(project._id)}
                className="glass-white rounded-2xl p-6 cursor-pointer card-hover border-l-4"
                style={{ borderLeftColor: project.color || '#6366f1' }}
              >
                <div className="mb-4">
                  <span className="text-xs font-bold text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                    {project.key}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{project.name}</h3>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">{project.description}</p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span className={`px-3 py-1 rounded-lg badge-modern priority-${project.priority}`}>
                    {project.priority}
                  </span>
                  <span className="font-semibold text-indigo-600">Open Board →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // If no projects at all
  if (!selectedProjectId && projects.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center p-8">
        <div className="text-center fade-in">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl shadow-2xl mb-6">
            <span className="text-5xl">📋</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">No Projects Yet</h2>
          <p className="text-gray-600 mb-8 text-lg">Create a project first to use the Kanban board</p>
          <button
            onClick={() => navigate('/projects')}
            className="btn-primary inline-flex items-center space-x-2"
          >
            <FiPlus />
            <span>Go to Projects</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Header */}
      <div className="glass-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => {
                  if (id) {
                    navigate('/projects');
                  } else {
                    setSelectedProjectId('');
                  }
                }}
                className="p-2.5 hover:bg-gray-100 rounded-xl transition-all transform hover:scale-110 active:scale-95"
              >
                <FiArrowLeft size={20} />
              </button>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  {currentProject?.name || 'Loading...'}
                </h1>
                <p className="text-sm text-gray-600 font-medium">{currentProject?.key} • Kanban Board</p>
              </div>
            </div>
            
            {/* Project Selector Dropdown */}
            {!id && (
              <select
                value={selectedProjectId}
                onChange={(e) => setSelectedProjectId(e.target.value)}
                className="px-4 py-2 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all bg-white"
              >
                {projects.map(p => (
                  <option key={p._id} value={p._id}>{p.name}</option>
                ))}
              </select>
            )}
          </div>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="px-4 sm:px-6 lg:px-8 py-6">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <div className="flex space-x-4 overflow-x-auto pb-4">
            {columns.map((column) => (
              <KanbanColumn
                key={column.id}
                column={column}
                tasks={getTasksByStatus(column.id)}
                onAddTask={() => {
                  setSelectedColumn(column.id);
                  setShowTaskModal(true);
                }}
              />
            ))}
          </div>

          <DragOverlay>
            {activeTask ? <TaskCard task={activeTask} isDragging /> : null}
          </DragOverlay>
        </DndContext>
      </div>

      {/* Create Task Modal */}
      {showTaskModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 p-4 fade-in">
          <div className="glass-white rounded-3xl max-w-lg w-full p-8 max-h-[90vh] overflow-y-auto scale-in shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Create New Task
              </h2>
              <button
                onClick={() => setShowTaskModal(false)}
                className="p-2 hover:bg-gray-100 rounded-xl transition-all transform hover:scale-110 active:scale-95"
              >
                <span className="text-2xl text-gray-400">×</span>
              </button>
            </div>
            
            <form onSubmit={handleCreateTask} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Task Title *
                </label>
                <input
                  type="text"
                  name="title"
                  required
                  value={formData.title}
                  onChange={handleChange}
                  className="input-modern"
                  placeholder="What needs to be done?"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  className="input-modern"
                  placeholder="Describe the task in detail..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Priority
                  </label>
                  <select
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    className="input-modern"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Estimated Hours
                  </label>
                  <input
                    type="number"
                    name="estimatedTime"
                    value={formData.estimatedTime}
                    onChange={handleChange}
                    min="0"
                    className="input-modern"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Due Date
                </label>
                <input
                  type="date"
                  name="dueDate"
                  value={formData.dueDate}
                  onChange={handleChange}
                  className="input-modern"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Status
                </label>
                <select
                  value={selectedColumn}
                  onChange={(e) => setSelectedColumn(e.target.value)}
                  className="input-modern"
                >
                  {columns.map(col => (
                    <option key={col.id} value={col.id}>{col.title}</option>
                  ))}
                </select>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowTaskModal(false)}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary flex-1"
                >
                  Create Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default KanbanBoard;
