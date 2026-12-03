import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Coins, MessageSquare, Send } from 'lucide-react';
import { api } from '../lib/api';

export default function Messages() {
  const navigate = useNavigate();
  const token = localStorage.getItem('nexora_token');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let cancelled = false;

    api.getNotifications(token)
      .then((list) => {
        if (!cancelled) {
          setMessages(
            (Array.isArray(list) ? list : []).filter((item) =>
              ['feedback', 'system', 'suggestion'].includes(item.type)
            )
          );
        }
      })
      .catch((err) => {
        console.error('Failed to load messages:', err);
        if (!cancelled) setError(err.message || 'Failed to load messages.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [token, retry]);

  return (
    <div className="min-h-screen bg-[#F4F7FE] pb-20 font-sans">
      <div className="bg-white px-4 py-4 flex items-center justify-between border-b border-gray-100 sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 bg-gray-50 rounded-full hover:bg-gray-100 transition"
            aria-label="Go back"
          >
            <ArrowLeft size={20} className="text-gray-700" />
          </button>
          <h1 className="text-lg font-bold text-gray-900">Messages from Nexora</h1>
        </div>
        <button
          onClick={() => navigate('/submit-feedback')}
          className="flex items-center gap-2 rounded-xl bg-[#00A3FF] px-3 py-2 text-xs font-bold text-white hover:bg-blue-600"
        >
          <Send size={14} /> Submit feedback
        </button>
      </div>

      <div className="max-w-2xl mx-auto p-4 space-y-3">
        {loading ? (
          <div className="text-center py-10 text-gray-400 text-sm">Loading...</div>
        ) : error ? (
          <div className="text-center py-10 bg-white rounded-2xl border border-red-100">
            <p role="alert" className="text-red-600 text-sm">{error}</p>
            <button
              onClick={() => {
                setError('');
                setLoading(true);
                setRetry((value) => value + 1);
              }}
              className="mt-3 text-sm font-semibold text-[#00A3FF] hover:underline"
            >
              Try again
            </button>
          </div>
        ) : messages.length === 0 ? (
          <div className="text-center py-10 bg-white rounded-2xl border border-gray-100">
            <MessageSquare size={36} className="text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">No messages yet.</p>
          </div>
        ) : (
          messages.map((message, index) => (
            <div
              key={message._id || `${message.type}-${message.createdAt}-${index}`}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#031A4A] to-[#003B99] flex items-center justify-center shrink-0">
                  <Coins size={18} className="text-yellow-300" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-800 leading-relaxed whitespace-pre-line">
                    {message.message}
                  </p>
                  {message.createdAt && (
                    <p className="text-[10px] text-gray-400 mt-2">
                      {new Date(message.createdAt).toLocaleString()}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
