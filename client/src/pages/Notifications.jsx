import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, UserPlus, Heart, MessageCircle, Share2, Bell } from 'lucide-react';
import { api } from '../lib/api';
import { getNotificationDestination } from '../lib/notificationDestination';

const iconFor = (type) => {
  switch (type) {
    case 'follow': return <UserPlus size={16} className="text-[#00A3FF]" />;
    case 'like': return <Heart size={16} className="text-red-500" />;
    case 'comment': return <MessageCircle size={16} className="text-green-500" />;
    case 'share': return <Share2 size={16} className="text-purple-500" />;
    default: return <Bell size={16} className="text-gray-500" />;
  }
};

function NotifRow({ n, onOpen, navigate }) {
  const destination = getNotificationDestination(n);
  const content = (
    <>
      <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0 border border-gray-100">
        {iconFor(n.type)}
      </div>
      <div className="min-w-0">
        <p className="text-sm text-gray-800 break-words">
          <strong
            role="link"
            onClick={(event) => {
              event.stopPropagation();
              if (n.sender?._id) navigate(`/profile/${n.sender._id}`);
            }}
            className="font-bold hover:underline"
          >
            {n.sender?.name || 'Someone'}
          </strong>{' '}
          {(n.message || '').replace(n.sender?.name || '', '').trim()}
        </p>
        <span className="text-[10px] text-gray-400 mt-1 block">
          {new Date(n.createdAt).toLocaleString()}
        </span>
      </div>
    </>
  );
  const className = `w-full bg-white p-4 rounded-xl shadow-sm border flex items-start gap-3 text-left ${
    n.isRead ? 'border-gray-100' : 'border-[#00A3FF]/30 bg-blue-50/30'
  } ${destination ? 'cursor-pointer hover:border-[#00A3FF]/50 hover:shadow-md' : 'cursor-default'}`;

  return (
    <button
      type="button"
      onClick={destination ? onOpen : undefined}
      disabled={!destination}
      className={`${className} disabled:opacity-100`}
    >
      {content}
    </button>
  );
}

export default function Notifications() {
  const navigate = useNavigate();
  const token = localStorage.getItem('nexora_token');
  const [data, setData] = useState({ newNotifications: [], oldNotifications: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.getNotifications(token);
        // Backend returns { all, newNotifications, oldNotifications }
        setData({
          newNotifications: res.newNotifications || res.all || [],
          oldNotifications: res.oldNotifications || [],
        });
        await api.markNotificationsRead(token);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, [token]);

  return (
    <div className="min-h-screen bg-[#F4F7FE] pb-20 font-sans">
      <div className="bg-white px-4 py-4 flex items-center gap-4 border-b border-gray-100 sticky top-0 z-50">
        <button
          onClick={() => navigate(-1)}
          className="p-2 bg-gray-50 rounded-full hover:bg-gray-100 transition"
        >
          <ArrowLeft size={20} className="text-gray-700" />
        </button>
        <h1 className="text-lg font-bold text-gray-900">Notifications</h1>
      </div>

      <div className="max-w-2xl mx-auto p-4 space-y-6">
        {loading ? (
          <p className="text-center py-10 text-sm text-gray-400">Loading…</p>
        ) : (
          <>
            <section>
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#00A3FF] mb-2">
                New
              </h2>
              {data.newNotifications.length === 0 ? (
                <p className="text-xs text-gray-400">No new notifications.</p>
              ) : (
                <div className="space-y-2">
                  {data.newNotifications.map((n, i) => (
                    <NotifRow
                      key={n._id || i}
                      n={n}
                      onOpen={() => navigate(getNotificationDestination(n))}
                      navigate={navigate}
                    />
                  ))}
                </div>
              )}
            </section>

            <section>
              <h2 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                Older
              </h2>
              {data.oldNotifications.length === 0 ? (
                <p className="text-xs text-gray-400">Nothing older.</p>
              ) : (
                <div className="space-y-2">
                  {data.oldNotifications.map((n, i) => (
                    <NotifRow
                      key={n._id || i}
                      n={n}
                      onOpen={() => navigate(getNotificationDestination(n))}
                      navigate={navigate}
                    />
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </div>
  );
}