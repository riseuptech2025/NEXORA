import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Bell, Shield, User, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';

export default function Settings() {
  const navigate = useNavigate();
  const { user, logout, setUser } = useAuth();
  const token = localStorage.getItem('nexora_token');

  // Initialize state with user's current settings or defaults
  const [notifications, setNotifications] = useState({
    suggestions: user?.settings?.notifications?.suggestions ?? true,
    likes: user?.settings?.notifications?.likes ?? true,
    comments: user?.settings?.notifications?.comments ?? true,
    shares: user?.settings?.notifications?.shares ?? true,
    newFollowers: user?.settings?.notifications?.newFollowers ?? true,
  });

  const [isSaving, setIsSaving] = useState(false);

  const handleToggle = (key) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const res = await api.updateSettings({ notifications }, token);
if (setUser && user) {
  setUser({ ...user, settings: { ...user.settings, notifications } });
}
      alert('Settings saved successfully!');
    } catch (err) {
      alert('Failed to save settings');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F7FE] pb-20 font-sans">
      {/* Header */}
      <div className="bg-white px-4 py-4 flex items-center gap-4 border-b border-gray-100 sticky top-0 z-50">
        <button onClick={() => navigate(-1)} className="p-2 bg-gray-50 rounded-full hover:bg-gray-100 transition">
          <ArrowLeft size={20} className="text-gray-700" />
        </button>
        <h1 className="text-lg font-bold text-gray-900">Settings</h1>
      </div>

      <div className="max-w-2xl mx-auto p-4 space-y-6">
        
        {/* Notification Preferences */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Bell size={18} className="text-[#00A3FF]" /> Notification Preferences
          </h2>
          <div className="space-y-4">
            {Object.entries({
              newFollowers: 'New Followers',
              likes: 'Post Likes',
              comments: 'Comments',
              shares: 'Shares',
              suggestions: 'Friend Suggestions',
            }).map(([key, label]) => (
              <div key={key} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <span className="text-sm font-medium text-gray-700">{label}</span>
                <button
                  onClick={() => handleToggle(key)}
                  className={`w-12 h-6 rounded-full transition-colors relative ${notifications[key] ? 'bg-[#00A3FF]' : 'bg-gray-300'}`}
                >
                  <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${notifications[key] ? 'left-7' : 'left-1'}`} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="w-full bg-[#031A4A] text-white py-3 rounded-xl font-bold shadow-md hover:bg-[#003B99] transition disabled:opacity-50"
        >
          {isSaving ? 'Saving...' : 'Save Preferences'}
        </button>

        {/* Logout Section */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-base font-bold text-red-600 mb-2">Account Actions</h2>
          <button
            onClick={() => { logout(); navigate('/login'); }}
            className="w-full flex items-center justify-center gap-2 border border-red-200 text-red-600 py-3 rounded-xl font-bold hover:bg-red-50 transition"
          >
            <LogOut size={18} /> Log Out
          </button>
        </div>

      </div>
    </div>
  );
}