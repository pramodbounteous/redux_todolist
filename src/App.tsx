// src/App.tsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import CreateTask from './pages/CreateTask';
import Settings from './pages/Settings'; // Settings page import

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/create-task" element={<CreateTask />} />
      <Route path="/settings" element={<Settings />} /> {/* Route for settings page */}
    </Routes>
  );
};

export default App;
