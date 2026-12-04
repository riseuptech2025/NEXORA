
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import { AuthProvider } from './context/AuthContext';
import { SocketProvider } from './context/SocketContext';

import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';

import Welcome from './pages/Welcome';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Home from './pages/Home';
import Discover from './pages/Discover';
import ProfileView from './pages/ProfileView';
import Settings from './pages/Settings';
import Network from './pages/Network';
import Messages from './pages/Messages';
import SubmitFeedback from './pages/SubmitFeedback';
import Wallet from './pages/Wallet';
import JobDetails from './pages/JobDetails';
import Work from './pages/Work';
import ApplyJob from './pages/ApplyJob';
import Business from './pages/Business';
import NexonAI from './pages/NexonAI';
import ChatDetail from './pages/ChatDetail';
import Notifications from './pages/Notifications';
import Premium from './pages/Premium';
import PostDetails from './pages/PostDetails';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Public guest-preview routes */}
      <Route
        element={
          <Layout />
        }
      >
        <Route path="/home" element={<Home />} />
        <Route path="/discover" element={<Discover />} />
        <Route path="/work" element={<Work />} />
      </Route>

      <Route path="/job/:id" element={<JobDetails />} />

      {/* Auth-only routes */}
      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="/post/:id" element={<PostDetails />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/business" element={<Business />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/network" element={<Network />} />
        <Route path="/premium" element={<Premium />} />
        <Route path="/profile/:id" element={<ProfileView />} />
        <Route path="/wallet" element={<Wallet />} />
        <Route path="/job/:id/apply" element={<ApplyJob />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/messages/:userId" element={<ChatDetail />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/submit-feedback" element={<SubmitFeedback />} />
        <Route path="/nexon-ai" element={<NexonAI />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <SocketProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </SocketProvider>
    </AuthProvider>
  );
}
