import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Receipts from './pages/Receipts';
import KMTracker from './pages/KMTracker';
import Bookkeeping from './pages/Bookkeeping';
import Clients from './pages/Clients';
import './pages/pages.css';
import './App.css';

export default function App() {
  const [isAdmin, setIsAdmin] = useState(true);

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Sidebar isAdmin={isAdmin} onToggleRole={() => setIsAdmin(!isAdmin)} />
        <div className="app-main">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/receipts" element={<Receipts />} />
            <Route path="/km" element={<KMTracker />} />
            <Route path="/bookkeeping" element={<Bookkeeping />} />
            {isAdmin && <Route path="/clients" element={<Clients />} />}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}
