import { Navigate } from 'react-router-dom';

export default function SuperAdminRoute({ children }) {
  const token = localStorage.getItem('admin_token');
  const role = localStorage.getItem('admin_role');

  if (!token) return <Navigate to="/" replace />;
  if (role !== 'superadmin') return <Navigate to="/dashboard" replace />;
  return children;
}