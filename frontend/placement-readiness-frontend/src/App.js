import React, { useState } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import AdminDashboard from './components/AdminDashboard';

function AppWrapper() {
  return (
    <Router>
      <App />
    </Router>
  );
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [user, setUser] = useState({ name: 'Daniel', email: 'daniel@forward.ai' });
  const navigate = useNavigate();

  const handleLogin = (email, password) => {
    if (email && password) {
      setIsAuthenticated(true);
      const name = email.split('@')[0] || 'Daniel';
      setUser({ name: name.charAt(0).toUpperCase() + name.slice(1), email });
      
      if (email === 'admin@forward.ai') {
        setIsAdmin(true);
        toast.success(`Welcome Admin, ${name}!`);
        navigate('/admin');
      } else {
        setIsAdmin(false);
        toast.success(`Welcome back, ${name}!`);
        navigate('/dashboard');
      }
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setIsAdmin(false);
    toast.success('Logged out successfully');
    navigate('/login');
  };

  return (
    <>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        
        <Route path="/dashboard" element={
          isAuthenticated && !isAdmin ? (
            <Dashboard 
              user={user}
              onLogout={handleLogout}
              studentEmail={user.email}
            />
          ) : (
            <Navigate to="/login" replace />
          )
        } />
        
        <Route path="/admin" element={
          isAuthenticated && isAdmin ? (
            <AdminDashboard onLogout={handleLogout} adminName={user.name} />
          ) : (
            <Navigate to="/login" replace />
          )
        } />
        
        <Route path="/" element={
          <Navigate to={isAuthenticated ? (isAdmin ? "/admin" : "/dashboard") : "/login"} replace />
        } />
      </Routes>
    </>
  );
}

export default AppWrapper;