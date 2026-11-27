import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Mail,
  MapPin,
  Calendar,
  Briefcase,
  GraduationCap,
  Globe,
  Building2,
  ShieldCheck,
  Bell,
  Settings,
  Crown,
  ChevronRight,
  Code2,
  ArrowLeft,
  UserPlus,
  UserCheck,
  Users
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';

const fadeInUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4 } } };
const staggerContainer = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.08 } } };

export default function ProfileView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user: currentUser } = useAuth();
  const token = localStorage.getItem('nexora_token');
  
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [isFollowing, setIsFollowing] = useState(false);
  const [relationship, setRelationship] = useState('None');
  const [mutuals, setMutuals] = useState([]);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const res = await api.getUserById(id, token);
      setProfile(res.user);
      setIsFollowing(res.isFollowing);
      setRelationship(res.relationship);
      setMutuals(res.mutualFriends || []);
    } catch (err) {
      setError(err.message || 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id && currentUser && id !== currentUser.id) {
      fetchProfile();
    }
  }, [id, currentUser]);

  const handleFollowToggle = async () => {
    try {
      await api.toggleFollow(id, token);
      // Optimistically update UI, then refetch to get exact relationship (Companion/Following/Follower)
      setIsFollowing(!isFollowing);
      fetchProfile();
    } catch (err) {
      alert("Error toggling follow");
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-[#F4F7FE]"><div className="w-8 h-8 border-4 border-[#00A3FF] border-t-transparent rounded-full animate-spin"></div></div>;
  if (error) return <div className="min-h-screen flex items-center justify-center text-red-500 font-bold bg-[#F4F7FE]">{error}</div>;
  if (!profile) return null;

  return (
    <div className="min-h-screen bg-[#F4F7FE] pb-20 font-sans">
      
      {/* =========================================
          TOP HERO SECTION
      ========================================= */}
      <div className="bg-gradient-to-br from-[#031A4A] via-[#0A1C4F] to-[#003B99] rounded-b-[40px] pt-8 pb-8 px-4 relative overflow-hidden shadow-lg">
        {/* Back Button */}
        <button onClick={() => navigate(-1)} className="absolute top-6 left-4 z-50 w-8 h-8 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition">
          <ArrowLeft size={18} />
        </button>

        {/* Background Watermark */}
        <div className="absolute top-10 right-0 w-64 h-64 opacity-20 pointer-events-none">
          <img src="/logo.png" alt="bg" className="w-full h-full object-contain filter blur-[2px] scale-150 translate-x-10" />
        </div>

        <div className="max-w-6xl mx-auto relative z-10 mt-4">
          
          {/* Header Row (Settings/Bell) */}
          <div className="flex items-center justify-end mb-6">
            <div className="flex items-center gap-3">
              <button className="w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center backdrop-blur-sm hover:bg-white/20 transition">
                <Bell size={16} className="text-white" />
              </button>
              <button className="w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center backdrop-blur-sm hover:bg-white/20 transition">
                <Settings size={16} className="text-white" />
              </button>
            </div>
          </div>

          {/* Profile Info Row */}
          <div className="flex items-end gap-4 mb-4">
            <div className="relative">
              <div className="w-24 h-24 rounded-full border-4 border-[#00A3FF] bg-[#E6F0FF] shadow-[0_0_20px_rgba(0,163,255,0.4)] overflow-hidden">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${profile.name}&backgroundColor=E6F0FF`} alt="Profile" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="flex-1 pb-1">
              <h1 className="text-xl font-bold text-white flex items-center gap-1">
                {profile.name} <ShieldCheck size={16} className="text-[#00A3FF] fill-[#00A3FF]/20" />
              </h1>
              <p className="text-[#00A3FF] text-xs font-semibold mt-0.5">{profile.occupation || 'Nexora Member'} {profile.company ? `• ${profile.company}` : ''}</p>
              <div className="flex items-center gap-3 mt-2 text-blue-200 text-[10px]">
                <span className="flex items-center gap-1"><Mail size={12} /> {profile.email}</span>
              </div>
              <div className="flex items-center gap-3 mt-1 text-blue-200 text-[10px]">
                <span className="flex items-center gap-1"><MapPin size={12} /> {profile.address || 'Location not set'}</span>
              </div>
            </div>
          </div>

          {/* Follow Button & Relationship Status */}
          <div className="flex flex-col gap-3 mt-4">
            <div className="flex items-center gap-3 w-full">
              <button 
                onClick={handleFollowToggle}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-sm transition ${
                  isFollowing 
                    ? 'bg-white/10 text-white border border-white/20 hover:bg-white/20' 
                    : 'bg-[#00A3FF] text-white shadow-lg hover:bg-blue-600'
                }`}
              >
                {isFollowing ? <><UserCheck size={16} /> Following</> : <><UserPlus size={16} /> Follow</>}
              </button>
            </div>
            
            {/* Relationship Badge */}
            <div className="flex justify-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#00A3FF] bg-[#00A3FF]/10 px-3 py-1 rounded-full border border-[#00A3FF]/20">
                {relationship === 'Companion' ? '🤝 Companions' : 
                 relationship === 'Following' ? 'You are following them' : 
                 relationship === 'Follower' ? 'They follow you' : 'Not connected'}
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* =========================================
          MAIN CONTENT
      ========================================= */}
      <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-6xl mx-auto px-4 lg:px-8 mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT COLUMN */}
        <div className="space-y-6 lg:col-span-2">
          
          {/* Mutual Friends */}
          {mutuals.length > 0 && (
            <motion.div variants={fadeInUp} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 mb-3">
                <Users size={16} className="text-[#00A3FF]" /> {mutuals.length} Mutual Friend{mutuals.length > 1 ? 's' : ''}
              </h3>
              <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-1">
                {mutuals.map(m => (
                  <div key={m._id} className="flex flex-col items-center min-w-[64px]">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${m.name}&backgroundColor=E6F0FF`} className="w-12 h-12 rounded-full border border-gray-200" />
                    <span className="text-[10px] font-medium text-gray-600 truncate w-16 text-center mt-1">{m.name.split(' ')[0]}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Personal Info */}
          <motion.div variants={fadeInUp} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-1.5 h-5 bg-[#00A3FF] rounded-full block"></span> Personal Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-xs text-gray-400 font-bold uppercase tracking-wider">Full Name</label>
                <p className="text-sm font-medium text-gray-800 mt-1">{profile.name}</p>
              </div>
              <div>
                <label className="text-xs text-gray-400 font-bold uppercase tracking-wider">Gender</label>
                <p className="text-sm font-medium text-gray-800 mt-1">{profile.gender || 'Not provided'}</p>
              </div>
              <div>
                <label className="text-xs text-gray-400 font-bold uppercase tracking-wider">Date of Birth</label>
                <p className="text-sm font-medium text-gray-800 mt-1 flex items-center gap-1.5">
                  <Calendar size={14} className="text-gray-400" /> 
                  {profile.dob ? new Date(profile.dob).toLocaleDateString() : 'Not provided'}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Professional Details */}
          <motion.div variants={fadeInUp} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-1.5 h-5 bg-[#00A3FF] rounded-full block"></span> Professional Details
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                  <GraduationCap size={20} className="text-blue-600" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900">{profile.education || 'Not provided'}</h4>
                  <p className="text-xs text-gray-500">Highest Education</p>
                </div>
              </div>
              
              {profile.company && (
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center shrink-0">
                    <Building2 size={20} className="text-purple-600" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">{profile.company}</h4>
                    <p className="text-xs text-gray-500">Company</p>
                  </div>
                </div>
              )}

              {profile.website && (
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center shrink-0">
                    <Globe size={20} className="text-green-600" />
                  </div>
                  <div>
                    <a href={profile.website.startsWith('http') ? profile.website : `https://${profile.website}`} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-[#00A3FF] hover:underline">
                      {profile.website}
                    </a>
                    <p className="text-xs text-gray-500">Website</p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Skills */}
          {profile.skills && profile.skills.length > 0 && (
            <motion.div variants={fadeInUp} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-5 bg-[#00A3FF] rounded-full block"></span> Skills
              </h2>
              <div className="flex flex-wrap gap-2">
                {profile.skills.map((skill, index) => (
                  <span key={index} className="bg-[#E6F0FF] text-[#0055FF] px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5">
                    <Code2 size={12} /> {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </div>

        {/* RIGHT COLUMN */}
        <div className="space-y-6">
          <motion.div variants={fadeInUp} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <MapPin size={18} className="text-[#00A3FF]" /> Location
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              {profile.address || 'Location not provided'}
            </p>
          </motion.div>

          <motion.div variants={fadeInUp} className="bg-gradient-to-br from-[#031A4A] to-[#003B99] rounded-2xl p-6 shadow-lg text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10" />
            <h3 className="font-bold text-lg mb-1 relative z-10">Member Since</h3>
            <p className="text-blue-200 text-sm relative z-10">
              {profile.createdAt ? new Date(profile.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : 'Recently'}
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}