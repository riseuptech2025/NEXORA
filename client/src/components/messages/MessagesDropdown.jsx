// client/src/components/messages/MessagesDropdown.jsx
import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { api } from '../../lib/api';
import CompanionSearch from './CompanionSearch';
import ChatList from './ChatList';

const TABS = [
  { id: 'all', label: 'Chats' },
  { id: 'unread', label: 'Unread' },
  { id: 'starred', label: 'Starred' },
];

export default function MessagesDropdown({ token, onClose }) {
  const [tab, setTab] = useState('all');
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const list = await api.getConversations(tab, token);
      setConversations(list || []);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    setLoading(true);
    load().finally(() => setLoading(false));
    // eslint-disable-next-line
  }, [tab]);

  return (
    <div className="absolute right-0 top-full mt-2 w-[400px] bg-white border border-gray-100 rounded-2xl shadow-2xl z-50 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
        <h3 className="text-sm font-bold text-gray-900">Messages</h3>
        <button
          onClick={onClose}
          className="p-1 rounded hover:bg-gray-100 text-gray-400"
        >
          <X size={16} />
        </button>
      </div>

      <div className="p-3">
        <CompanionSearch token={token} onPick={(u) => {
          window.location.href = `/messages/${u._id}`;
        }} />
      </div>

      <div className="px-3">
        <div className="flex bg-gray-50 rounded-xl p-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex-1 py-1.5 text-[11px] font-bold rounded-lg transition ${
                tab === t.id
                  ? 'bg-[#00A3FF] text-white shadow'
                  : 'text-gray-600 hover:bg-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="max-h-[400px] overflow-y-auto mt-2">
        {loading ? (
          <p className="text-center py-8 text-xs text-gray-400">Loading…</p>
        ) : (
          <ChatList
            conversations={conversations}
            token={token}
            onRefetch={load}
          />
        )}
      </div>
    </div>
  );
}