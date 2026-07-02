import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from './LoadingSpinner';

const ProtectedRoute = ({ children }) => {
  const { learner, loading } = useAuth();
  if (loading) return <LoadingSpinner fullScreen />;
  return learner ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
