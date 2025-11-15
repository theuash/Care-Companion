import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for stored authentication on app load
    const token = localStorage.getItem('health_insight_token');
    const userData = localStorage.getItem('health_insight_user');
    
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      // Mock login - replace with actual API call
      const mockUser = {
        id: '1',
        email,
        firstName: 'John',
        lastName: 'Doe',
        dateOfBirth: '1990-01-01'
      };
      
      setUser(mockUser);
      localStorage.setItem('health_insight_token', 'mock-jwt-token');
      localStorage.setItem('health_insight_user', JSON.stringify(mockUser));
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const register = async (userData) => {
    try {
      // Mock registration - replace with actual API call
      const mockUser = {
        id: '1',
        ...userData
      };
      
      setUser(mockUser);
      localStorage.setItem('health_insight_token', 'mock-jwt-token');
      localStorage.setItem('health_insight_user', JSON.stringify(mockUser));
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('health_insight_token');
    localStorage.removeItem('health_insight_user');
  };

  const value = {
    user,
    login,
    register,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};