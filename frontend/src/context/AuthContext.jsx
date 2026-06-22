import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from '../api/axios.js';

const AuthContext = createContext(null);
const authStorage = window.sessionStorage;

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => JSON.parse(authStorage.getItem('smartnotes_user') || 'null'));
  const [token, setToken] = useState(() => authStorage.getItem('smartnotes_token'));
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
        authStorage.setItem('smartnotes_user', JSON.stringify(data));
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
    authStorage.setItem('smartnotes_user', JSON.stringify(authUser));
    authStorage.setItem('smartnotes_token', authToken);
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
    authStorage.removeItem('smartnotes_user');
    authStorage.removeItem('smartnotes_token');
  };

  const refreshUser = (updatedUser) => {
    setUser(updatedUser);
    authStorage.setItem('smartnotes_user', JSON.stringify(updatedUser));
  };

  const value = useMemo(
    () => ({ user, token, isAuthenticated: Boolean(token), loading, login, register, logout, refreshUser }),
    [user, token, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
