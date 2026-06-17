import { createContext, useState, useEffect } from 'react';
import { getToken, getCurrentUser, setAuthData, clearAuthData, isAuthenticated } from '../utils/authStorage';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user and token from localStorage on app start
  useEffect(() => {
    if (isAuthenticated()) {
      setToken(getToken());
      setUser(getCurrentUser());
    }
    setLoading(false);
  }, []);

  const login = (userData, authToken) => {
    setAuthData(authToken, userData);
    setUser(userData);
    setToken(authToken);
  };

  const updateUser = (userData) => {
    const currentToken = getToken();
    setAuthData(currentToken, userData);
    setUser(userData);
  };

  const logout = () => {
    clearAuthData();
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, updateUser, logout, loading, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}
