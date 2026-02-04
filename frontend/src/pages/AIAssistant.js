import React, { useState } from 'react';
import { useProject } from '../context/ProjectContext';
import api from '../utils/api';
import { FiCpu, FiZap, FiCheckCircle, FiAlertCircle, FiList, FiBarChart, FiClock } from 'react-icons/fi';
import { toast } from 'react-toastify';

const AIAssistant = () => {
  const { projects, tasks } = useProject();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [selectedProject, setSelectedProject] = useState('');
  const [taskDescription, setTaskDescription] = useState('');
  const [taskTitle, setTaskTitle] = useState('');

  const features = [
    {
      icon: FiList,
      title: 'Generate Tasks',
      description: 'AI creates actionable tasks from project description',
      action: 'generate-tasks',
    },
    {
      icon: FiZap,
      title: 'Generate Subtasks',
      description: 'Break down tasks into smaller subtasks',
      action: 'generate-subtasks',
    },
    {
      icon: FiBarChart,
      title: 'Analyze Sprint',
      description: 'Get insights on sprint performance and risks',
      action: 'analyze-sprint',
    },
    {
      icon: FiAlertCircle,
      title: 'Detect Blockers',
      description: 'Identify potential blockers in your tasks',
      action: 'detect-blockers',
    },
  ];

  const handleGenerateTasks = async () => {
    if (!taskDescription.trim()) {
      toast.error('Please enter a project description');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await api.post('/ai/generate-tasks', {
        projectDescription: taskDescription,
        context: 'Generate tasks for a software project',
      });

      setResult({
        type: 'tasks',
        data: response.data.data,
      });

      toast.success('Tasks generated successfully!');
    } catch (error) {
      toast.error('Failed to generate tasks');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateSubtasks = async () => {
    if (!taskTitle.trim() || !taskDescription.trim()) {
      toast.error('Please enter task title and description');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await api.post('/ai/generate-subtasks', {
        taskTitle,
        taskDescription,
      });

      setResult({
        type: 'subtasks',
        data: response.data.data,
      });

      toast.success('Subtasks generated successfully!');
    } catch (error) {
      toast.error('Failed to generate subtasks');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyzeSprint = async () => {
    if (!selectedProject) {
      toast.error('Please select a project');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await api.post('/ai/analyze-sprint', {
        projectId: selectedProject,
      });

      setResult({
        type: 'analysis',
        data: response.data.data,
      });

      toast.success('Sprint analysis completed!');
    } catch (error) {
      toast.error('Failed to analyze sprint');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleProjectSummary = async () => {
    if (!selectedProject) {
      toast.error('Please select a project');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await api.post('/ai/project-summary', {
        projectId: selectedProject,
      });

      setResult({
        type: 'summary',
        data: response.data.data,
      });

      toast.success('Project summary generated!');
    } catch (error) {
      toast.error('Failed to generate summary');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
            <FiCpu className="text-white" size={24} />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">AI Assistant</h1>
        </div>
        <p className="text-gray-600">
          Leverage AI to automate task generation, analyze sprints, and detect blockers
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow border-t-4 border-primary-500"
            >
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                <Icon className="text-primary-600" size={24} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-600">{feature.description}</p>
            </div>
          );
        })}
      </div>

      {/* AI Tools */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Generate Tasks */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <FiList className="mr-2 text-primary-600" />
            Generate Tasks
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Project Description
              </label>
              <textarea
                value={taskDescription}
                onChange={(e) => setTaskDescription(e.target.value)}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Describe your project... e.g., Build an e-commerce website with user authentication, product catalog, shopping cart, and payment integration."
              />
            </div>
            <button
              onClick={handleGenerateTasks}
              disabled={loading}
              className="w-full px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Generating...' : 'Generate Tasks'}
            </button>
          </div>
        </div>

        {/* Generate Subtasks */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <FiZap className="mr-2 text-primary-600" />
            Generate Subtasks
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Task Title
              </label>
              <input
                type="text"
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="e.g., Implement user authentication"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Task Description
              </label>
              <textarea
                value={taskDescription}
                onChange={(e) => setTaskDescription(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Describe the task in detail..."
              />
            </div>
            <button
              onClick={handleGenerateSubtasks}
              disabled={loading}
              className="w-full px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Generating...' : 'Generate Subtasks'}
            </button>
          </div>
        </div>

        {/* Analyze Sprint */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <FiBarChart className="mr-2 text-primary-600" />
            Analyze Sprint
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Project
              </label>
              <select
                value={selectedProject}
                onChange={(e) => setSelectedProject(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="">Choose a project...</option>
                {projects.map((project) => (
                  <option key={project._id} value={project._id}>
                    {project.name}
                  </option>
                ))}
              </select>
            </div>
            <button
              onClick={handleAnalyzeSprint}
              disabled={loading}
              className="w-full px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Analyzing...' : 'Analyze Sprint'}
            </button>
          </div>
        </div>

        {/* Project Summary */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <FiCheckCircle className="mr-2 text-primary-600" />
            Project Summary
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Project
              </label>
              <select
                value={selectedProject}
                onChange={(e) => setSelectedProject(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="">Choose a project...</option>
                {projects.map((project) => (
                  <option key={project._id} value={project._id}>
                    {project.name}
                  </option>
                ))}
              </select>
            </div>
            <button
              onClick={handleProjectSummary}
              disabled={loading}
              className="w-full px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Generating...' : 'Generate Summary'}
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      {result && (
        <div className="mt-8 bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Results</h2>
          
          {result.type === 'tasks' && (
            <div className="space-y-4">
              {result.data.map((task, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">{task.title}</h3>
                    <span className={`px-2 py-1 text-xs rounded-full priority-${task.priority}`}>
                      {task.priority}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{task.description}</p>
                  <div className="flex items-center text-xs text-gray-500">
                    <FiClock className="mr-1" />
                    <span>{task.estimatedTime}h estimated</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {result.type === 'subtasks' && (
            <ul className="space-y-2">
              {result.data.map((subtask, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span className="text-gray-700">{subtask.title}</span>
                </li>
              ))}
            </ul>
          )}

          {(result.type === 'analysis' || result.type === 'summary') && (
            <div className="prose max-w-none">
              <pre className="whitespace-pre-wrap text-sm text-gray-700 bg-gray-50 p-4 rounded-lg">
                {result.data}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AIAssistant;
