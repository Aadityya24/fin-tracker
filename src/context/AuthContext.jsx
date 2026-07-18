import React, { createContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('fintracker_token') || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      if (token) {
        try {
          const userData = await authService.getMe();
          setUser(userData);
        } catch (error) {
          console.error("Failed to fetch user profile", error);
          setUser(null);
          setToken(null);
          localStorage.removeItem('fintracker_token');
        }
      }
      setLoading(false);
    };
    initAuth();
  }, [token]);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const data = await authService.login({ email, password });
      const { access_token, user: userData } = data;
      setToken(access_token);
      setUser(userData);
      localStorage.setItem('fintracker_token', access_token);
      setLoading(false);
      return { success: true };
    } catch (error) {
      setLoading(false);
      return { success: false, error: error.response?.data?.detail || 'Invalid email or password.' };
    }
  };

  const register = async (name, email, password) => {
    setLoading(true);
    try {
      const data = await authService.register({ name, email, password });
      // Assuming register returns { access_token, user } or something similar, or we just log them in
      if (data.access_token) {
        setToken(data.access_token);
        setUser(data.user);
        localStorage.setItem('fintracker_token', data.access_token);
      }
      setLoading(false);
      return { success: true };
    } catch (error) {
      setLoading(false);
      return { success: false, error: error.response?.data?.detail || 'Registration failed.' };
    }
  };

  const forgotPassword = async (email) => {
    // Note: Not implemented in authService as per instructions, returning a mock success
    return { success: true, message: 'If the email exists, a reset link has been sent.' };
  };

  const updateProfile = async (name, email) => {
    setLoading(true);
    try {
      const data = await authService.updateProfile({ name, email });
      setUser(data);
      setLoading(false);
      return { success: true };
    } catch (error) {
      setLoading(false);
      return { success: false, error: error.response?.data?.detail || 'Profile update failed.' };
    }
  };

  const changePassword = async (currentPassword, newPassword) => {
    setLoading(true);
    try {
      await authService.changePassword({ current_password: currentPassword, new_password: newPassword });
      setLoading(false);
      return { success: true };
    } catch (error) {
      setLoading(false);
      return { success: false, error: error.response?.data?.detail || 'Password change failed.' };
    }
  };

  const logout = () => {

    setUser(null);
    setToken(null);
    localStorage.removeItem('fintracker_token');
  };

  const value = {
    user,
    token,
    loading,
    login,
    register,
    forgotPassword,
    updateProfile,
    changePassword,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
