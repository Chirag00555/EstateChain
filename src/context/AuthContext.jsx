import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const MOCK_USERS = {
  'admin@gov.in': { id: 1, name: 'Admin Authority', email: 'admin@gov.in', role: 'admin', walletAddress: '0x1a2b3c4d5e6f', aadhaar: '****-****-0001' },
  'registrar@gov.in': { id: 2, name: 'Raj Registrar', email: 'registrar@gov.in', role: 'registrar', walletAddress: '0x2b3c4d5e6f7a', aadhaar: '****-****-0002' },
  'citizen@email.com': { id: 3, name: 'Priya Citizen', email: 'citizen@email.com', role: 'citizen', walletAddress: '0x3c4d5e6f7a8b', aadhaar: '****-****-0003' },
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    await new Promise((r) => setTimeout(r, 800));
    const found = MOCK_USERS[email.toLowerCase()];
    if (found && password.length >= 6) {
      setUser(found);
      localStorage.setItem('user', JSON.stringify(found));
      localStorage.setItem('token', 'mock-jwt-token');
      return { success: true, user: found };
    }
    throw new Error('Invalid credentials. Use admin@gov.in, registrar@gov.in, or citizen@email.com with any 6+ char password.');
  };

  const register = async (data) => {
    await new Promise((r) => setTimeout(r, 1000));
    const newUser = {
      id: Date.now(),
      name: data.name,
      email: data.email,
      role: data.role || 'citizen',
      walletAddress: `0x${Math.random().toString(16).slice(2, 14)}`,
      aadhaar: data.aadhaar || '****-****-****',
    };
    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
    localStorage.setItem('token', 'mock-jwt-token');
    return { success: true, user: newUser };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
    isRegistrar: user?.role === 'registrar',
    isCitizen: user?.role === 'citizen',
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}

export default AuthContext;
