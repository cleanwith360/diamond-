import { useState, useEffect } from 'react';

interface User {
  id: string;
  email: string;
  name: string;
  plan: 'free' | 'basic' | 'premium';
  connected: boolean;
}

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('user');
      return saved ? JSON.parse(saved) : null;
    }
    return null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  const login = (email: string, password: string) => {
    // Simulate login - in real app, this would call your API
    const mockUser: User = {
      id: '1',
      email,
      name: email.split('@')[0],
      plan: 'basic',
      connected: false
    };
    setUser(mockUser);
  };

  const register = (email: string, password: string, name: string) => {
    // Simulate registration - in real app, this would call your API
    const mockUser: User = {
      id: '1',
      email,
      name,
      plan: 'free',
      connected: false
    };
    setUser(mockUser);
  };

  const logout = () => {
    setUser(null);
  };

  const updateUser = (updates: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...updates });
    }
  };

  return { user, login, register, logout, updateUser };
};