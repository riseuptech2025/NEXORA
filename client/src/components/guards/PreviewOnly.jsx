// client/src/components/guards/PreviewOnly.jsx
import { useAuth } from '../../context/AuthContext';

/**
 * Wraps a page that guests are allowed to preview.
 * Passes `readOnly` prop down to the page so it can hide interactive UI.
 */
export default function PreviewOnly({ children }) {
  const { isAuthenticated, isGuest, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F4F7FE]">
        <div className="w-8 h-8 border-4 border-[#00A3FF] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Clone children with readOnly flag
  return (
    <>
      {typeof children === 'function'
        ? children({ readOnly: isGuest })
        : children}
    </>
  );
}