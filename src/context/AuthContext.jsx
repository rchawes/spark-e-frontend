import { createContext, useState, useContext } from 'react';
import api from '../api/axios'; // we'll use api for login request

// Create the context
const AuthContext = createContext();

// Custom hook to use the auth context easily
export const useAuth = () => useContext(AuthContext);

// Provider component that wraps the app
export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token'));

  const login = async (username, password) => {
    try {
      const response = await api.post('/auth/login', { username, password });
      const { token } = response.data; // assuming backend returns { token: "..." }
      localStorage.setItem('token', token);
      setToken(token);
      return true; // success
    } catch (error) {
      console.error('Login failed', error);
      return false; // failure
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};