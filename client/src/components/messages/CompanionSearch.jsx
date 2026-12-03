// client/src/components/messages/CompanionSearch.jsx
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Loader2 } from 'lucide-react';
import { api } from '../../lib/api';

export default function CompanionSearch({ token, onPick }) {
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const boxRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(async () => {
      if (!q.trim()) {
        setResults([]);
        return;
      }
      setLoading(true);
      try {
        const res = await api.searchCompanions(q, token);
        setResults(res || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }, 250);
    return () => clearTimeout(t);
  }, [q, token]);

  useEffect(() => {
    const onClick = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  return (
    <div ref={boxRef} className="relative">
      <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5">
        <Search size={16} className="text-gray-400 shrink-0" />
        <input
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder="Search companions..."
          className="flex-1 bg-transparent text-sm outline-none"
        />
        {loading && <Loader2 size={14} className="animate-spin text-gray-400" />}
      </div>

      {open && q.trim() && (
        <div className="absolute left-0 right-0 mt-2 bg-white border border-gray-100 rounded-xl shadow-lg max-h-72 overflow-y-auto z-30">
          {results.length === 0 && !loading ? (
            <p className="text-xs text-gray-400 text-center py-4">No companions found</p>
          ) : (
            results.map((u) => (
              <button
                key={u._id}
                onClick={() => {
                  setOpen(false);
                  setQ('');
                  onPick ? onPick(u) : navigate(`/messages/${u._id}`);
                }}
                className="w-full flex items-center gap-3 px-3 py-2 hover:bg-gray-50"
              >
                <img
                  src={
                    u.profileImageUrl ||
                    `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(u.name)}`
                  }
                  alt={u.name}
                  className="w-9 h-9 rounded-full border border-gray-200"
                />
                <div className="text-left min-w-0">
                  <p className="text-sm font-semibold text-gray-900 truncate">{u.name}</p>
                  <p className="text-[10px] text-gray-500 truncate">{u.occupation || 'Member'}</p>
                </div>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}