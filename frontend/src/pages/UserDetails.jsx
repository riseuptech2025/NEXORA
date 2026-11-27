import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Mail, Calendar, Coins, ShieldAlert, ShieldCheck, Building2, FileText, Heart, MessageCircle, ExternalLink } from 'lucide-react';
import API from '../lib/api';

export default function UserDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get(`/manage/users/${id}`)
      .then(res => setData(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, [id]);

  const handleToggleBlock = async () => {
    if (!window.confirm(`Are you sure you want to ${data.user.isBlocked ? 'unblock' : 'block'} this user?`)) return;
    
    try {
      const res = await API.put(`/manage/users/${id}/block`);
      setData({ ...data, user: { ...data.user, isBlocked: res.data.isBlocked } });
    } catch (err) {
      alert('Failed to update user status');
    }
  };

  if (loading) return <div className="p-8 text-center text-gray-500">Loading...</div>;
  if (!data) return <div className="p-8 text-center text-red-500">User not found</div>;

  const { user, posts, business } = data;

  return (
    <div className="max-w-5xl mx-auto pb-12">
      <button onClick={() => navigate('/dashboard/users')} className="mb-6 flex items-center gap-2 text-gray-600 font-bold hover:text-[#00A3FF] transition">
        <ArrowLeft size={20} /> Back to Users
      </button>

      {/* Top Profile Card */}
      <div className="bg-gradient-to-br from-[#031A4A] to-[#0055FF] rounded-3xl p-8 text-white shadow-xl relative overflow-hidden mb-8">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20" />
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-5">
            <img 
              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}&backgroundColor=E6F0FF`} 
              alt={user.name} 
              className="w-24 h-24 rounded-full border-4 border-white/30 bg-white shadow-lg"
            />
            <div>
              <h1 className="text-3xl font-bold mb-1">{user.name}</h1>
              <p className="text-blue-200 flex items-center gap-2"><Mail size={16} /> {user.email}</p>
              <p className="text-blue-200 flex items-center gap-2 mt-1"><Calendar size={16} /> Joined {new Date(user.createdAt).toLocaleDateString()}</p>
            </div>
          </div>

          <div className="flex flex-col items-start md:items-end gap-3">
            <div className="bg-white/10 border border-white/20 px-4 py-2 rounded-xl flex items-center gap-2">
              <Coins size={20} className="text-amber-400" />
              <span className="font-bold text-lg">{user.coins || 0} NXC</span>
            </div>
            
            <button 
              onClick={handleToggleBlock}
              className={`px-6 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition shadow-md ${
                user.isBlocked 
                  ? 'bg-green-500 hover:bg-green-600 text-white' 
                  : 'bg-red-500 hover:bg-red-600 text-white'
              }`}
            >
              {user.isBlocked ? <><ShieldCheck size={18} /> Unblock User</> : <><ShieldAlert size={18} /> Block User</>}
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Personal Info */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <User size={20} className="text-[#00A3FF]" /> Personal Information
          </h3>
          <div className="space-y-3 text-sm">
            <p><strong className="text-gray-500">Gender:</strong> {user.gender || 'Not provided'}</p>
            <p><strong className="text-gray-500">DOB:</strong> {user.dob ? new Date(user.dob).toLocaleDateString() : 'Not provided'}</p>
            <p><strong className="text-gray-500">Address:</strong> {user.address || 'Not provided'}</p>
            <p><strong className="text-gray-500">Occupation:</strong> {user.occupation || 'Not provided'}</p>
            <p><strong className="text-gray-500">Referral Code:</strong> <span className="font-mono bg-gray-100 px-2 py-0.5 rounded">{user.referralCode}</span></p>
          </div>
        </div>

        {/* Business Status */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Building2 size={20} className="text-[#00A3FF]" /> Business Account
          </h3>
          {business ? (
            <div className="space-y-3 text-sm">
              <p><strong className="text-gray-500">Company:</strong> {business.brandName || business.legalName}</p>
              <p><strong className="text-gray-500">Status:</strong> 
                <span className={`ml-2 px-2 py-0.5 rounded-full text-xs font-bold ${
                  business.status === 'Verified' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                }`}>
                  {business.status}
                </span>
              </p>
              <button 
                onClick={() => navigate(`/dashboard/businesses/${business._id}`)}
                className="mt-2 text-[#00A3FF] font-bold flex items-center gap-1 hover:underline"
              >
                View Business Details <ExternalLink size={14} />
              </button>
            </div>
          ) : (
            <p className="text-gray-400 italic text-sm">This user has not registered a business yet.</p>
          )}
        </div>
      </div>

      {/* User Posts */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <FileText size={20} className="text-[#00A3FF]" /> Recent Posts ({posts.length})
        </h3>
        
        {posts.length === 0 ? (
          <p className="text-gray-400 italic text-sm">This user hasn't posted anything yet.</p>
        ) : (
          <div className="space-y-4">
            {posts.map(post => (
              <div key={post._id} className="border border-gray-100 p-4 rounded-xl bg-gray-50/50">
                <p className="text-sm text-gray-800 mb-2">{post.content}</p>
                {post.mediaUrl && (
                  <a href={post.mediaUrl} target="_blank" rel="noreferrer" className="text-xs text-[#00A3FF] font-bold hover:underline block mb-2">
                    View Attached Media ({post.mediaType})
                  </a>
                )}
                <div className="flex gap-4 text-xs text-gray-500">
                  <span className="flex items-center gap-1"><Heart size={12} /> {post.likes?.length || 0}</span>
                  <span className="flex items-center gap-1"><MessageCircle size={12} /> {post.comments?.length || 0}</span>
                  <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}