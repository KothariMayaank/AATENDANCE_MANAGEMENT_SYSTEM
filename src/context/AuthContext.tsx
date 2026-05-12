import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../lib/api';

interface User {
  id: string;
  email: string;
  name: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('ams_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const response = await api.post('/login', { email, password });
      const userData = response.data;
      setUser(userData);
      localStorage.setItem('ams_user', JSON.stringify(userData));
    } catch (error) {
      console.error('Login error, checking for demo credentials fallback:', error);
      
      // Fallback for demo purposes if backend is down or empty
      if (email === 'admin@school.edu' && password === 'admin') {
        const fallbackUser = {
          id: 'admin-id',
          email: 'admin@school.edu',
          name: 'Admin User (Offline)',
          role: 'admin'
        };
        setUser(fallbackUser);
        localStorage.setItem('ams_user', JSON.stringify(fallbackUser));
        return;
      }
      
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ams_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
