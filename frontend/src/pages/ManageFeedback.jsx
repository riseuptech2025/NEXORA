import { useEffect, useState } from 'react';
import {
  MessageSquare, Bug, Lightbulb, Star, Loader2, RefreshCw,
  Search, CheckCircle2, User, Calendar, X
} from 'lucide-react';
import API from '../lib/api';

const TYPE_META = {
  bug:     { label: 'Bug',      icon: Bug,          color: 'text-red-600', bg: 'bg-red-100' },
  feature: { label: 'Feature',  icon: Lightbulb,    color: 'text-amber-600', bg: 'bg-amber-100' },
  review:  { label: 'Review',   icon: Star,         color: 'text-purple-600', bg: 'bg-purple-100' },
  general: { label: 'General',  icon: MessageSquare,color: 'text-blue-600', bg: 'bg-blue-100' },
};

const STATUSES = ['New', 'Accepted', 'Rejected', 'Already Reported'];
const PRIORITY_COLORS = {
  low: 'bg-gray-100 text-gray-600',
  medium: 'bg-blue-50 text-blue-600',
  high: 'bg-orange-50 text-orange-600',
  critical: 'bg-red-50 text-red-600',
};

export default function ManageFeedback() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterType, setFilterType] = useState('');
  const [search, setSearch] = useState('');
  
  // For the detail side-panel
  const [selectedItem, setSelectedItem] = useState(null);
  const [savingAction, setSavingAction] = useState('');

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

  const updatePriority = async (id, priority) => {
    try {
      const { data } = await API.put(`/manage/feedback/${id}/priority`, { priority });
      setItems((prev) =>
        prev.map((item) =>
          item._id === id ? { ...item, priority: data.feedback.priority } : item
        )
      );
      setSelectedItem((prev) =>
        prev?._id === id ? { ...prev, priority: data.feedback.priority } : prev
      );
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to update priority');
    }
  };

  const reviewFeedback = async (action) => {
    if (!selectedItem || savingAction || selectedItem.status !== 'New') return;

    const id = selectedItem._id;
    const endpoint = action === 'alreadyReported' ? 'already-reported' : action;
    setSavingAction(action);
    try {
      const { data } = await API.put(`/manage/feedback/${id}/${endpoint}`, {
        priority: selectedItem.priority,
        ...(action === 'accept' ? { rewardNXC: 5 } : {}),
      });
      const updatedFeedback = data.feedback;
      setItems((prev) =>
        prev.map((item) => item._id === id ? { ...item, ...updatedFeedback } : item)
      );
      setSelectedItem((prev) =>
        prev?._id === id ? { ...prev, ...updatedFeedback } : prev
      );
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to review feedback');
    } finally {
      setSavingAction('');
    }
  };

  // Filter local search
  const filteredItems = items.filter(i => 
    i.title.toLowerCase().includes(search.toLowerCase()) || 
    i.user?.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="h-[calc(100vh-80px)] flex flex-col">
      {/* Header & Filters */}
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3 shrink-0">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <MessageSquare className="text-[#00A3FF]" /> Feedback Inbox
          </h1>
          <p className="text-sm text-gray-500 mt-1">Manage and respond to user feedback.</p>
        </div>
        
        <div className="flex items-center gap-2 flex-wrap bg-white p-2 rounded-xl border border-gray-200 shadow-sm">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
            <input 
              type="text" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)}
              className="pl-8 pr-3 py-1.5 rounded-lg text-xs bg-gray-50 border-none focus:ring-2 focus:ring-[#00A3FF] outline-none w-40" 
            />
          </div>
          <div className="h-6 w-px bg-gray-200" />
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="text-xs bg-transparent font-bold text-gray-600 outline-none cursor-pointer">
            <option value="">All Status</option>
            {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <div className="h-6 w-px bg-gray-200" />
          <select value={filterType} onChange={(e) => setFilterType(e.target.value)} className="text-xs bg-transparent font-bold text-gray-600 outline-none cursor-pointer">
            <option value="">All Types</option>
            <option value="bug">Bug</option>
            <option value="feature">Feature</option>
            <option value="review">Review</option>
            <option value="general">General</option>
          </select>
          <div className="h-6 w-px bg-gray-200" />
          <button onClick={load} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-500"><RefreshCw size={14} /></button>
        </div>
      </div>

      {error && <div className="bg-red-50 border border-red-100 text-red-600 p-3 rounded-xl mb-4 text-sm shrink-0">{error}</div>}

      {/* Main Split Layout */}
      <div className="flex-1 flex gap-4 min-h-0">
        
        {/* LEFT: List */}
        <div className={`flex-1 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col ${selectedItem ? 'hidden lg:flex' : 'flex'}`}>
          <div className="overflow-y-auto flex-1 p-2">
            {loading ? (
              <div className="flex justify-center py-10"><Loader2 className="animate-spin text-[#00A3FF]" size={24} /></div>
            ) : filteredItems.length === 0 ? (
              <div className="text-center py-20 text-gray-400 text-sm italic">No feedback found.</div>
            ) : (
              <div className="space-y-1">
                {filteredItems.map((f) => {
                  const meta = TYPE_META[f.type] || TYPE_META.general;
                  const Icon = meta.icon;
                  const isActive = selectedItem?._id === f._id;
                  return (
                    <button
                      key={f._id} onClick={() => setSelectedItem(f)}
                      className={`w-full text-left p-3 rounded-xl flex items-start gap-3 transition ${isActive ? 'bg-blue-50 border border-blue-100' : 'hover:bg-gray-50 border border-transparent'}`}
                    >
                      <div className={`w-8 h-8 rounded-lg ${meta.bg} ${meta.color} flex items-center justify-center shrink-0 mt-0.5`}>
                        <Icon size={14} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className={`text-sm font-bold truncate ${isActive ? 'text-[#00A3FF]' : 'text-gray-900'}`}>{f.title}</p>
                          <span className="text-[10px] text-gray-400 shrink-0">{new Date(f.createdAt).toLocaleDateString()}</span>
                        </div>
                        <p className="text-xs text-gray-500 truncate mt-0.5">{f.description}</p>
                        <div className="flex items-center gap-2 mt-1.5">
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${PRIORITY_COLORS[f.priority]}`}>{f.priority}</span>
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                            f.status === 'Accepted' ? 'bg-green-100 text-green-700' :
                            f.status === 'Rejected' ? 'bg-red-100 text-red-700' :
                            f.status === 'Already Reported' ? 'bg-amber-100 text-amber-700' :
                            'bg-gray-100 text-gray-600'
                          }`}>{f.status}</span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: Detail Panel */}
        {selectedItem ? (
          <div className="w-full lg:w-[450px] bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col shrink-0 overflow-hidden">
            {/* Header */}
            <div className="p-5 border-b border-gray-100 flex items-start justify-between bg-gray-50/50">
              <div>
                <span className={`inline-block px-2 py-1 rounded-md text-[10px] font-bold uppercase mb-2 ${TYPE_META[selectedItem.type]?.bg} ${TYPE_META[selectedItem.type]?.color}`}>
                  {TYPE_META[selectedItem.type]?.label}
                </span>
                <h2 className="text-lg font-bold text-gray-900 leading-tight">{selectedItem.title}</h2>
              </div>
              <button onClick={() => setSelectedItem(null)} className="p-1.5 bg-white border border-gray-200 rounded-lg hover:bg-gray-100 text-gray-500 shrink-0">
                <X size={16} />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              
              {/* Meta */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                  <p className="text-[10px] font-bold text-gray-400 uppercase">Submitted By</p>
                  <div className="flex items-center gap-2 mt-1">
                    <User size={14} className="text-gray-400" />
                    <span className="text-xs font-bold text-gray-800 truncate">{selectedItem.user?.name || 'Unknown'}</span>
                  </div>
                </div>
                <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                  <p className="text-[10px] font-bold text-gray-400 uppercase">Date</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Calendar size={14} className="text-gray-400" />
                    <span className="text-xs font-bold text-gray-800">{new Date(selectedItem.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              {/* Rating (if review) */}
              {selectedItem.type === 'review' && selectedItem.rating && (
                <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl text-center">
                  <p className="text-xs font-bold text-amber-800 mb-1">User Rating</p>
                  <div className="flex justify-center gap-1">
                    {[1,2,3,4,5].map(s => <Star key={s} size={20} className={s <= selectedItem.rating ? 'fill-amber-400 text-amber-400' : 'text-amber-200'} />)}
                  </div>
                </div>
              )}

              {/* Description */}
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase mb-2">Description</p>
                <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap bg-gray-50 p-4 rounded-xl">{selectedItem.description}</p>
              </div>

              {/* Attachment */}
              {selectedItem.attachmentUrl && (
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase mb-2">Attachment</p>
                  <a href={selectedItem.attachmentUrl} target="_blank" rel="noreferrer" className="block rounded-xl overflow-hidden border border-gray-200">
                    <img src={selectedItem.attachmentUrl} alt="Attachment" className="w-full h-40 object-cover hover:opacity-90 transition" />
                  </a>
                </div>
              )}
            </div>

            {/* Action Footer */}
            <div className="p-4 border-t border-gray-100 bg-white">
              <label className="block text-[10px] font-bold text-gray-400 uppercase mb-2">
                Priority
                <select
                  value={selectedItem.priority}
                  onChange={(event) => updatePriority(selectedItem._id, event.target.value)}
                  disabled={Boolean(savingAction)}
                  className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-700 normal-case"
                >
                  {['low', 'medium', 'high', 'critical'].map((priority) => (
                    <option key={priority} value={priority}>
                      {priority.charAt(0).toUpperCase() + priority.slice(1)}
                    </option>
                  ))}
                </select>
              </label>
              {selectedItem.status === 'New' ? (
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => reviewFeedback('accept')}
                    disabled={Boolean(savingAction)}
                    className="px-3 py-2 rounded-lg text-xs font-bold bg-green-600 text-white hover:bg-green-700 disabled:opacity-60 flex items-center gap-1"
                  >
                    {savingAction === 'accept' ? <Loader2 size={12} className="animate-spin" /> : <CheckCircle2 size={12} />}
                    Accept &amp; award 5 NXC
                  </button>
                  <button
                    onClick={() => reviewFeedback('reject')}
                    disabled={Boolean(savingAction)}
                    className="px-3 py-2 rounded-lg text-xs font-bold bg-red-50 text-red-700 hover:bg-red-100 disabled:opacity-60"
                  >
                    Reject
                  </button>
                  <button
                    onClick={() => reviewFeedback('alreadyReported')}
                    disabled={Boolean(savingAction)}
                    className="px-3 py-2 rounded-lg text-xs font-bold bg-amber-50 text-amber-700 hover:bg-amber-100 disabled:opacity-60"
                  >
                    Already reported
                  </button>
                </div>
              ) : (
                <p className="text-xs text-gray-500">
                  This feedback has been {selectedItem.status.toLowerCase()}.
                </p>
              )}
            </div>
          </div>
        ) : (
          /* Empty State for Right Panel */
          <div className="hidden lg:flex w-[450px] bg-white rounded-2xl border border-gray-100 shadow-sm flex-col items-center justify-center text-gray-400 shrink-0">
            <MessageSquare size={48} className="mb-4 text-gray-200" />
            <p className="text-sm font-bold">Select feedback to view details</p>
            <p className="text-xs mt-1">Click any item on the left to manage it.</p>
          </div>
        )}
      </div>
    </div>
  );
}