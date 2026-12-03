// client/src/components/messages/ChatList.jsx
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Star, StarOff } from 'lucide-react';
import { api } from '../../lib/api';

function timeAgo(dateStr) {
  const d = new Date(dateStr);
  const diff = (Date.now() - d.getTime()) / 1000;
  if (diff < 60) return 'now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h`;
  if (diff < 7 * 86400) return `${Math.floor(diff / 86400)}d`;
  return d.toLocaleDateString();
}

export default function ChatList({ conversations, token, onRefetch }) {
  const navigate = useNavigate();

  const toggleStar = async (conv) => {
    try {
      await api.toggleConversationStar(conv._id, token);
      onRefetch?.();
    } catch (e) {
      console.error(e);
    }
  };

  if (!conversations.length) {
    return (
      <div className="text-center py-10">
        <p className="text-sm text-gray-500">No chats yet.</p>
        <p className="text-xs text-gray-400 mt-1">Search a companion to start messaging.</p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-gray-100">
      {conversations.map((c) => (
        <div
          key={c._id}
          className="flex items-center gap-3 p-3 hover:bg-gray-50 cursor-pointer transition"
          onClick={() => navigate(`/messages/${c.other?._id}`)}
        >
          <img
            src={
              c.other?.profileImageUrl ||
              `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(
                c.other?.name || 'User'
              )}`
            }
            alt={c.other?.name}
            className="w-12 h-12 rounded-full border border-gray-200 shrink-0"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-bold text-gray-900 truncate flex items-center gap-1">
                {c.other?.name || 'Unknown'}
                {c.other?.email === 'system@nexora.app' && (
                  <ShieldCheck size={12} className="text-[#00A3FF] fill-[#00A3FF]/20" />
                )}
              </p>
              <span className="text-[10px] text-gray-400 shrink-0">
                {c.lastMessageAt ? timeAgo(c.lastMessageAt) : ''}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 mt-0.5">
              <p
                className={`text-xs truncate ${
                  c.unreadCount > 0 ? 'text-gray-900 font-semibold' : 'text-gray-500'
                }`}
              >
                {c.lastMessage?.text || 'No messages yet'}
              </p>
              {c.unreadCount > 0 && (
                <span className="shrink-0 bg-[#00A3FF] text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
                  {c.unreadCount > 9 ? '9+' : c.unreadCount}
                </span>
              )}
            </div>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleStar(c);
            }}
            className={`p-1.5 rounded-lg ${
              c.starred ? 'text-amber-500' : 'text-gray-300 hover:text-amber-500'
            }`}
          >
            {c.starred ? <Star size={16} fill="currentColor" /> : <StarOff size={16} />}
          </button>
        </div>
      ))}
    </div>
  );
}