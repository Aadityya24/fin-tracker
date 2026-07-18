import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const PublicRoute = () => {
  const { user } = useAuth();

  if (user) {
    // If user is already authenticated, send them to dashboard
    return <Navigate to="/dashboard" replace />;
  }

  // Otherwise, render auth pages (Login, Register, etc.)
  return <Outlet />;
};

export default PublicRoute;
