// src/pages/CreateTask.tsx
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../store/reducers/tasksSlice';
import { useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';

const CreateTask: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [timeToComplete, setTimeToComplete] = useState('');
  const [assignedTo, setAssignedTo] = useState('');
  const [assignee, setAssignee] = useState('');
  const [priority, setPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');
  const [status, setStatus] = useState('todo');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newTask = {
      id: uuidv4(),
      title,
      description,
      timeToComplete,
      assignedTo,
      assignee,
      priority,
      status: 'todo', // always start in To Do column
    };

    dispatch(addTask(newTask));
    navigate('/'); // go back to home page
  };

  return (
    <div className="max-w-xl mx-auto p-6 mt-10 bg-white rounded-md shadow-md">
      <h1 className="text-2xl font-bold mb-6">Create New Task</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
          className="border p-2 rounded"
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
          required
          className="border p-2 rounded"
        />
        <input
          type="text"
          placeholder="Time to Complete"
          value={timeToComplete}
          onChange={e => setTimeToComplete(e.target.value)}
          required
          className="border p-2 rounded"
        />
        <input
          type="text"
          placeholder="Assigned To"
          value={assignedTo}
          onChange={e => setAssignedTo(e.target.value)}
          required
          className="border p-2 rounded"
        />
        <input
          type="text"
          placeholder="Assignee"
          value={assignee}
          onChange={e => setAssignee(e.target.value)}
          required
          className="border p-2 rounded"
        />
        <select
          value={priority}
          onChange={e => setPriority(e.target.value as 'High' | 'Medium' | 'Low')}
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
          disabled
        >
          <option value="todo">To Do</option>
        </select>

        <button
          type="submit"
          className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >
          Create Task
        </button>
      </form>
    </div>
  );
};

export default CreateTask;
