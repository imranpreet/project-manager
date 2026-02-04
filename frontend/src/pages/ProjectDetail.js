import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProject } from '../context/ProjectContext';
import { FiArrowLeft, FiUsers, FiCalendar, FiLayout, FiEdit2 } from 'react-icons/fi';
import { format } from 'date-fns';

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentProject, fetchProject, tasks, fetchTasks, loading } = useProject();

  useEffect(() => {
    if (id) {
      fetchProject(id);
      fetchTasks(id);
    }
  }, [id]);

  if (loading || !currentProject) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const taskStats = {
    total: tasks.length,
    todo: tasks.filter(t => t.status === 'todo').length,
    inProgress: tasks.filter(t => t.status === 'in-progress').length,
    review: tasks.filter(t => t.status === 'review').length,
    done: tasks.filter(t => t.status === 'done').length,
  };

  const completionPercentage = taskStats.total > 0 
    ? Math.round((taskStats.done / taskStats.total) * 100) 
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={() => navigate('/projects')}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
        >
          <FiArrowLeft className="mr-2" />
          Back to Projects
        </button>

        <div className="bg-white rounded-xl shadow-md p-6 border-l-4" style={{ borderLeftColor: currentProject.color }}>
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-2">
                <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-3 py-1 rounded">
                  {currentProject.key}
                </span>
                <span className={`px-3 py-1 text-xs rounded-full priority-${currentProject.priority}`}>
                  {currentProject.priority}
                </span>
                <span className={`px-3 py-1 text-xs rounded-full status-${currentProject.status}`}>
                  {currentProject.status}
                </span>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{currentProject.name}</h1>
              <p className="text-gray-600">{currentProject.description}</p>
            </div>
            <button
              onClick={() => navigate(`/projects/${id}/board`)}
              className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              <FiLayout className="mr-2" />
              Open Board
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="flex items-center text-gray-600">
              <FiUsers className="mr-2" />
              <span>{currentProject.members?.length || 0} Team Members</span>
            </div>
            <div className="flex items-center text-gray-600">
              <FiCalendar className="mr-2" />
              <span>Started {format(new Date(currentProject.createdAt), 'MMM d, yyyy')}</span>
            </div>
            {currentProject.endDate && (
              <div className="flex items-center text-gray-600">
                <FiCalendar className="mr-2" />
                <span>Due {format(new Date(currentProject.endDate), 'MMM d, yyyy')}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Project Progress</h2>
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Completion</span>
              <span className="text-sm font-bold text-primary-600">{completionPercentage}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-primary-600 h-3 rounded-full transition-all duration-300"
                style={{ width: `${completionPercentage}%` }}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-gray-900">{taskStats.total}</div>
              <div className="text-xs text-gray-600">Total Tasks</div>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">{taskStats.done}</div>
              <div className="text-xs text-gray-600">Completed</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Task Distribution</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">To Do</span>
              <div className="flex items-center">
                <div className="w-32 bg-gray-200 rounded-full h-2 mr-3">
                  <div
                    className="bg-gray-500 h-2 rounded-full"
                    style={{ width: `${taskStats.total > 0 ? (taskStats.todo / taskStats.total) * 100 : 0}%` }}
                  />
                </div>
                <span className="text-sm font-semibold text-gray-900 w-8">{taskStats.todo}</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">In Progress</span>
              <div className="flex items-center">
                <div className="w-32 bg-blue-200 rounded-full h-2 mr-3">
                  <div
                    className="bg-blue-500 h-2 rounded-full"
                    style={{ width: `${taskStats.total > 0 ? (taskStats.inProgress / taskStats.total) * 100 : 0}%` }}
                  />
                </div>
                <span className="text-sm font-semibold text-gray-900 w-8">{taskStats.inProgress}</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Review</span>
              <div className="flex items-center">
                <div className="w-32 bg-purple-200 rounded-full h-2 mr-3">
                  <div
                    className="bg-purple-500 h-2 rounded-full"
                    style={{ width: `${taskStats.total > 0 ? (taskStats.review / taskStats.total) * 100 : 0}%` }}
                  />
                </div>
                <span className="text-sm font-semibold text-gray-900 w-8">{taskStats.review}</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Done</span>
              <div className="flex items-center">
                <div className="w-32 bg-green-200 rounded-full h-2 mr-3">
                  <div
                    className="bg-green-500 h-2 rounded-full"
                    style={{ width: `${taskStats.total > 0 ? (taskStats.done / taskStats.total) * 100 : 0}%` }}
                  />
                </div>
                <span className="text-sm font-semibold text-gray-900 w-8">{taskStats.done}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Team Members */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Team Members</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {currentProject.members?.map((member, index) => (
            <div key={index} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg">
              <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center text-white font-semibold">
                {member.user?.name?.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1">
                <div className="font-medium text-gray-900">{member.user?.name}</div>
                <div className="text-sm text-gray-500">{member.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
