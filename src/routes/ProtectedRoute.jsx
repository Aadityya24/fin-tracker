import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const ProtectedRoute = () => {
  const { user } = useAuth();

  if (!user) {
    // Redirect unauthenticated user to login page
    return <Navigate to="/login" replace />;
  }

  // Render nested child routes
  return <Outlet />;
};

export default ProtectedRoute;
