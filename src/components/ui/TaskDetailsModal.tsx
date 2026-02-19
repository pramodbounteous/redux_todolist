// src/components/ui/TaskDetailsModal.tsx
import React, { useState } from 'react';
import type { Task } from '../../store/reducers/tasksSlice';
import { useDispatch, useSelector } from 'react-redux';
import { updateTask, deleteTask } from '../../store/reducers/tasksSlice';
import type { RootState } from '../../store';

interface TaskDetailsModalProps {
  task: Task;
  onClose: () => void;
}

const TaskDetailsModal: React.FC<TaskDetailsModalProps> = ({ task, onClose }) => {
  const dispatch = useDispatch();
  const columns = useSelector((state: RootState) => state.columns.columns);

  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [timeToComplete, setTimeToComplete] = useState(task.timeToComplete);
  const [assignedTo, setAssignedTo] = useState(task.assignedTo);
  const [assignee, setAssignee] = useState(task.assignee);
  const [priority, setPriority] = useState<Task['priority']>(task.priority);
  const [status, setStatus] = useState(task.status);

  const handleSave = () => {
    dispatch(
      updateTask({
        ...task,
        title,
        description,
        timeToComplete,
        assignedTo,
        assignee,
        priority,
        status,
      })
    );
    onClose();
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this task?')) {
      dispatch(deleteTask(task.id));
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white w-96 p-6 rounded-md shadow-lg relative">
        <button
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 font-bold"
          onClick={onClose}
        >
          ✕
        </button>
        <h2 className="text-xl font-bold mb-4">Edit Task</h2>

        <div className="flex flex-col gap-2">
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            className="border p-2 rounded"
          />
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            className="border p-2 rounded"
          />
          <input
            type="text"
            value={timeToComplete}
            onChange={e => setTimeToComplete(e.target.value)}
            className="border p-2 rounded"
          />
          <input
            type="text"
            value={assignedTo}
            onChange={e => setAssignedTo(e.target.value)}
            className="border p-2 rounded"
          />
          <input
            type="text"
            value={assignee}
            onChange={e => setAssignee(e.target.value)}
            className="border p-2 rounded"
          />
          <select
            value={priority}
            onChange={e => setPriority(e.target.value as Task['priority'])}
            className="border p-2 rounded"
          >
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
          <select
            value={status}
            onChange={e => setStatus(e.target.value)}
            className="border p-2 rounded"
          >
            {columns.map(c => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          <div className="flex gap-2 mt-2">
            <button
              className="bg-green-500 text-white p-2 rounded hover:bg-green-600 flex-1"
              onClick={handleSave}
            >
              Save
            </button>
            <button
              className="bg-red-500 text-white p-2 rounded hover:bg-red-600 flex-1"
              onClick={handleDelete}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskDetailsModal;
