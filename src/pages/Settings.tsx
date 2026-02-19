// src/pages/Settings.tsx
import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store';
import { addColumn, renameColumn, removeColumn } from '../store/reducers/columnsSlice';
import { v4 as uuidv4 } from 'uuid';
import { useNavigate } from 'react-router-dom';

const Settings: React.FC = () => {
  const columns = useSelector((state: RootState) => state.columns.columns);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [newColumnName, setNewColumnName] = useState('');
  const [editColumnId, setEditColumnId] = useState<string | null>(null);
  const [editColumnName, setEditColumnName] = useState('');

  const handleAddColumn = () => {
    if (!newColumnName.trim()) return;
    dispatch(addColumn({ id: uuidv4(), name: newColumnName }));
    setNewColumnName('');
  };

  const handleEditColumn = (id: string, name: string) => {
    setEditColumnId(id);
    setEditColumnName(name);
  };

  const handleSaveEdit = () => {
    if (editColumnId && editColumnName.trim()) {
      dispatch(renameColumn({ id: editColumnId, name: editColumnName }));
      setEditColumnId(null);
      setEditColumnName('');
    }
  };

  const handleDeleteColumn = (id: string) => {
    dispatch(removeColumn(id));
  };

  return (
    <div className="max-w-2xl mx-auto p-6 mt-10 bg-white rounded-md shadow-md">
      <h1 className="text-2xl font-bold mb-6">Settings - Manage Columns</h1>

      {/* Add New Column */}
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="New Column Name"
          value={newColumnName}
          onChange={e => setNewColumnName(e.target.value)}
          className="border p-2 rounded flex-1"
        />
        <button
          className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
          onClick={handleAddColumn}
        >
          Add
        </button>
      </div>

      {/* Existing Columns */}
      <div className="flex flex-col gap-2">
        {columns.map(col => (
          <div key={col.id} className="flex gap-2 items-center">
            {editColumnId === col.id ? (
              <>
                <input
                  type="text"
                  value={editColumnName}
                  onChange={e => setEditColumnName(e.target.value)}
                  className="border p-2 rounded flex-1"
                />
                <button
                  className="bg-green-500 text-white p-2 rounded hover:bg-green-600"
                  onClick={handleSaveEdit}
                >
                  Save
                </button>
                <button
                  className="bg-gray-500 text-white p-2 rounded hover:bg-gray-600"
                  onClick={() => setEditColumnId(null)}
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <span className="flex-1">{col.name}</span>
                <button
                  className="bg-yellow-500 text-white p-2 rounded hover:bg-yellow-600"
                  onClick={() => handleEditColumn(col.id, col.name)}
                >
                  Edit
                </button>
                <button
                  className="bg-red-500 text-white p-2 rounded hover:bg-red-600"
                  onClick={() => handleDeleteColumn(col.id)}
                >
                  Delete
                </button>
              </>
            )}
          </div>
        ))}
      </div>

      <button
        className="mt-6 bg-gray-500 text-white p-2 rounded hover:bg-gray-600"
        onClick={() => navigate('/')}
      >
        Back to Home
      </button>
    </div>
  );
};

export default Settings;
