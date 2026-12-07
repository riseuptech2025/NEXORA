import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import Overview from './pages/Overview';
import ManageBusinesses from './pages/ManageBusinesses';
import BusinessDetails from './pages/BusinessDetails';
import ManageUsers from './pages/ManageUsers';
import UserDetails from './pages/UserDetails';
import ManageAdmins from './pages/ManageAdmins';
import SuperAdminRoute from './components/SuperAdminRoute';
import ManageFeedback from './pages/ManageFeedback';


const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('admin_token');
  return token ? children : <Navigate to="/" replace />;
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AdminLogin />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        >
          <Route index element={<Overview />} />
          <Route path="users" element={<ManageUsers />} />
          <Route path="users/:id" element={<UserDetails />} />
          <Route path="businesses" element={<ManageBusinesses />} />
          <Route path="businesses/:id" element={<BusinessDetails />} />
          <Route path="/dashboard/feedback" element={<ManageFeedback />} />
          {/* Super-admin only */}
          <Route
            path="admins"
            element={
              <SuperAdminRoute>
                <ManageAdmins />
              </SuperAdminRoute>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}