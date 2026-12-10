import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Send, Loader2, ShieldCheck } from 'lucide-react';
import { api } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/useSocket';

export default function ChatDetail() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem('nexora_token');
  const { user: currentUser } = useAuth();
  const { socket } = useSocket();

  const [other, setOther] = useState(null);
  const [conversationId, setConversationId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const bottomRef = useRef(null);

  // Resolve current user's id robustly across possible field names
  const currentUserId =
    currentUser?._id || currentUser?.id || currentUser?.userId || null;

  useEffect(() => {
    let cancelled = false;
    api.getMessages(userId, token)
      .then((res) => {
        if (cancelled) return;
        setOther(res.other);
        setMessages(res.messages || []);
        setConversationId(res.conversationId);
      })
      .catch((error) => {
        if (!cancelled) console.error(error);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [token, userId]);

  useEffect(() => {
    if (!socket || !conversationId) return undefined;
    socket.emit('join:conversation', conversationId);
    return () => socket.emit('leave:conversation', conversationId);
  }, [socket, conversationId]);

  useEffect(() => {
    if (!socket) return undefined;

    const onNewMessage = ({ conversationId: receivedConversationId, message } = {}) => {
      if (
        String(receivedConversationId) !== String(conversationId) ||
        !message?._id
      ) {
        return;
      }

      // Normalize sender: if backend didn't populate it, infer from
      // whether it matches the other user or the current user.
      let senderId = message.sender?._id || message.sender;
      if (!senderId) {
        // If the message is ours, fall back to current user; otherwise other
        const looksMine =
          currentUserId && message.senderId
            ? String(message.senderId) === String(currentUserId)
            : false;
        senderId = looksMine ? currentUserId : other?._id;
      }

      const normalized = {
        ...message,
        sender: message.sender ?? senderId,
      };

      setMessages((currentMessages) =>
        currentMessages.some(
          (existing) => String(existing._id) === String(normalized._id)
        )
          ? currentMessages
          : [...currentMessages, normalized]
      );
    };

    socket.on('message:new', onNewMessage);
    return () => socket.off('message:new', onNewMessage);
  }, [socket, conversationId, currentUserId, other]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  const send = async (e) => {
    e?.preventDefault?.();
    const t = text.trim();
    if (!t || sending) return;
    setSending(true);
    try {
      const msg = await api.sendMessage(userId, t, token);
      // Ensure the sent message is attributed to the current user so it
      // renders on the right even if the API response omits `sender`.
      const normalized = {
        ...msg,
        sender: msg.sender ?? currentUser ?? currentUserId,
      };
      setMessages((prev) => {
        // Avoid duplicates in case socket also delivered it
        if (prev.some((m) => String(m._id) === String(normalized._id))) {
          return prev;
        }
        return [...prev, normalized];
      });
      setText('');
    } catch (e) {
      alert(e.message || 'Failed to send');
    } finally {
      setSending(false);
    }
  };

  const isMineMessage = (m) => {
    const senderId = m.sender?._id || m.sender;
    if (!currentUserId || !senderId) return false;
    return String(senderId) === String(currentUserId);
  };

  return (
    <div className="min-h-screen bg-[#F4F7FE] flex flex-col font-sans">
      {/* Header */}
      <div className="bg-white px-4 py-3 flex items-center gap-3 border-b border-gray-100 sticky top-0 z-40">
        <button
          onClick={() => navigate(-1)}
          className="p-2 bg-gray-50 rounded-full hover:bg-gray-100"
        >
          <ArrowLeft size={20} className="text-gray-700" />
        </button>
        {other && (
          <>
            <button
              type="button"
              onClick={() => navigate(`/profile/${other._id}`)}
              className="flex items-center gap-3 min-w-0 text-left"
            >
              <img
                src={
                  other.profileImageUrl ||
                  `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(other.name)}`
                }
                alt={other.name}
                className="w-9 h-9 rounded-full border border-gray-200"
              />
              <div className="min-w-0">
                <p className="text-sm font-bold text-gray-900 truncate flex items-center gap-1">
                  {other.name}
                  {other.email === 'system@nexora.app' && (
                    <ShieldCheck size={12} className="text-[#00A3FF] fill-[#00A3FF]/20" />
                  )}
                </p>
                <p className="text-[10px] text-gray-500 truncate">
                  {other.occupation || 'Member'}
                </p>
              </div>
            </button>
          </>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {loading ? (
          <div className="text-center py-10 text-sm text-gray-400">Loading…</div>
        ) : messages.length === 0 ? (
          <div className="text-center py-10 text-sm text-gray-400">
            Say hi to start the conversation 👋
          </div>
        ) : (
          messages.map((m) => {
            const isMine = isMineMessage(m);
            return (
              <div
                key={m._id}
                className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[75%] px-3 py-2 rounded-2xl text-sm whitespace-pre-wrap break-words ${
                    isMine
                      ? 'bg-[#00A3FF] text-white rounded-br-sm'
                      : 'bg-white text-gray-800 border border-gray-100 rounded-bl-sm'
                  }`}
                >
                  {m.text}
                  <div
                    className={`text-[9px] mt-1 ${
                      isMine ? 'text-blue-100' : 'text-gray-400'
                    }`}
                  >
                    {new Date(m.createdAt).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </div>
                </div>
              </div>
            );
          })
        )}
        <div ref={bottomRef} />
      </div>

      {/* Composer */}
      <form
        onSubmit={send}
        className="sticky bottom-0 bg-white border-t border-gray-100 p-3 flex items-center gap-2"
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 bg-gray-50 border border-gray-200 rounded-full px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#00A3FF]"
        />
        <button
          type="submit"
          disabled={sending || !text.trim()}
          className="bg-[#00A3FF] text-white rounded-full w-10 h-10 flex items-center justify-center disabled:opacity-50"
        >
          {sending ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <Send size={16} />
          )}
        </button>
      </form>
    </div>
  );
}