import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Mail, MapPin, Calendar, GraduationCap, Globe, Building2, Camera,
  ShieldCheck, Bell, Settings, Crown, Code2, Heart, MessageCircle, FileText
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';

const fadeInUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4 } } };
const staggerContainer = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.08 } } };

export default function Profile() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const token = localStorage.getItem('nexora_token');

  const [posts, setPosts] = useState([]);
  const [loadingPosts, setLoadingPosts] = useState(true);

  useEffect(() => {
    if (token && user?.id) {
      api.getUserPosts(user.id, token)
        .then(setPosts)
        .catch((err) => console.error("Failed to load posts", err))
        .finally(() => setLoadingPosts(false));
    }
  }, [token, user]);

  if (!user) return null;

  const profile = {
    ...user,
    gender: user.gender || 'Not provided',
    dob: user.dob ? new Date(user.dob).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'Not provided',
    address: user.address || 'Not provided',
    occupation: user.occupation || 'Nexora Member',
    company: user.company || '',
    education: user.education || 'Not provided',
    website: user.website || '',
    skills: user.skills?.length > 0 ? user.skills : [],
    // Safely pull unique referral code
    referralCode: user.referralCode || 'NEX-LOADING',
    joinedAt: user.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : 'Recently',
    followersCount: Array.isArray(user.followers) ? user.followers.length : 0,
    followingCount: Array.isArray(user.following) ? user.following.length : 0,
  };

  return (
    <div className="min-h-screen bg-[#F4F7FE] pb-20 font-sans">
      
      {/* TOP HERO SECTION */}
      <div className="bg-gradient-to-br from-[#031A4A] via-[#0A1C4F] to-[#003B99] rounded-b-[40px] pt-8 pb-8 px-4 relative overflow-hidden shadow-lg">
        <div className="absolute top-10 right-0 w-64 h-64 opacity-20 pointer-events-none">
          <img src="/logo.png" alt="bg" className="w-full h-full object-contain filter blur-[2px] scale-150 translate-x-10" />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <img src="/logo.png" alt="Nexora" className="w-8 h-8 rounded-full border border-white/30 bg-white object-contain p-0.5" />
              <div className="flex flex-col">
                <span className="text-white font-extrabold text-lg tracking-[0.1em] leading-none">NEXORA</span>
                <span className="text-[#00A3FF] text-[7px] tracking-[0.3em] font-semibold uppercase mt-1">by Riseup-Tech</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => navigate('/notifications')} className="relative w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center backdrop-blur-sm hover:bg-white/20 transition">
                <Bell size={16} className="text-white" />
                <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-[#031A4A]" />
              </button>
              <button onClick={() => navigate('/settings')} className="w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center backdrop-blur-sm hover:bg-white/20 transition">
                <Settings size={16} className="text-white" />
              </button>
            </div>
          </div>

          <div className="flex items-end gap-4 mb-4">
            <div className="relative">
              <div className="w-24 h-24 rounded-full border-4 border-[#00A3FF] bg-[#E6F0FF] shadow-[0_0_20px_rgba(0,163,255,0.4)] overflow-hidden">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${profile.name}&backgroundColor=E6F0FF`} alt="Profile" className="w-full h-full object-cover" />
              </div>
              <button className="absolute bottom-0 right-0 w-7 h-7 bg-white text-[#031A4A] rounded-full flex items-center justify-center shadow-md border border-gray-200 hover:scale-110 transition z-20">
                <Camera size={14} />
              </button>
            </div>

            <div className="flex-1 pb-1">
              <h1 className="text-xl font-bold text-white flex items-center gap-1">
                {profile.name} <ShieldCheck size={16} className="text-[#00A3FF] fill-[#00A3FF]/20" />
              </h1>
              <p className="text-[#00A3FF] text-xs font-semibold mt-0.5">
                {profile.occupation} {profile.company ? `• ${profile.company}` : ''}
              </p>
              
              <div className="flex items-center gap-5 mt-3">
                <div className="flex flex-col items-center">
                  <span className="text-white font-bold text-sm">{posts.length}</span>
                  <span className="text-blue-200 text-[10px] uppercase tracking-wider">Posts</span>
                </div>
                <div onClick={() => navigate('/network?tab=followers')} className="flex flex-col items-center cursor-pointer hover:opacity-80 transition">
                  <span className="text-white font-bold text-sm">{profile.followersCount}</span>
                  <span className="text-blue-200 text-[10px] uppercase tracking-wider">Followers</span>
                </div>
                <div onClick={() => navigate('/network?tab=following')} className="flex flex-col items-center cursor-pointer hover:opacity-80 transition">
                  <span className="text-white font-bold text-sm">{profile.followingCount}</span>
                  <span className="text-blue-200 text-[10px] uppercase tracking-wider">Following</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#0A1C4F]/80 border border-[#FFD700]/50 rounded-2xl p-4 flex items-center justify-between shadow-[0_0_15px_rgba(255,215,0,0.1)] mt-6">
            <div className="flex items-center gap-3">
              <Crown size={28} className="text-[#FFD700] fill-[#FFD700]" />
              <div>
                <h3 className="text-[#FFD700] font-bold text-sm">Premium Member</h3>
                <p className="text-blue-200 text-[10px] mt-0.5">Enjoy advanced features and more benefits!</p>
              </div>
            </div>
            <button className="bg-transparent border border-white text-white text-[10px] font-bold px-3 py-1.5 rounded-full hover:bg-white hover:text-[#031A4A] transition">
              Manage Plan
            </button>
          </div>
        </div>
      </div>

      <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-6xl mx-auto px-4 lg:px-8 mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <div className="space-y-6 lg:col-span-2">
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
                <label className="text-xs text-gray-400 font-bold uppercase tracking-wider">Email Address</label>
                <p className="text-sm font-medium text-gray-800 mt-1 flex items-center gap-1.5">{profile.email} <ShieldCheck size={14} className="text-green-500" /></p>
              </div>
              <div>
                <label className="text-xs text-gray-400 font-bold uppercase tracking-wider">Gender</label>
                <p className={`text-sm font-medium mt-1 ${profile.gender === 'Not provided' ? 'text-gray-400 italic' : 'text-gray-800'}`}>{profile.gender}</p>
              </div>
              <div>
                <label className="text-xs text-gray-400 font-bold uppercase tracking-wider">Date of Birth</label>
                <p className={`text-sm font-medium mt-1 flex items-center gap-1.5 ${profile.dob === 'Not provided' ? 'text-gray-400 italic' : 'text-gray-800'}`}>
                  <Calendar size={14} className="text-gray-400" /> {profile.dob}
                </p>
              </div>
            </div>
          </motion.div>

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
                  <h4 className={`text-sm font-bold ${profile.education === 'Not provided' ? 'text-gray-400 italic' : 'text-gray-900'}`}>{profile.education}</h4>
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
                    <p className="text-xs text-gray-500">Company / Organization</p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {profile.skills.length > 0 && (
            <motion.div variants={fadeInUp} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-5 bg-[#00A3FF] rounded-full block"></span> Skills
              </h2>
              <div className="flex flex-wrap gap-2">
                {profile.skills.map((skill, index) => (
                  <span key={index} className="bg-[#E6F0FF] text-[#0055FF] px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5"><Code2 size={12} /> {skill}</span>
                ))}
              </div>
            </motion.div>
          )}

          <motion.div variants={fadeInUp} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-1.5 h-5 bg-[#00A3FF] rounded-full block"></span> My Posts
            </h2>
            {loadingPosts ? (
              <div className="flex justify-center py-6"><div className="w-6 h-6 border-2 border-[#00A3FF] border-t-transparent rounded-full animate-spin"></div></div>
            ) : posts.length === 0 ? (
              <div className="text-center py-6 text-gray-400 text-sm">You haven't posted anything yet.</div>
            ) : (
              <div className="space-y-4">
                {posts.map(post => (
                  <div key={post._id} className="border border-gray-100 rounded-xl p-4 bg-gray-50/50 hover:bg-gray-50 transition">
                    <p className="text-sm text-gray-800 mb-2 whitespace-pre-wrap">{post.content}</p>
                    {post.mediaUrl && post.mediaType === 'image' && <img src={post.mediaUrl} alt="Post" className="w-full max-h-64 object-cover rounded-lg mb-3" />}
                    {post.mediaUrl && post.mediaType === 'video' && <video src={post.mediaUrl} controls className="w-full max-h-64 rounded-lg mb-3" />}
                    {post.mediaUrl && post.mediaType === 'pdf' && <a href={post.mediaUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-blue-500 font-bold bg-white p-3 rounded-lg border mb-3 hover:bg-gray-50 transition"><FileText size={16} /> View PDF</a>}
                    <div className="flex items-center gap-4 text-xs text-gray-500 mt-2 pt-3 border-t border-gray-200/60">
                      <span className="flex items-center gap-1"><Heart size={14} /> {post.likes?.length || 0}</span>
                      <span className="flex items-center gap-1"><MessageCircle size={14} /> {post.comments?.length || 0}</span>
                      <span className="ml-auto text-[10px]">{new Date(post.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>

        <div className="space-y-6">
          <motion.div variants={fadeInUp} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2"><MapPin size={18} className="text-[#00A3FF]" /> Location</h2>
            <p className={`text-sm leading-relaxed ${profile.address === 'Not provided' ? 'text-gray-400 italic' : 'text-gray-600'}`}>{profile.address}</p>
          </motion.div>

          {/* Referral Card */}
          <motion.div variants={fadeInUp} className="bg-gradient-to-br from-[#031A4A] to-[#003B99] rounded-2xl p-6 shadow-lg text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10" />
            <h3 className="font-bold text-lg mb-1 relative z-10">Invite Friends</h3>
            <p className="text-blue-200 text-xs mb-4 relative z-10">Share your code and earn 5 coins per friend.</p>
            <div className="bg-white/10 border border-white/20 rounded-xl p-3 flex items-center justify-between relative z-10">
              <span className="font-mono text-sm tracking-widest font-bold uppercase">
                {profile.referralCode}
              </span>
              <button 
                onClick={() => { 
                  navigator.clipboard.writeText(profile.referralCode); 
                  alert('Code copied!'); 
                }} 
                className="bg-white text-[#031A4A] text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-gray-100 transition"
              >
                Copy
              </button>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="text-center">
            <p className="text-xs text-gray-400 font-medium">Member since {profile.joinedAt}</p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}