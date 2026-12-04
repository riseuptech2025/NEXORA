// client/src/components/guards/GuestRedirector.jsx
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

/**
 * After the 3-second welcome, land here.
 *  - authenticated → /home
 *  - guest → /home (in preview mode — no redirect to /login anymore)
 */
export default function GuestRedirector() {
  const { loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F4F7FE]">
        <div className="w-8 h-8 border-4 border-[#00A3FF] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }
  return <Navigate to="/home" replace />;
}