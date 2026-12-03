import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { api } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/useSocket';
import StoryStrip from '../components/messages/StoryStrip';
import StoryViewer from '../components/messages/StoryViewer';
import CompanionSearch from '../components/messages/CompanionSearch';
import ChatList from '../components/messages/ChatList';

const TABS = [
  { id: 'all', label: 'Chats' },
  { id: 'unread', label: 'Unread' },
  { id: 'starred', label: 'Starred' },
];

function playNotificationSound() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;

  const context = new AudioContext();
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.frequency.value = 880;
  gain.gain.setValueAtTime(0.0001, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.12, context.currentTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.16);
  oscillator.connect(gain);
  gain.connect(context.destination);
  context.resume().catch((error) => {
    console.error('Failed to resume audio context:', error);
  });
  oscillator.start();
  oscillator.stop(context.currentTime + 0.17);
  oscillator.onended = () => context.close();
}

export default function Messages() {
  const navigate = useNavigate();
  const token = localStorage.getItem('nexora_token');
  const { user } = useAuth();
  const { socket } = useSocket();

  const [tab, setTab] = useState('all');
  const [conversations, setConversations] = useState([]);
  const [stories, setStories] = useState([]);
  const [storyAuthorId, setStoryAuthorId] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadConversations = useCallback(async () => {
    try {
      const list = await api.getConversations(tab, token);
      setConversations(list || []);
    } catch (e) {
      console.error(e);
    }
  }, [tab, token]);

  useEffect(() => {
    (async () => {
      setLoading(true);
      await Promise.all([
        loadConversations(),
        api.getStories(token).then((s) => setStories(s || [])).catch(() => {}),
      ]);
      setLoading(false);
    })();
  }, [loadConversations, token]);

  useEffect(() => {
    if (!socket) return undefined;

    const onNewMessage = ({ message } = {}) => {
      loadConversations();
      const senderId = message?.sender?._id || message?.sender;
      if (String(senderId) !== String(user?._id)) {
        try {
          playNotificationSound();
        } catch (error) {
          console.error('Failed to play message notification sound:', error);
        }
      }
    };

    socket.on('message:new', onNewMessage);
    return () => socket.off('message:new', onNewMessage);
  }, [loadConversations, socket, user?._id]);

  return (
    <div className="min-h-screen bg-[#F4F7FE] pb-20 font-sans">
      {/* Header */}
      <div className="bg-white px-4 py-4 flex items-center gap-4 border-b border-gray-100 sticky top-0 z-40">
        <button
          onClick={() => navigate(-1)}
          className="p-2 bg-gray-50 rounded-full hover:bg-gray-100 transition"
        >
          <ArrowLeft size={20} className="text-gray-700" />
        </button>
        <h1 className="text-lg font-bold text-gray-900">Messages</h1>
      </div>

      {/* Search */}
      <div className="px-4 pt-4">
        <CompanionSearch token={token} />
      </div>

      {/* Stories */}
      {stories.length > 0 && (
        <div className="px-4 pt-4">
          <StoryStrip
            stories={stories}
            onOpen={(story) => setStoryAuthorId(story.authorId)}
          />
        </div>
      )}

      {/* Tabs */}
      <div className="px-4 pt-3">
        <div className="flex bg-white rounded-xl border border-gray-100 p-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition ${
                tab === t.id
                  ? 'bg-[#00A3FF] text-white shadow'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Chat list */}
      <div className="px-4 pt-3">
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          {loading ? (
            <p className="text-center py-10 text-sm text-gray-400">Loading…</p>
          ) : (
            <ChatList
              conversations={conversations}
              token={token}
              onRefetch={loadConversations}
            />
          )}
        </div>
      </div>
      {storyAuthorId && (
        <StoryViewer
          key={storyAuthorId}
          userId={storyAuthorId}
          token={token}
          onClose={() => {
            setStoryAuthorId(null);
            api.getStories(token).then((list) => setStories(list || [])).catch(console.error);
          }}
        />
      )}
    </div>
  );
}