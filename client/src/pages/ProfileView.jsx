// client/src/pages/ProfileView.jsx
import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail, MapPin, Calendar, GraduationCap, Globe, Building2,
  ShieldCheck, Bell, Settings, Code2, ArrowLeft,
  UserPlus, UserCheck, Users, Heart, MessageCircle,
  Share2, Bookmark, Send, X, Link as LinkIcon, Loader2,
  Copy, Check,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';

/* ------------------------------------------------------------------
   Inline brand icons
------------------------------------------------------------------ */
const Linkedin = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
  </svg>
);

const Github = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.36-3.88-1.36-.52-1.34-1.27-1.7-1.27-1.7-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.69 1.24 3.34.95.1-.74.4-1.24.72-1.53-2.55-.29-5.24-1.27-5.24-5.66 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.15 1.17a10.94 10.94 0 0 1 5.74 0c2.18-1.48 3.14-1.17 3.14-1.17.62 1.57.23 2.73.11 3.02.74.8 1.18 1.82 1.18 3.07 0 4.4-2.69 5.36-5.25 5.65.41.36.78 1.07.78 2.16v3.21c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
);

const fadeInUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4 } } };
const staggerContainer = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.08 } } };

const getUserAvatar = (author) => {
  const avatar = author?.profileImageUrl || author?.avatar;
  if (typeof avatar === 'string' && avatar.trim()) return avatar;
  return `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(author?.name || 'User')}&backgroundColor=003B99`;
};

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
  const [posts, setPosts] = useState([]);
  const [postsLoading, setPostsLoading] = useState(true);

  // ✅ Main profile fetch — merged
  const fetchProfile = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const res = await api.getUserById(id, token);
      setProfile(res.user);
      setIsFollowing(!!res.isFollowing);
      setRelationship(res.relationship || 'None');
      setMutuals(res.mutualFriends || []);
      // If backend already returns posts, use them; otherwise fetch separately
      if (Array.isArray(res.posts)) {
        setPosts(res.posts);
        setPostsLoading(false);
      }
    } catch (err) {
      setError(err.message || 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  }, [id, token]);

  // ✅ Separate posts fetch (guarantees posts show even if backend doesn't return them)
  const fetchPosts = useCallback(async () => {
    try {
      setPostsLoading(true);
      const data = await api.getUserPosts(id, token);
      setPosts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to load posts:', err);
    } finally {
      setPostsLoading(false);
    }
  }, [id, token]);

  useEffect(() => {
    if (!id || !currentUser) return;
    if (String(id) === String(currentUser.id)) {
      navigate('/profile', { replace: true });
      return;
    }
    fetchProfile();
    fetchPosts();
  }, [id, currentUser, navigate, fetchProfile, fetchPosts]);

  const handleFollowToggle = async () => {
    try {
      const prev = isFollowing;
      setIsFollowing(!prev);
      await api.toggleFollow(id, token);
      fetchProfile();
    } catch (err) {
      setIsFollowing((v) => !v);
      alert(err?.message || 'Error toggling follow');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F4F7FE]">
        <div className="w-8 h-8 border-4 border-[#00A3FF] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }
  if (error) {
    return <div className="min-h-screen flex items-center justify-center text-red-500 font-bold bg-[#F4F7FE]">{error}</div>;
  }
  if (!profile) return null;

  return (
    <div className="min-h-screen bg-[#F4F7FE] pb-20 font-sans">
      {/* === HERO === */}
      <div className="bg-gradient-to-br from-[#031A4A] via-[#0A1C4F] to-[#003B99] rounded-b-[40px] pt-8 pb-8 px-4 relative overflow-hidden shadow-lg">
        <button
          onClick={() => navigate(-1)}
          className="absolute top-6 left-4 z-50 w-8 h-8 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition"
        >
          <ArrowLeft size={18} />
        </button>

        <div className="absolute top-10 right-0 w-64 h-64 opacity-20 pointer-events-none">
          <img src="/logo.png" alt="bg" className="w-full h-full object-contain filter blur-[2px] scale-150 translate-x-10" />
        </div>

        <div className="max-w-6xl mx-auto relative z-10 mt-4">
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

          <div className="flex items-end gap-4 mb-4">
            <div className="relative">
              <div className="w-24 h-24 rounded-full border-4 border-[#00A3FF] bg-[#E6F0FF] shadow-[0_0_20px_rgba(0,163,255,0.4)] overflow-hidden">
                <img
                  src={profile.profileImageUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${profile.name}&backgroundColor=E6F0FF`}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="flex-1 pb-1">
              <h1 className="text-xl font-bold text-white flex items-center gap-1">
                {profile.name} <ShieldCheck size={16} className="text-[#00A3FF] fill-[#00A3FF]/20" />
              </h1>
              <p className="text-[#00A3FF] text-xs font-semibold mt-0.5">
                {profile.occupation || 'Nexora Member'} {profile.company ? `• ${profile.company}` : ''}
              </p>
              <div className="flex items-center gap-3 mt-2 text-blue-200 text-[10px]">
                <span className="flex items-center gap-1"><Mail size={12} /> {profile.email}</span>
              </div>
              <div className="flex items-center gap-3 mt-1 text-blue-200 text-[10px]">
                <span className="flex items-center gap-1"><MapPin size={12} /> {profile.address || 'Location not set'}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 mt-4">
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
            <div className="flex justify-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#00A3FF] bg-[#00A3FF]/10 px-3 py-1 rounded-full border border-[#00A3FF]/20">
                {relationship === 'Companion' ? '🤝 Companions'
                  : relationship === 'Following' ? 'You are following them'
                  : relationship === 'Follower' ? 'They follow you'
                  : 'Not connected'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* === MAIN CONTENT === */}
      <motion.div
        initial="hidden" animate="visible" variants={staggerContainer}
        className="max-w-6xl mx-auto px-4 lg:px-8 mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        <div className="space-y-6 lg:col-span-2">
          {mutuals.length > 0 && (
            <motion.div variants={fadeInUp} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 mb-3">
                <Users size={16} className="text-[#00A3FF]" /> {mutuals.length} Mutual Friend{mutuals.length > 1 ? 's' : ''}
              </h3>
              <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-1">
                {mutuals.map((m) => (
                  <div key={m._id} className="flex flex-col items-center min-w-[64px]">
                    <img
                      src={m.profileImageUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${m.name}&backgroundColor=E6F0FF`}
                      alt={m.name}
                      className="w-12 h-12 rounded-full border border-gray-200"
                    />
                    <span className="text-[10px] font-medium text-gray-600 truncate w-16 text-center mt-1">
                      {m.name.split(' ')[0]}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Personal Info */}
          <motion.div variants={fadeInUp} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-1.5 h-5 bg-[#00A3FF] rounded-full block" /> Personal Information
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
              <span className="w-1.5 h-5 bg-[#00A3FF] rounded-full block" /> Professional Details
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
                    <a
                      href={profile.website.startsWith('http') ? profile.website : `https://${profile.website}`}
                      target="_blank" rel="noopener noreferrer"
                      className="text-sm font-bold text-[#00A3FF] hover:underline"
                    >
                      {profile.website}
                    </a>
                    <p className="text-xs text-gray-500">Website</p>
                  </div>
                </div>
              )}

              {profile.linkedinUrl && (
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                    <Linkedin size={20} className="text-[#0A66C2]" />
                  </div>
                  <div>
                    <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-[#00A3FF] hover:underline">
                      LinkedIn Profile
                    </a>
                    <p className="text-xs text-gray-500">Professional Network</p>
                  </div>
                </div>
              )}

              {profile.githubUrl && (
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center shrink-0">
                    <Github size={20} className="text-gray-800" />
                  </div>
                  <div>
                    <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-[#00A3FF] hover:underline">
                      GitHub Profile
                    </a>
                    <p className="text-xs text-gray-500">Code Repository</p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {profile.skills && profile.skills.length > 0 && (
            <motion.div variants={fadeInUp} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="w-1.5 h-5 bg-[#00A3FF] rounded-full block" /> Skills
              </h2>
              <div className="flex flex-wrap gap-2">
                {profile.skills.map((skill, i) => (
                  <span key={i} className="bg-[#E6F0FF] text-[#0055FF] px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5">
                    <Code2 size={12} /> {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          )}

          {/* === POSTS === */}
          <motion.div variants={fadeInUp} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-1.5 h-5 bg-[#00A3FF] rounded-full block" /> Posts
            </h2>

            {postsLoading ? (
              <div className="flex justify-center py-8">
                <Loader2 className="animate-spin text-[#00A3FF]" />
              </div>
            ) : posts.length === 0 ? (
              <div className="text-center py-10">
                <p className="text-sm text-gray-500">No posts to show.</p>
                <p className="text-xs text-gray-400 mt-1">Only public (and companion-only) posts are visible here.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {posts.map((post) => (
                  <ProfilePostCard
                    key={post._id}
                    post={post}
                    currentUser={currentUser}
                    token={token}
                    onUpdate={(updated) =>
                      setPosts((prev) => prev.map((p) => (p._id === updated._id ? { ...p, ...updated } : p)))
                    }
                  />
                ))}
              </div>
            )}
          </motion.div>
        </div>

        <div className="space-y-6">
          <motion.div variants={fadeInUp} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <MapPin size={18} className="text-[#00A3FF]" /> Location
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">{profile.address || 'Location not provided'}</p>
          </motion.div>

          <motion.div variants={fadeInUp} className="bg-gradient-to-br from-[#031A4A] to-[#003B99] rounded-2xl p-6 shadow-lg text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10" />
            <h3 className="font-bold text-lg mb-1 relative z-10">Member Since</h3>
            <p className="text-blue-200 text-sm relative z-10">
              {profile.createdAt
                ? new Date(profile.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
                : 'Recently'}
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

/* ============================================================
   Fully interactive post card (like / comment / save / share)
   ============================================================ */
function ProfilePostCard({ post, currentUser, token, onUpdate }) {
  const [likes, setLikes] = useState(post.likes || []);
  const [saves, setSaves] = useState(post.saves || []);
  const [comments, setComments] = useState(post.comments || []);
  const [shares, setShares] = useState(post.shares || 0);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  const userId = currentUser?.id;
  const isLiked = likes.some((l) => String(l?._id || l) === String(userId));
  const isSaved = saves.some((s) => String(s?._id || s) === String(userId));

  const notifyParent = (patch) => onUpdate?.({ _id: post._id, ...patch });

  const handleLike = async () => {
    // optimistic
    const prev = likes;
    const next = isLiked
      ? likes.filter((l) => String(l?._id || l) !== String(userId))
      : [...likes, userId];
    setLikes(next);
    notifyParent({ likes: next });
    try {
      const res = await api.toggleLike(post._id, token);
      if (typeof res.likesCount === 'number' && res.isLiked !== !isLiked) {
        // sync if backend disagrees
        setLikes(res.isLiked ? [...prev, userId] : prev.filter((l) => String(l?._id || l) !== String(userId)));
      }
    } catch (err) {
      setLikes(prev);
      notifyParent({ likes: prev });
      alert(err?.message || 'Failed to like');
    }
  };

  const handleSave = async () => {
    const prev = saves;
    const next = isSaved
      ? saves.filter((s) => String(s?._id || s) !== String(userId))
      : [...saves, userId];
    setSaves(next);
    notifyParent({ saves: next });
    try {
      await api.toggleSave(post._id, token);
    } catch (err) {
      setSaves(prev);
      notifyParent({ saves: prev });
      alert(err?.message || 'Failed to save');
    }
  };

  const handleCommentSubmit = async (e) => {
    e?.preventDefault?.();
    const text = commentText.trim();
    if (!text || submitting) return;
    setSubmitting(true);
    try {
      const res = await api.addComment(post._id, text, token);
      const added = res?.comment || { user: { _id: userId, name: currentUser?.name }, text, createdAt: new Date().toISOString() };
      const next = [...comments, added];
      setComments(next);
      notifyParent({ comments: next });
      setCommentText('');
    } catch (err) {
      alert(err?.message || 'Failed to comment');
    } finally {
      setSubmitting(false);
    }
  };

  const handleShare = async () => {
    setShareOpen((v) => !v);
  };

  // Build a stable, public URL — adjust to your domain
  const shareUrl = `${window.location.origin}/profile/${post.author?._id || post.author || ''}?post=${post._id}`;
  const shareText = `Check out this post on Nexora: ${(post.content || '').slice(0, 100)}...`;

  return (
    <div className="border border-gray-100 rounded-xl bg-gray-50/50 overflow-hidden">
      {/* author row */}
      <div className="p-4 flex items-center gap-3">
        <img
          src={getUserAvatar(post.author)}
          alt={post.author?.name || 'Author'}
          className="w-10 h-10 rounded-full border border-gray-200 object-cover"
        />
        <div>
          <h4 className="text-sm font-bold text-gray-900">{post.author?.name || 'Unknown'}</h4>
          <p className="text-[10px] text-gray-500">
            {post.createdAt ? new Date(post.createdAt).toLocaleDateString() : ''}
          </p>
        </div>
      </div>

      {/* content */}
      {post.content && (
        <p className="px-4 pb-2 text-sm text-gray-800 whitespace-pre-wrap break-words">{post.content}</p>
      )}
      {post.mediaUrl && post.mediaType === 'image' && (
        <img src={post.mediaUrl} alt="Post" className="w-full max-h-72 object-cover" />
      )}
      {post.mediaUrl && post.mediaType === 'video' && (
        <video src={post.mediaUrl} controls className="w-full max-h-72 bg-black" />
      )}

      {/* stats */}
      <div className="px-4 py-2 flex items-center justify-between text-[11px] text-gray-500 border-t border-gray-100">
        <span className="flex items-center gap-1">
          <Heart size={12} className={likes.length ? 'fill-[#00A3FF] text-[#00A3FF]' : ''} /> {likes.length}
        </span>
        <span className="flex gap-3">
          <span>{comments.length} comments</span>
          <span>•</span>
          <span>{shares} shares</span>
        </span>
      </div>

      {/* actions */}
      <div className="px-2 py-1 flex items-center justify-between border-t border-gray-100">
        <button
          onClick={handleLike}
          className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-semibold rounded-lg transition ${
            isLiked ? 'text-[#00A3FF] bg-blue-50' : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          {isLiked ? <Heart size={16} className="fill-[#00A3FF]" /> : <Heart size={16} />} Like
        </button>
        <button
          onClick={() => setShowComments((v) => !v)}
          className="flex-1 flex items-center justify-center gap-2 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-50 rounded-lg transition"
        >
          <MessageCircle size={16} /> Comment
        </button>
        <button
          onClick={handleShare}
          className="flex-1 flex items-center justify-center gap-2 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-50 rounded-lg transition"
        >
          <Share2 size={16} /> Share
        </button>
        <button
          onClick={handleSave}
          className={`px-3 py-2 transition ${isSaved ? 'text-[#00A3FF]' : 'text-gray-400 hover:text-gray-600'}`}
        >
          <Bookmark size={16} className={isSaved ? 'fill-[#00A3FF]' : ''} />
        </button>
      </div>

      {/* comments */}
      <AnimatePresence>
        {showComments && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-gray-100 bg-white"
          >
            <div className="p-3 space-y-2 max-h-64 overflow-y-auto">
              {comments.length === 0 && (
                <p className="text-xs text-gray-400 text-center py-2">Be the first to comment.</p>
              )}
              {comments.map((c, i) => (
                <div key={c._id || i} className="flex gap-2">
                  <img
                    src={getUserAvatar(c.user)}
                    alt=""
                    className="w-6 h-6 rounded-full border border-gray-200"
                  />
                  <div className="bg-gray-50 rounded-lg px-2 py-1 flex-1">
                    <p className="text-[11px] font-bold text-gray-800">{c.user?.name || 'User'}</p>
                    <p className="text-xs text-gray-700 break-words">{c.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <form onSubmit={handleCommentSubmit} className="flex items-center gap-2 p-2 border-t border-gray-100">
              <input
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Write a comment..."
                className="flex-1 text-xs bg-gray-50 border border-gray-200 rounded-full px-3 py-2 outline-none focus:ring-2 focus:ring-[#00A3FF]"
                disabled={submitting}
              />
              <button
                type="submit"
                disabled={submitting || !commentText.trim()}
                className="bg-[#00A3FF] text-white rounded-full w-8 h-8 flex items-center justify-center disabled:opacity-40"
              >
                {submitting ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* share menu */}
      <AnimatePresence>
        {shareOpen && (
          <ShareSheet
            url={shareUrl}
            text={shareText}
            postId={post._id}
            token={token}
            onClose={() => setShareOpen(false)}
            onShared={() => {
              const n = shares + 1;
              setShares(n);
              notifyParent({ shares: n });
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

/* ============================================================
   ShareSheet — WhatsApp, Messenger, Copy, Email, Telegram, X
   ============================================================ */
function ShareSheet({ url, text, postId, token, onClose, onShared }) {
  const [copied, setCopied] = useState(false);

  const encodedUrl = encodeURIComponent(url);
  const encodedText = encodeURIComponent(`${text} ${url}`);

  const shareTargets = [
    {
      label: 'WhatsApp',
      color: 'bg-green-500',
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
          <path d="M20.52 3.48A11.9 11.9 0 0 0 12.02 0C5.4 0 .02 5.38.02 12c0 2.11.55 4.17 1.6 5.99L0 24l6.18-1.62A11.94 11.94 0 0 0 12.02 24c6.62 0 12-5.38 12-12 0-3.2-1.25-6.21-3.5-8.52zM12.02 22c-1.85 0-3.67-.5-5.25-1.44l-.38-.22-3.67.96.98-3.58-.25-.37A9.94 9.94 0 0 1 2.02 12c0-5.52 4.48-10 10-10 2.67 0 5.18 1.04 7.07 2.93A9.94 9.94 0 0 1 22.02 12c0 5.52-4.48 10-10 10zm5.48-7.5c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.49-.9-.8-1.5-1.78-1.67-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.5 0 1.47 1.08 2.9 1.23 3.1.15.2 2.13 3.25 5.17 4.55.72.31 1.29.5 1.73.64.73.23 1.4.2 1.92.12.59-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z"/>
        </svg>
      ),
      href: `https://wa.me/?text=${encodedText}`,
    },
    {
      label: 'Messenger',
      color: 'bg-blue-600',
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
          <path d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.19 5.44 3.14 7.17.16.14.26.35.27.57l.05 1.78c.02.57.6.94 1.12.71l1.99-.88c.17-.07.36-.09.53-.04 1.02.28 2.1.43 3.22.43 5.64 0 10-4.13 10-9.7S17.64 2 12 2zm6 7.46l-2.94 4.66c-.47.74-1.47.93-2.18.4l-2.34-1.75a.6.6 0 0 0-.72 0L7.2 14.79c-.38.29-.88-.16-.63-.57l2.94-4.66c.47-.74 1.47-.93 2.18-.4l2.34 1.75c.22.16.52.16.72 0l2.62-2.02c.38-.29.88.16.63.57z"/>
        </svg>
      ),
      href: `https://www.facebook.com/dialog/send?link=${encodedUrl}&app_id=YOUR_FB_APP_ID&redirect_uri=${encodedUrl}`,
      // Note: Messenger share needs a Facebook App ID. Simpler fallback: copy link.
      fallback: true,
    },
    {
      label: 'Telegram',
      color: 'bg-sky-500',
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
          <path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z"/>
        </svg>
      ),
      href: `https://t.me/share/url?url=${encodedUrl}&text=${encodeURIComponent(text)}`,
    },
    {
      label: 'Email',
      color: 'bg-gray-700',
      icon: <Mail size={20} />,
      href: `mailto:?subject=${encodeURIComponent('Shared from Nexora')}&body=${encodedText}`,
    },
    {
      label: 'X',
      color: 'bg-black',
      icon: (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      ),
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodedUrl}`,
    },
  ];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Fallback for older browsers
      const el = document.createElement('textarea');
      el.value = url;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Nexora post', text, url });
        onShared?.();
        // also bump share count on backend
        api.sharePost(postId, token).catch(() => {});
        onClose();
      } catch (e) {
        // user cancelled — no-op
      }
    } else {
      handleCopy();
    }
  };

  const handleTargetClick = (t) => {
    // bump share count on backend
    api.sharePost(postId, token).then(() => onShared?.()).catch(() => {});
    if (t.fallback) {
      // For Messenger (needs App ID) — just copy
      handleCopy();
    } else {
      window.open(t.href, '_blank', 'noopener,noreferrer');
    }
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 z-[300] flex items-end sm:items-center justify-center"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'tween', duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl p-5"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-bold text-gray-900">Share post</h3>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-gray-100">
            <X size={18} className="text-gray-500" />
          </button>
        </div>

        {/* Quick target grid */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          {shareTargets.map((t) => (
            <button
              key={t.label}
              onClick={() => handleTargetClick(t)}
              className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-gray-50 transition"
            >
              <div className={`w-12 h-12 rounded-full ${t.color} text-white flex items-center justify-center`}>
                {t.icon}
              </div>
              <span className="text-[11px] font-semibold text-gray-700">{t.label}</span>
            </button>
          ))}
        </div>

        {/* Link row */}
        <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl p-2">
          <LinkIcon size={16} className="text-gray-400 shrink-0 ml-1" />
          <input
            readOnly
            value={url}
            className="flex-1 bg-transparent text-xs text-gray-700 outline-none truncate"
          />
          <button
            onClick={handleCopy}
            className="shrink-0 px-3 py-1.5 rounded-lg bg-[#00A3FF] text-white text-xs font-bold flex items-center gap-1"
          >
            {copied ? <><Check size={12} /> Copied</> : <><Copy size={12} /> Copy</>}
          </button>
        </div>

        {/* Native share (mobile) */}
        {typeof navigator !== 'undefined' && navigator.share && (
          <button
            onClick={handleNativeShare}
            className="w-full mt-3 py-2.5 rounded-xl bg-[#031A4A] text-white text-sm font-bold flex items-center justify-center gap-2"
          >
            <Share2 size={16} /> More options
          </button>
        )}
      </motion.div>
    </motion.div>
  );
}