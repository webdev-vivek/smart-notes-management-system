import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from '../api/axios.js';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('smartnotes_user') || 'null'));
  const [token, setToken] = useState(() => localStorage.getItem('smartnotes_token'));
  const [loading, setLoading] = useState(Boolean(token));

  useEffect(() => {
    const loadProfile = async () => {
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const { data } = await api.get('/user/profile');
        setUser(data);
        localStorage.setItem('smartnotes_user', JSON.stringify(data));
      } catch {
        logout();
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, [token]);

  const persistSession = ({ user: authUser, token: authToken }) => {
    setUser(authUser);
    setToken(authToken);
    localStorage.setItem('smartnotes_user', JSON.stringify(authUser));
    localStorage.setItem('smartnotes_token', authToken);
  };

  const login = async (payload) => {
    const { data } = await api.post('/auth/login', payload);
    persistSession(data);
  };

  const register = async (payload) => {
    const { data } = await api.post('/auth/register', payload);
    persistSession(data);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('smartnotes_user');
    localStorage.removeItem('smartnotes_token');
  };

  const refreshUser = (updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem('smartnotes_user', JSON.stringify(updatedUser));
  };

  const value = useMemo(
    () => ({ user, token, isAuthenticated: Boolean(token), loading, login, register, logout, refreshUser }),
    [user, token, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
