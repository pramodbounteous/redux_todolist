// src/pages/Home.tsx
import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store';
import Column from '../components/ui/Column';
import { DndContext } from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';
import { updateTask } from '../store/reducers/tasksSlice';
import { useNavigate } from 'react-router-dom';
import TaskDetailsModal from '../components/ui/TaskDetailsModal';

const Home: React.FC = () => {
  const boards = useSelector((state: RootState) => state.boards.boards);
  const activeBoardId = useSelector((state: RootState) => state.boards.activeBoardId);
  const columns = useSelector((state: RootState) => state.columns.columns);
  const tasks = useSelector((state: RootState) => state.tasks.tasks);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (!over) return;
    
    const taskToUpdate = tasks.find(t => t.id === active.id);
    if (!taskToUpdate) return;

    // If dropped over a column (not a task), update task status
    if (active.id !== over.id) {
      // Check if over.id is a column id or task id
      const isColumnId = columns.some(col => col.id === over.id);
      
      if (isColumnId) {
        // Dropped over a column
        dispatch(updateTask({ ...taskToUpdate, status: over.id as string }));
      } else {
        // Dropped over another task - still update to same column
        // This allows ordering within columns
        const targetTask = tasks.find(t => t.id === over.id);
        if (targetTask) {
          dispatch(updateTask({ ...taskToUpdate, status: targetTask.status }));
        }
      }
    }
  };

  const handleTaskClick = (taskId: string) => {
    setSelectedTaskId(taskId);
  };

  const handleCloseModal = () => {
    setSelectedTaskId(null);
  };

  const selectedTask = tasks.find(t => t.id === selectedTaskId);

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <div className="w-64 bg-gray-200 p-4 flex flex-col">
        <h1 className="text-2xl font-bold mb-6">Project Tracker</h1>
        <button
          className="bg-blue-500 text-white p-2 rounded mb-2 hover:bg-blue-600"
          onClick={() => navigate('/create-task')}
        >
          Create
        </button>
        <button
          className="bg-gray-500 text-white p-2 rounded mb-4 hover:bg-gray-600"
          onClick={() => navigate('/settings')}
        >
          Settings
        </button>

        <div>
          <h3 className="font-semibold mb-2">Boards</h3>
          {boards.map(board => (
            <div
              key={board.id}
              className={`p-2 rounded mb-1 ${
                board.id === activeBoardId ? 'bg-blue-300' : ''
              }`}
            >
              {board.name}
            </div>
          ))}
        </div>
      </div>

      {/* Main Columns */}
      <div className="flex-1 p-6 overflow-x-auto">
        <DndContext onDragEnd={handleDragEnd}>
          <div className="flex gap-4">
            {columns.map(column => (
              <Column
                key={column.id}
                column={column}
                tasks={tasks.filter(t => t.status === column.id)}
                onTaskClick={task => handleTaskClick(task.id)}
              />
            ))}
          </div>
        </DndContext>
      </div>

      {/* Task Details Modal */}
      {selectedTask && (
        <TaskDetailsModal task={selectedTask} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default Home;
