import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { FiClock, FiUser, FiCalendar, FiFlag } from 'react-icons/fi';
import { format } from 'date-fns';

const TaskCard = ({ task, isDragging }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging: isSortableDragging,
  } = useSortable({ id: task._id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isSortableDragging ? 0.3 : 1,
  };

  const priorityConfig = {
    low: { 
      color: 'from-emerald-500 to-emerald-600', 
      bg: 'bg-emerald-50', 
      border: 'border-emerald-200',
      text: 'text-emerald-700',
      icon: '🟢'
    },
    medium: { 
      color: 'from-amber-500 to-amber-600', 
      bg: 'bg-amber-50', 
      border: 'border-amber-200',
      text: 'text-amber-700',
      icon: '🟡'
    },
    high: { 
      color: 'from-orange-500 to-orange-600', 
      bg: 'bg-orange-50', 
      border: 'border-orange-200',
      text: 'text-orange-700',
      icon: '🟠'
    },
    critical: { 
      color: 'from-red-500 to-red-600', 
      bg: 'bg-red-50', 
      border: 'border-red-200',
      text: 'text-red-700',
      icon: '🔴'
    },
  };

  const priority = priorityConfig[task.priority] || priorityConfig.medium;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`glass-white rounded-xl p-4 border-2 border-gray-200 hover:border-indigo-300 hover:shadow-xl transition-all duration-300 cursor-move group ${
        isDragging ? 'shadow-2xl scale-105 rotate-2' : ''
      } ${isSortableDragging ? 'opacity-50' : ''}`}
    >
      {/* Priority Indicator */}
      <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${priority.color} rounded-l-xl`}></div>
      
      <div className="pl-2">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <h4 className="font-bold text-gray-900 flex-1 pr-2 group-hover:text-indigo-600 transition-colors leading-snug">
            {task.title}
          </h4>
          <span className={`flex items-center space-x-1 px-2.5 py-1 text-xs font-bold rounded-lg ${priority.bg} ${priority.text} border ${priority.border} whitespace-nowrap`}>
            <span>{priority.icon}</span>
            <span className="uppercase tracking-wide">{task.priority}</span>
          </span>
        </div>

        {/* Description */}
        {task.description && (
          <p className="text-sm text-gray-600 mb-3 line-clamp-2 leading-relaxed">
            {task.description}
          </p>
        )}

        {/* Tags */}
        {task.tags && task.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {task.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-semibold border border-indigo-200"
              >
                #{tag}
              </span>
            ))}
            {task.tags.length > 3 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs font-semibold">
                +{task.tags.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between text-xs text-gray-500 pt-3 border-t border-gray-100">
          <div className="flex items-center space-x-3">
            {task.estimatedTime > 0 && (
              <div className="flex items-center space-x-1 bg-blue-50 px-2 py-1 rounded-lg">
                <FiClock className="text-blue-600" size={12} />
                <span className="font-semibold text-blue-700">{task.estimatedTime}h</span>
              </div>
            )}
            {task.assignee && (
              <div className="flex items-center space-x-1 bg-purple-50 px-2 py-1 rounded-lg">
                <div className="w-4 h-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <FiUser className="text-white" size={10} />
                </div>
                <span className="font-semibold text-purple-700 truncate max-w-[80px]">
                  {task.assignee.name}
                </span>
              </div>
            )}
          </div>
          {task.dueDate && (
            <div className="flex items-center space-x-1 bg-rose-50 px-2 py-1 rounded-lg">
              <FiCalendar className="text-rose-600" size={12} />
              <span className="font-semibold text-rose-700">
                {format(new Date(task.dueDate), 'MMM d')}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
