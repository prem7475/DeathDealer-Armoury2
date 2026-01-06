import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Login from './components/Login';
import Home from './pages/Home';
import Pistols from './pages/Pistols';
import Rifles from './pages/Rifles';
import ProtectionKits from './pages/ProtectionKits';
import RPGBazuka from './pages/RPGBazuka';
import Navbar from './components/Navbar';
import { AuthProvider } from './context/AuthContext';

// Import all pages and components
const App = () => {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Navbar />
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/home" element={<Home />} />
            <Route path="/pistols" element={<Pistols />} />
            <Route path="/rifles" element={<Rifles />} />
            <Route path="/protection" element={<ProtectionKits />} />
            <Route path="/rpg" element={<RPGBazuka />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
};

export default App;
