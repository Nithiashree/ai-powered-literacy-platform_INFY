import { createContext, useContext, useState, useEffect } from 'react';
import API from '../api/axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [learner, setLearner] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedInfo = localStorage.getItem('learnerInfo');
    const token = localStorage.getItem('learnerToken');
    if (storedInfo && token) {
      setLearner(JSON.parse(storedInfo));
    }
    setLoading(false);
  }, []);

  const login = (learnerData, token) => {
    localStorage.setItem('learnerToken', token);
    localStorage.setItem('learnerInfo', JSON.stringify(learnerData));
    setLearner(learnerData);
  };

  const logout = () => {
    localStorage.removeItem('learnerToken');
    localStorage.removeItem('learnerInfo');
    setLearner(null);
  };

  const refreshProfile = async () => {
    try {
      const { data } = await API.get('/auth/profile');
      if (data.success) {
        localStorage.setItem('learnerInfo', JSON.stringify(data.learner));
        setLearner(data.learner);
      }
    } catch {
      logout();
    }
  };

  return (
    <AuthContext.Provider value={{ learner, loading, login, logout, refreshProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
