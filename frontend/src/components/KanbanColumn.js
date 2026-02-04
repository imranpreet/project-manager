import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import TaskCard from './TaskCard';
import { FiPlus } from 'react-icons/fi';

const KanbanColumn = ({ column, tasks, onAddTask }) => {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  return (
    <div className="flex-shrink-0 w-80 slide-in">
      {/* Column Header */}
      <div className={`bg-gradient-to-r ${column.color} rounded-t-2xl px-4 py-3 flex items-center justify-between shadow-md`}>
        <div className="flex items-center space-x-2">
          <h3 className="font-bold text-white text-sm uppercase tracking-wide">{column.title}</h3>
          <span className="text-xs font-bold bg-white bg-opacity-30 backdrop-blur-sm text-white rounded-full px-2.5 py-1">
            {tasks.length}
          </span>
        </div>
        <button
          onClick={onAddTask}
          className="p-1.5 hover:bg-white hover:bg-opacity-20 rounded-lg transition-all transform hover:scale-110 active:scale-95"
          title={`Add task to ${column.title}`}
        >
          <FiPlus size={18} className="text-white" />
        </button>
      </div>
      
      {/* Column Body */}
      <div
        ref={setNodeRef}
        className={`${column.bgColor} border-2 ${column.borderColor} rounded-b-2xl p-4 min-h-[600px] space-y-3 transition-all duration-300 ${
          isOver ? 'ring-4 ring-indigo-300 ring-opacity-50 scale-[1.02]' : ''
        }`}
      >
        <SortableContext
          items={tasks.map(t => t._id)}
          strategy={verticalListSortingStrategy}
        >
          {tasks.map((task) => (
            <TaskCard key={task._id} task={task} />
          ))}
        </SortableContext>
        
        {/* Empty State */}
        {tasks.length === 0 && (
          <div className="text-center py-12 fade-in">
            <div className="text-5xl mb-3 opacity-20">
              {column.id === 'todo' && '📝'}
              {column.id === 'in-progress' && '⚡'}
              {column.id === 'review' && '👀'}
              {column.id === 'done' && '✅'}
            </div>
            <p className="text-sm text-gray-400 font-medium">No tasks yet</p>
            <button
              onClick={onAddTask}
              className="mt-3 text-xs text-gray-500 hover:text-indigo-600 font-semibold transition-colors"
            >
              + Add a task
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default KanbanColumn;
