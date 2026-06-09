import { useState } from 'react';
import { authAPI } from '../services/api';
import { AuthContext } from './AuthContextValue';

const normalizeAuthPayload = (data) => ({
  token: data.token,
  user: data.user || {
    _id: data._id,
    name: data.name,
    email: data.email,
    avatar: data.avatar
  }
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    try {
      if (token && savedUser && savedUser !== 'undefined') {
        return JSON.parse(savedUser);
      }
    } catch {
      // Invalid saved auth data is cleared below.
    }
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    return null;
  });
  const [loading] = useState(false);
  const [error, setError] = useState(null);

  const register = async (name, email, password) => {
    try {
      setError(null);
      const response = await authAPI.register({ name, email, password });
      const { token, user: userData } = normalizeAuthPayload(response.data);
      if (!token || !userData?._id) {
        throw new Error('Invalid auth response');
      }
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      return userData;
    } catch (err) {
      const message = err.response?.data?.message || 'Registration failed';
      setError(message);
      throw err;
    }
  };

  const login = async (email, password) => {
    try {
      setError(null);
      const response = await authAPI.login({ email, password });
      const { token, user: userData } = normalizeAuthPayload(response.data);
      if (!token || !userData?._id) {
        throw new Error('Invalid auth response');
      }
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      return userData;
    } catch (err) {
      const message = err.response?.data?.message || 'Login failed';
      setError(message);
      throw err;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, error, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
