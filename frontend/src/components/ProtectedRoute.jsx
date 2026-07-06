import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, role }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '100vh',
      fontSize: '18px',
      color: '#0F172A'
    }}>Loading...</div>;
  }

  if (!user) {
    return <Navigate to='/login' />;
  }

  if (role && user.role !== role) {
    if (user.role === 'admin') return <Navigate to='/admin' />;
    if (user.role === 'officer') return <Navigate to='/officer' />;
    return <Navigate to='/dashboard' />;
  }

  return children;
};

export default ProtectedRoute;