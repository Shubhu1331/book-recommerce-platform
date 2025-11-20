import { createContext, useContext, useMemo, useState } from 'react';
import apiClient from '../utils/api.js';

const AuthContext = createContext();

const TOKEN_KEY = 'bm_token_v1';
const USER_KEY = 'bm_user_v1';

const getStored = (key) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState(() => getStored(USER_KEY));
  const [loading, setLoading] = useState(false);

  const persistAuth = (data) => {
    setToken(data.token);
    setUser(data.user);
    localStorage.setItem(TOKEN_KEY, data.token);
    localStorage.setItem(USER_KEY, JSON.stringify(data.user));
  };

  const register = async (payload) => {
    setLoading(true);
    try {
      const { data } = await apiClient.post('/auth/register', payload);
      persistAuth(data);
      return data;
    } catch (error) {
      // Re-throw error so it can be handled by the component
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const login = async (payload) => {
    setLoading(true);
    try {
      const { data } = await apiClient.post('/auth/login', payload);
      persistAuth(data);
      return data;
    } catch (error) {
      // Re-throw error so it can be handled by the component
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  };

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token),
      loading,
      register,
      login,
      logout
    }),
    [user, token, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);

