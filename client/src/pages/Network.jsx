import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, UserPlus, UserCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';

export default function Network() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const token = localStorage.getItem('nexora_token');

  // Get active tab from URL, default to 'followers'
  const activeTab = searchParams.get('tab') || 'followers';

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, you would fetch the populated followers/following list here.
    // Since our auth context only gives us the ID arrays (strings), we can fetch the actual user objects here if needed.
    // For this example, we will just filter the IDs (Assuming your backend context is updated, or you can fetch from an endpoint).
    
    // For now, let's simulate a fetch. In reality, you'd call:
    // api.getNetworkList(activeTab, token).then(setUsers)
    
    // Simulating empty state for now, assuming you'll add the endpoint next.
    setLoading(false);
  }, [activeTab, token]);

  return (
    <div className="min-h-screen bg-[#F4F7FE] pb-20 font-sans">
      {/* Header */}
      <div className="bg-white px-4 py-4 flex items-center gap-4 border-b border-gray-100 sticky top-0 z-50">
        <button onClick={() => navigate(-1)} className="p-2 bg-gray-50 rounded-full hover:bg-gray-100 transition">
          <ArrowLeft size={20} className="text-gray-700" />
        </button>
        <h1 className="text-lg font-bold text-gray-900">My Network</h1>
      </div>

      {/* Tabs */}
      <div className="flex bg-white border-b border-gray-100">
        <button
          onClick={() => setSearchParams({ tab: 'followers' })}
          className={`flex-1 py-3 text-sm font-bold text-center border-b-2 transition ${activeTab === 'followers' ? 'border-[#00A3FF] text-[#00A3FF]' : 'border-transparent text-gray-500'}`}
        >
          Followers ({user?.followers?.length || 0})
        </button>
        <button
          onClick={() => setSearchParams({ tab: 'following' })}
          className={`flex-1 py-3 text-sm font-bold text-center border-b-2 transition ${activeTab === 'following' ? 'border-[#00A3FF] text-[#00A3FF]' : 'border-transparent text-gray-500'}`}
        >
          Following ({user?.following?.length || 0})
        </button>
      </div>

      {/* List */}
      <div className="p-4 max-w-2xl mx-auto space-y-3">
        {loading ? (
          <div className="text-center py-10 text-gray-400 text-sm">Loading...</div>
        ) : users.length === 0 ? (
          <div className="text-center py-10 text-gray-400 text-sm">
            No {activeTab} yet.
          </div>
        ) : (
          users.map((u) => (
            <div key={u._id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate(`/profile/${u._id}`)}>
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${u.name}`} className="w-12 h-12 rounded-full bg-gray-50" />
                <div>
                  <h4 className="text-sm font-bold text-gray-900">{u.name}</h4>
                  <p className="text-xs text-gray-500">{u.occupation || 'Member'}</p>
                </div>
              </div>
              <button className="text-xs font-bold px-4 py-1.5 rounded-full bg-blue-50 text-[#00A3FF] hover:bg-blue-100 transition">
                View
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}