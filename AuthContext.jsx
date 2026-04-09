import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [users, setUsers] = useState(() => {
    const stored = localStorage.getItem('networkAssetUsers');
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    const stored = sessionStorage.getItem('currentUser');
    if (stored) {
      setUser(JSON.parse(stored));
    }
    setIsLoading(false);
  }, []);

  const validatePassword = (password) => {
    const hasLength = password.length >= 6;
    const hasCapital = /^[A-Z]/.test(password);
    const hasSpecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
    return {
      hasLength,
      hasCapital,
      hasSpecial,
      valid: hasLength && hasCapital && hasSpecial,
    };
  };

  const signup = (name, email, password, confirmPassword) => {
    if (!name.trim()) {
      throw new Error('Name is required');
    }

    if (!email.trim()) {
      throw new Error('Email is required');
    }

    if (users.some((u) => u.email === email)) {
      throw new Error('Email already registered');
    }

    const validation = validatePassword(password);
    if (!validation.valid) {
      const errors = [];
      if (!validation.hasLength) errors.push('be 6+ characters');
      if (!validation.hasCapital) errors.push('start with capital letter');
      if (!validation.hasSpecial) errors.push('have special character');
      throw new Error(`Password must: ${errors.join(', ')}`);
    }

    if (password !== confirmPassword) {
      throw new Error('Passwords do not match');
    }

    const newUser = { id: Date.now(), name, email, password };
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    localStorage.setItem('networkAssetUsers', JSON.stringify(updatedUsers));
    setUser(newUser);
    sessionStorage.setItem('currentUser', JSON.stringify(newUser));

    return newUser;
  };

  const login = (email, password) => {
    if (!email || !password) {
      throw new Error('Email and password required');
    }

    const user = users.find((u) => u.email === email);
    if (!user) {
      throw new Error('User not found');
    }

    if (user.password !== password) {
      throw new Error('Incorrect password');
    }

    setUser(user);
    sessionStorage.setItem('currentUser', JSON.stringify(user));
    return user;
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem('currentUser');
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, logout, validatePassword }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
