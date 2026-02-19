// src/components/ui/Column.tsx
import React from 'react';
import type { Column as ColumnType } from '../../store/reducers/columnsSlice';
import type { Task } from '../../store/reducers/tasksSlice';
import TaskCard from './TaskCard';
import { useDroppable } from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';

interface ColumnProps {
  column: ColumnType;
  tasks: Task[];
  onTaskClick?: (task: Task) => void;
}

const Column: React.FC<ColumnProps> = ({ column, tasks, onTaskClick }) => {
  const { setNodeRef } = useDroppable({
    id: column.id,
  });

  return (
    <div
      ref={setNodeRef}
      className="flex-1 bg-gray-100 p-4 rounded-md min-h-[400px] flex flex-col"
    >
      <h2 className="font-bold mb-4">{column.name}</h2>
      <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
        {tasks.map(task => (
          <TaskCard key={task.id} task={task} onClick={() => onTaskClick?.(task)} />
        ))}
      </SortableContext>
    </div>
  );
};

export default Column;
