import { useEffect, useState } from 'react';
import { MessageSquare, Bug, Lightbulb, Star, Loader2, RefreshCw } from 'lucide-react';
import API from '../lib/api';

const TYPE_META = {
  bug:     { label: 'Bug',      icon: Bug,          color: 'bg-red-50 text-red-700' },
  feature: { label: 'Feature',  icon: Lightbulb,    color: 'bg-amber-50 text-amber-700' },
  review:  { label: 'Review',   icon: Star,         color: 'bg-purple-50 text-purple-700' },
  general: { label: 'General',  icon: MessageSquare,color: 'bg-blue-50 text-blue-700' },
};

const STATUSES = ['New', 'Under Review', 'In Progress', 'Fixed', 'Rejected'];

const STATUS_STYLES = {
  'New':           'bg-blue-50 text-blue-700',
  'Under Review':  'bg-amber-50 text-amber-700',
  'In Progress':   'bg-purple-50 text-purple-700',
  'Fixed':         'bg-green-50 text-green-700',
  'Rejected':      'bg-red-50 text-red-700',
};

export default function ManageFeedback() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterType, setFilterType] = useState('');

  const load = () => {
    setLoading(true);
    setError('');
    const qs = new URLSearchParams();
    if (filterStatus) qs.set('status', filterStatus);
    if (filterType) qs.set('type', filterType);
    const query = qs.toString();
API.get(`/manage/feedback${query ? `?${query}` : ''}`)
      .then((res) => setItems(res.data))
      .catch((err) => setError(err.response?.data?.error || 'Failed to load feedback'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [filterStatus, filterType]);

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/manage/feedback/${id}/status`, { status });
      load();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to update');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <MessageSquare className="text-[#00A3FF]" /> Feedback
          </h1>
          <p className="text-sm text-gray-500 mt-1">Review user-submitted feedback.</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="px-3 py-2 rounded-xl border border-gray-200 text-sm">
            <option value="">All statuses</option>
            {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <select value={filterType} onChange={(e) => setFilterType(e.target.value)} className="px-3 py-2 rounded-xl border border-gray-200 text-sm">
            <option value="">All types</option>
            <option value="bug">Bug</option>
            <option value="feature">Feature</option>
            <option value="review">Review</option>
            <option value="general">General</option>
          </select>
          <button onClick={load} className="px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-sm font-bold flex items-center gap-1.5">
            <RefreshCw size={14} /> Refresh
          </button>
        </div>
      </div>

      {error && <div className="bg-red-50 border border-red-100 text-red-600 p-3 rounded-xl mb-4 text-sm">{error}</div>}

      {loading ? (
        <div className="flex justify-center py-16"><Loader2 className="animate-spin text-[#00A3FF]" size={28} /></div>
      ) : items.length === 0 ? (
        <div className="bg-white p-12 text-center text-gray-400 rounded-2xl border border-gray-100">No feedback yet.</div>
      ) : (
        <div className="space-y-3">
          {items.map((f) => {
            const meta = TYPE_META[f.type] || TYPE_META.general;
            const Icon = meta.icon;
            return (
              <div key={f._id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <div className="flex items-start gap-3 min-w-0 flex-1">
                    <div className={`w-10 h-10 rounded-xl ${meta.color} flex items-center justify-center shrink-0`}>
                      <Icon size={18} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-sm font-bold text-gray-900 truncate">{f.title}</h3>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${meta.color}`}>{meta.label}</span>
                        {f.rating && (
                          <span className="flex items-center gap-0.5 text-amber-500 text-xs font-bold">
                            {f.rating}<Star size={12} className="fill-amber-400" />
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-3">{f.description}</p>
                      <div className="flex items-center gap-3 mt-2 text-[10px] text-gray-400 flex-wrap">
                        <span>{f.user?.name || 'User'} · {f.user?.email}</span>
                        <span>{new Date(f.createdAt).toLocaleString()}</span>
                        <span className="font-bold text-gray-600">Priority: {f.priority}</span>
                        {f.attachmentUrl && (
                          <a href={f.attachmentUrl} target="_blank" rel="noreferrer" className="text-[#00A3FF] font-bold hover:underline">View attachment</a>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${STATUS_STYLES[f.status]}`}>{f.status}</span>
                    <select
                      value={f.status}
                      onChange={(e) => updateStatus(f._id, e.target.value)}
                      className="text-xs border border-gray-200 rounded-lg px-2 py-1"
                    >
                      {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}