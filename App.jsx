// src/App.js
import React from 'react';
import AdminDashboard from './components/Admin/AdminDashboard';
import Register from './components/Auth/Register';
import './index.css';

function App() {
  return (
    <div className="App container py-4">
      <div className="row">
        <div className="col-md-7">
          <AdminDashboard />
        </div>
        <div className="col-md-5">
          <Register />
        </div>
      </div>
    </div>
  );
}

export default App;