import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  const hasProfile = localStorage.getItem('app_user_profile') !== null;

  return (isLoggedIn && hasProfile) ? children : <Navigate to="/" />;
};

export default ProtectedRoute;
