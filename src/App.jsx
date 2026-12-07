
import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Dashboard from './pages/Home1.jsx';
import Addstudents from './pages/Addstudents.jsx';


function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/add-student" element={<Addstudents />} />
      
    </Routes>
  );
}

export default App;
