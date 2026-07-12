import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { storageService } from '../services/storageService';

const AuthContext = createContext(null);

// Predefined credentials
const PREDEFINED_USERS = [
  {
    email: 'admin@maintainiq.com',
    password: 'Admin@123',
    role: 'admin',
    name: 'System Admin',
  },
  {
    email: 'tech@maintainiq.com',
    password: 'Tech@123',
    role: 'technician',
    name: 'Lead Technician',
  },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = storageService.getAuth();
    if (storedUser) {
      setUser(storedUser);
    }
    setLoading(false);
  }, []);

  const login = useCallback((email, password) => {
    // 1. Check predefined users (Admin / Technician)
    const predefinedUser = PREDEFINED_USERS.find(
      (u) => u.email === email && u.password === password
    );

    if (predefinedUser) {
      const loggedInUser = {
        email: predefinedUser.email,
        role: predefinedUser.role,
        name: predefinedUser.name,
      };
      setUser(loggedInUser);
      storageService.setAuth(loggedInUser);
      return { success: true, role: predefinedUser.role };
    }

    // 2. Check registered public users
    const registeredUsers = storageService.getUsers();
    const publicUser = registeredUsers.find(
      (u) => u.email === email && u.password === password
    );

    if (publicUser) {
      const loggedInUser = {
        email: publicUser.email,
        role: publicUser.role,
        name: publicUser.name,
      };
      setUser(loggedInUser);
      storageService.setAuth(loggedInUser);
      return { success: true, role: publicUser.role };
    }

    return { success: false, message: 'Invalid email or password' };
  }, []);

  const signup = useCallback((name, email, password) => {
    // Check if user already exists
    if (PREDEFINED_USERS.some((u) => u.email === email)) {
      return { success: false, message: 'Email already in use' };
    }

    const registeredUsers = storageService.getUsers();
    if (registeredUsers.some((u) => u.email === email)) {
      return { success: false, message: 'Email already in use' };
    }

    // Create new public user
    const newUser = {
      name,
      email,
      password, // In a real app, hash this!
      role: 'public',
    };

    storageService.setUsers([...registeredUsers, newUser]);

    // Auto-login after signup
    const loggedInUser = {
      email: newUser.email,
      role: newUser.role,
      name: newUser.name,
    };
    setUser(loggedInUser);
    storageService.setAuth(loggedInUser);

    return { success: true, role: newUser.role };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    storageService.removeAuth();
  }, []);

  const value = {
    user,
    loading,
    isAuthenticated: !!user,
    login,
    signup,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
