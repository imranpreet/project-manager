import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { getSocket } from '../utils/socket';

const ProjectContext = createContext();

export const useProject = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProject must be used within a ProjectProvider');
  }
  return context;
};

export const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState([]);
  const [currentProject, setCurrentProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const socket = getSocket();

    socket.on('project-created', (project) => {
      setProjects((prev) => [project, ...prev]);
      toast.success('New project created!');
    });

    socket.on('project-updated', (project) => {
      setProjects((prev) =>
        prev.map((p) => (p._id === project._id ? project : p))
      );
      if (currentProject?._id === project._id) {
        setCurrentProject(project);
      }
    });

    socket.on('project-deleted', (projectId) => {
      setProjects((prev) => prev.filter((p) => p._id !== projectId));
      toast.info('Project deleted');
    });

    socket.on('task-created', (task) => {
      if (currentProject && task.project._id === currentProject._id) {
        setTasks((prev) => [task, ...prev]);
      }
    });

    socket.on('task-updated', (task) => {
      setTasks((prev) => prev.map((t) => (t._id === task._id ? task : t)));
    });

    socket.on('task-deleted', (taskId) => {
      setTasks((prev) => prev.filter((t) => t._id !== taskId));
    });

    socket.on('task-status-changed', (task) => {
      setTasks((prev) => prev.map((t) => (t._id === task._id ? task : t)));
    });

    return () => {
      socket.off('project-created');
      socket.off('project-updated');
      socket.off('project-deleted');
      socket.off('task-created');
      socket.off('task-updated');
      socket.off('task-deleted');
      socket.off('task-status-changed');
    };
  }, [currentProject]);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const response = await api.get('/projects');
      setProjects(response.data.data);
    } catch (error) {
      toast.error('Failed to fetch projects');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchProject = async (id) => {
    setLoading(true);
    try {
      const response = await api.get(`/projects/${id}`);
      setCurrentProject(response.data.data);
      
      // Join project room for real-time updates
      const socket = getSocket();
      socket.emit('join-project', id);
      
      return response.data.data;
    } catch (error) {
      toast.error('Failed to fetch project');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const createProject = async (projectData) => {
    try {
      const response = await api.post('/projects', projectData);
      setProjects((prev) => [response.data.data, ...prev]);
      toast.success('Project created successfully!');
      return response.data.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to create project';
      toast.error(errorMessage);
      throw error;
    }
  };

  const updateProject = async (id, projectData) => {
    try {
      const response = await api.put(`/projects/${id}`, projectData);
      setProjects((prev) =>
        prev.map((p) => (p._id === id ? response.data.data : p))
      );
      if (currentProject?._id === id) {
        setCurrentProject(response.data.data);
      }
      toast.success('Project updated successfully!');
      return response.data.data;
    } catch (error) {
      toast.error('Failed to update project');
      throw error;
    }
  };

  const deleteProject = async (id) => {
    try {
      await api.delete(`/projects/${id}`);
      setProjects((prev) => prev.filter((p) => p._id !== id));
      toast.success('Project deleted successfully!');
    } catch (error) {
      toast.error('Failed to delete project');
      throw error;
    }
  };

  const fetchTasks = async (projectId, filters = {}) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ project: projectId, ...filters });
      const response = await api.get(`/tasks?${params}`);
      setTasks(response.data.data);
    } catch (error) {
      toast.error('Failed to fetch tasks');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const createTask = async (taskData) => {
    try {
      const response = await api.post('/tasks', taskData);
      setTasks((prev) => [response.data.data, ...prev]);
      toast.success('Task created successfully!');
      return response.data.data;
    } catch (error) {
      toast.error('Failed to create task');
      throw error;
    }
  };

  const updateTask = async (id, taskData) => {
    try {
      const response = await api.put(`/tasks/${id}`, taskData);
      setTasks((prev) => prev.map((t) => (t._id === id ? response.data.data : t)));
      toast.success('Task updated successfully!');
      return response.data.data;
    } catch (error) {
      toast.error('Failed to update task');
      throw error;
    }
  };

  const updateTaskStatus = async (id, status) => {
    try {
      const response = await api.patch(`/tasks/${id}/status`, { status });
      setTasks((prev) => prev.map((t) => (t._id === id ? response.data.data : t)));
      return response.data.data;
    } catch (error) {
      toast.error('Failed to update task status');
      throw error;
    }
  };

  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks((prev) => prev.filter((t) => t._id !== id));
      toast.success('Task deleted successfully!');
    } catch (error) {
      toast.error('Failed to delete task');
      throw error;
    }
  };

  const value = {
    projects,
    currentProject,
    tasks,
    loading,
    fetchProjects,
    fetchProject,
    createProject,
    updateProject,
    deleteProject,
    fetchTasks,
    createTask,
    updateTask,
    updateTaskStatus,
    deleteTask,
    setCurrentProject,
  };

  return <ProjectContext.Provider value={value}>{children}</ProjectContext.Provider>;
};

export default ProjectContext;
