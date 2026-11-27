import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Bell, UserPlus, Heart, MessageCircle, Share2 } from 'lucide-react';
import { api } from '../lib/api';

export default function Notifications() {
  const navigate = useNavigate();
  const token = localStorage.getItem('nexora_token');
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotifs = async () => {
      try {
        const data = await api.getNotifications(token);
        setNotifications(data);
        // Mark as read after fetching
        await api.markNotificationsRead(token); 
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchNotifs();
  }, [token]);

  const getIcon = (type) => {
    switch(type) {
      case 'follow': return <UserPlus size={16} className="text-[#00A3FF]" />;
      case 'like': return <Heart size={16} className="text-red-500" />;
      case 'comment': return <MessageCircle size={16} className="text-green-500" />;
      case 'share': return <Share2 size={16} className="text-purple-500" />;
      default: return <Bell size={16} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F7FE] pb-20 font-sans">
      <div className="bg-white px-4 py-4 flex items-center gap-4 border-b border-gray-100 sticky top-0 z-50">
        <button onClick={() => navigate(-1)} className="p-2 bg-gray-50 rounded-full hover:bg-gray-100 transition">
          <ArrowLeft size={20} className="text-gray-700" />
        </button>
        <h1 className="text-lg font-bold text-gray-900">Notifications</h1>
      </div>

      <div className="max-w-2xl mx-auto p-4">
        {loading ? (
          <div className="text-center py-10 text-gray-400 text-sm">Loading...</div>
        ) : notifications.length === 0 ? (
          <div className="text-center py-10 text-gray-400 text-sm">No notifications yet.</div>
        ) : (
          <div className="space-y-3">
            {notifications.map((notif, i) => (
              <div key={i} className={`bg-white p-4 rounded-xl shadow-sm border ${notif.isRead ? 'border-gray-100' : 'border-[#00A3FF]/30 bg-blue-50/30'} flex items-start gap-3`}>
                <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0 border border-gray-100">
                  {getIcon(notif.type)}
                </div>
                <div>
                  <p className="text-sm text-gray-800"><strong className="font-bold">{notif.sender?.name || 'Someone'}</strong> {notif.message.replace(notif.sender?.name || '', '').trim()}</p>
                  <span className="text-[10px] text-gray-400 mt-1 block">{new Date(notif.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}