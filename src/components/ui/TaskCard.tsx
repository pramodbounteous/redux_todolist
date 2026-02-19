// src/components/ui/TaskCard.tsx
import React from 'react';
import type { Task } from '../../store/reducers/tasksSlice';
import { useDraggable } from '@dnd-kit/core';

interface TaskCardProps {
  task: Task;
  onClick?: () => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onClick }) => {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: task.id,
  });

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={`bg-white p-4 rounded-md shadow-md mb-3 cursor-grab hover:bg-gray-50 transition-opacity ${
        isDragging ? 'opacity-50 cursor-grabbing' : ''
      }`}
      onClick={onClick}
    >
      <h3 className="font-semibold">{task.title}</h3>
      <p className="text-sm text-gray-500">{task.description}</p>
      <div className="mt-2 flex justify-between text-xs text-gray-400">
        <span>{task.assignee}</span>
        <span
          className={`font-bold ${
            task.priority === 'High'
              ? 'text-red-500'
              : task.priority === 'Medium'
              ? 'text-yellow-500'
              : 'text-green-500'
          }`}
        >
          {task.priority}
        </span>
      </div>
    </div>
  );
};

export default TaskCard; // ✅ default export
