import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bell, MessageSquare, Plus, Image as ImageIcon, MoreHorizontal,
  ThumbsUp, MessageCircle, Share, Bookmark, Globe, CheckCircle2, Search, X,
  Home, Users, ChevronRight, UserPlus, Send, Flame, Eye
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';

const fadeInUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } } };
const staggerContainer = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };

export default function Discover() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const token = localStorage.getItem('nexora_token');

  const [activeTab, setActiveTab] = useState('For You');
  
  // Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  // Feed State
  const [posts, setPosts] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [newPostContent, setNewPostContent] = useState('');
  const [file, setFile] = useState(null);
  const [isPosting, setIsPosting] = useState(false);
  const [isFetchingPosts, setIsFetchingPosts] = useState(false);

  // Comment State
  const [activeCommentPost, setActiveCommentPost] = useState(null);
  const [commentText, setCommentText] = useState('');

  const userName = user?.name || 'User';
  const userAvatar = `https://api.dicebear.com/7.x/avataaars/svg?seed=${userName}&backgroundColor=003B99`;

  useEffect(() => {
    if (token) {
      api.getSuggestions(token).then(setSuggestions).catch(console.error);
    }
  }, [token]);

  useEffect(() => {
    const fetchPosts = async () => {
      setIsFetchingPosts(true);
      try {
        const tabParam = activeTab === 'For You' ? 'foryou' : activeTab.toLowerCase();
        const fetchedPosts = await api.getPosts(token, tabParam);
        setPosts(fetchedPosts);
      } catch (err) {
        console.error("Failed to fetch posts:", err);
      } finally {
        setIsFetchingPosts(false);
      }
    };
    fetchPosts();
  }, [activeTab, token]);

  const handleSearch = async (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (query.length > 2) {
      setIsSearching(true);
      try {
        const res = await api.searchUsers(query);
        setSearchResults(res.users);
      } catch (err) {
        console.error(err);
      } finally {
        setIsSearching(false);
      }
    } else {
      setSearchResults([]);
    }
  };

  const handleCreatePost = async () => {
    if (!newPostContent.trim() && !file) return;
    setIsPosting(true);
    const formData = new FormData();
    formData.append('content', newPostContent);
    if (file) formData.append('media', file);

    try {
      const newPost = await api.createPost(formData, token);
      setPosts([newPost, ...posts]);
      setNewPostContent('');
      setFile(null);
    } catch (err) {
      alert('Failed to create post.');
    } finally {
      setIsPosting(false);
    }
  };

  const handleFollowSuggestion = async (id) => {
    try {
      await api.toggleFollow(id, token);
      setSuggestions(suggestions.filter(s => s._id !== id));
    } catch (err) {
      alert("Error following user");
    }
  };

  // --- INTERACTIONS ---
  const handleLike = async (postId, index) => {
    try {
      const res = await api.toggleLike(postId, token);
      const updatedPosts = [...posts];
      updatedPosts[index].likes = res.isLiked 
        ? [...(updatedPosts[index].likes || []), user.id] 
        : updatedPosts[index].likes.filter(id => id !== user.id);
      setPosts(updatedPosts);
    } catch (err) {
      console.error(err);
    }
  };

  const handleShare = async (postId, index) => {
    try {
      const res = await api.sharePost(postId, token);
      const updatedPosts = [...posts];
      updatedPosts[index].shares = res.sharesCount;
      setPosts(updatedPosts);
      // Optionally copy a link to clipboard
      navigator.clipboard.writeText(`${window.location.origin}/post/${postId}`);
      alert('Post link copied to clipboard!');
    } catch (err) {
      console.error(err);
    }
  };

  const handleSave = async (postId, index) => {
    try {
      const res = await api.toggleSave(postId, token);
      const updatedPosts = [...posts];
      updatedPosts[index].saves = res.isSaved 
        ? [...(updatedPosts[index].saves || []), user.id] 
        : updatedPosts[index].saves.filter(id => id !== user.id);
      setPosts(updatedPosts);
    } catch (err) {
      console.error(err);
    }
  };

  const submitComment = async (postId, index) => {
    if (!commentText.trim()) return;
    try {
      const res = await api.addComment(postId, commentText, token);
      const updatedPosts = [...posts];
      updatedPosts[index].comments.push(res.comment);
      setPosts(updatedPosts);
      setCommentText('');
      setActiveCommentPost(null); // Close comment input
    } catch (err) {
      console.error(err);
    }
  };

  const stories = [
    { name: 'Create Story', avatar: userAvatar, isCreate: true },
    { name: 'Rabin Kumar', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rabin&backgroundColor=0055FF' },
    { name: 'Sita Mandal', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sita&backgroundColor=00A3FF' },
    { name: 'Tech Nepal', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=TN&backgroundColor=000000' },
    { name: 'Riseup-Tech', avatar: '/logo.png' },
  ];

  return (
    <div className="min-h-screen bg-[#F4F7FE] pb-24 font-sans">
      
      {/* HEADER */}
      <div className="bg-gradient-to-br from-[#031A4A] via-[#0A1C4F] to-[#0055FF] rounded-b-[40px] pt-12 pb-4 px-5 relative overflow-hidden shadow-lg">
        <div className="max-w-6xl mx-auto relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="Nexora" className="w-10 h-10 rounded-full border border-white/30 bg-white object-contain p-0.5 shadow-md" />
            <div className="flex flex-col">
              <span className="text-white font-extrabold text-xl tracking-[0.1em] leading-none">NEXORA</span>
              <span className="text-[#00A3FF] text-[8px] tracking-[0.3em] font-semibold uppercase mt-1">by Riseup-Tech</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
              <Bell size={16} className="text-white" />
              <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-red-500 rounded-full border-2 border-[#0A1C4F] flex items-center justify-center text-[8px] font-bold text-white">3</span>
            </button>
            <button className="w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
              <MessageSquare size={16} className="text-white" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 lg:px-8 -mt-4 relative z-20">
        
        {/* SEARCH BAR */}
        <div className="relative mb-4">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <Search size={18} className="text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search users by name..."
            value={searchQuery}
            onChange={handleSearch}
            className="w-full bg-white text-gray-800 placeholder-gray-400 rounded-2xl pl-11 pr-10 py-3 text-sm font-medium outline-none shadow-sm border border-gray-200 focus:ring-2 focus:ring-[#00A3FF] transition"
          />
          {searchQuery && (
            <button onClick={() => { setSearchQuery(''); setSearchResults([]); }} className="absolute inset-y-0 right-4 flex items-center text-gray-400 hover:text-red-500">
              <X size={16} />
            </button>
          )}
          <AnimatePresence>
            {searchQuery.length > 2 && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                className="absolute top-full left-0 w-full mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50 max-h-60 overflow-y-auto"
              >
                {isSearching ? (
                  <div className="p-4 text-center text-sm text-gray-500">Searching...</div>
                ) : searchResults.length > 0 ? (
                  searchResults.map((u) => (
                    <div key={u._id} onClick={() => navigate(`/profile/${u._id}`)} className="flex items-center gap-3 p-3 hover:bg-gray-50 cursor-pointer border-b border-gray-50 last:border-0">
                      <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${u.name}`} alt={u.name} className="w-10 h-10 rounded-full bg-blue-50" />
                      <div>
                        <h4 className="text-sm font-bold text-gray-900">{u.name}</h4>
                        <p className="text-xs text-gray-500">{u.occupation || 'Nexora Member'}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-4 text-center text-sm text-gray-500">No users found.</div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* TABS */}
        <div className="bg-white rounded-full p-1.5 flex justify-between items-center shadow-sm border border-gray-100 mb-6">
          {['For You', 'Following', 'Trending'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-full text-xs font-semibold transition-all ${
                activeTab === tab ? 'bg-[#00A3FF] text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              {tab === 'For You' && <Home size={14} />}
              {tab === 'Following' && <Users size={14} />}
              {tab === 'Trending' && <Flame size={14} />}
              {tab}
            </button>
          ))}
        </div>

        {/* STORIES */}
        <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="flex gap-3 overflow-x-auto hide-scrollbar mb-6 pb-2">
          {stories.map((story, i) => (
            <motion.div variants={fadeInUp} key={i} className="flex flex-col items-center min-w-[80px] cursor-pointer">
              <div className={`relative w-20 h-24 rounded-2xl overflow-hidden border-2 ${story.isCreate ? 'border-white bg-[#031A4A]' : 'border-[#00A3FF] bg-gray-200'} shadow-sm`}>
                <img src={story.avatar} alt={story.name} className={`w-full h-full ${story.isCreate ? 'object-contain p-2' : 'object-cover opacity-90'}`} />
                {story.isCreate && (
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-6 h-6 bg-[#0055FF] rounded-full flex items-center justify-center border-2 border-white">
                    <Plus size={14} className="text-white" />
                  </div>
                )}
              </div>
              <span className="text-[10px] font-bold text-gray-700 mt-1.5 text-center truncate w-20">{story.name}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* SUGGESTIONS */}
        {suggestions.length > 0 && (
          <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-6">
            <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
              <UserPlus size={16} className="text-[#00A3FF]" /> Companion Suggestions
            </h3>
            <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
              {suggestions.map((s) => (
                <div key={s._id} className="flex flex-col items-center min-w-[80px]">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${s.name}`} className="w-14 h-14 rounded-full bg-gray-100 border-2 border-white shadow-sm cursor-pointer hover:opacity-80 transition" onClick={() => navigate(`/profile/${s._id}`)} />
                  <span className="text-[11px] font-bold text-gray-800 mt-1 truncate w-20 text-center">{s.name.split(' ')[0]}</span>
                  <span className="text-[9px] text-gray-500 mb-1">{s.mutualCount} mutual</span>
                  <button onClick={() => handleFollowSuggestion(s._id)} className="text-[10px] font-bold text-[#00A3FF] bg-blue-50 px-4 py-1 rounded-full hover:bg-blue-100 transition">Follow</button>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* CREATE POST */}
        <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-6">
          <div className="flex gap-3">
            <img src={userAvatar} alt="User" className="w-10 h-10 rounded-full border border-gray-200 bg-blue-50" />
            <textarea 
              placeholder="What's on your mind?" 
              value={newPostContent}
              onChange={(e) => setNewPostContent(e.target.value)}
              className="flex-1 bg-[#F4F7FE] rounded-xl p-3 text-sm font-medium outline-none resize-none focus:ring-2 focus:ring-[#00A3FF]/50 transition"
              rows="2"
            />
          </div>
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
            <div className="flex gap-2">
              <label className="cursor-pointer text-blue-500 hover:bg-blue-50 p-2 rounded-full flex items-center gap-1 text-xs font-bold transition">
                <ImageIcon size={18} /> Media
                <input type="file" className="hidden" onChange={(e) => setFile(e.target.files[0])} accept="image/*,video/*,application/pdf" />
              </label>
              {file && <span className="text-[10px] text-green-600 self-center font-bold bg-green-50 px-2 py-1 rounded-md max-w-[100px] truncate">{file.name}</span>}
            </div>
            <button onClick={handleCreatePost} disabled={isPosting || (!newPostContent.trim() && !file)} className="bg-[#00A3FF] text-white px-6 py-2 rounded-full text-sm font-bold flex items-center gap-2 disabled:opacity-50 hover:bg-blue-600 transition">
              {isPosting ? 'Posting...' : <><Send size={16} /> Post</>}
            </button>
          </div>
        </motion.div>

        {/* FEED */}
        {isFetchingPosts ? (
          <div className="flex justify-center py-10"><div className="w-8 h-8 border-4 border-[#00A3FF] border-t-transparent rounded-full animate-spin"></div></div>
        ) : posts.length === 0 ? (
          <div className="text-center py-10 bg-white rounded-2xl border border-gray-100 text-gray-500 font-medium text-sm">
            No posts to show in {activeTab}.
          </div>
        ) : (
          <div className="space-y-4">
            {posts.map((post, index) => {
              const isLiked = post.likes?.includes(user?.id);
              const isSaved = post.saves?.includes(user?.id);

              return (
                <motion.div key={post._id} variants={fadeInUp} initial="hidden" animate="visible" className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden relative isolate">
                  
                  {/* Post Header */}
                  <div className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate(`/profile/${post.author._id}`)}>
                      <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${post.author.name}&backgroundColor=003B99`} alt="User" className="w-10 h-10 rounded-full border border-gray-200" />
                      <div>
                        <h3 className="text-sm font-bold text-gray-900 flex items-center gap-1 hover:underline">
                          {post.author.name} <CheckCircle2 size={14} className="text-[#00A3FF] fill-[#00A3FF]/20" />
                        </h3>
                        <p className="text-[10px] text-gray-500 flex items-center gap-1 mt-0.5">
                          {new Date(post.createdAt).toLocaleDateString()} • <Globe size={10} /> Public
                        </p>
                      </div>
                    </div>
                    <button className="text-gray-400"><MoreHorizontal size={20} /></button>
                  </div>

                  {/* Post Content */}
                  <div className="px-4 pb-3">
                    <p className="text-sm text-gray-800 leading-relaxed mb-2 whitespace-pre-wrap">{post.content}</p>
                  </div>

                  {/* Post Media */}
                  {post.mediaUrl && post.mediaType === 'image' && (
                    <div className="w-full max-h-96 overflow-hidden bg-gray-100">
                      <img 
                        src={post.mediaUrl} 
                        alt="Post Media" 
                        className="w-full h-full max-h-96 object-cover" 
                      />
                    </div>
                  )}
                  {post.mediaUrl && post.mediaType === 'video' && (
                    <div className="w-full max-h-96 overflow-hidden bg-black">
                      <video 
                        src={post.mediaUrl} 
                        controls 
                        className="w-full h-full max-h-96" 
                      />
                    </div>
                  )}

                  {/* Post Stats */}
                  <div className="px-4 py-2 flex items-center justify-between text-[10px] text-gray-500 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <span className="bg-blue-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-[8px]">👍</span>
                        <span className="ml-0.5 font-medium">{post.likes?.length || 0}</span>
                      </div>
                      {post.views > 0 && (
                        <div className="flex items-center gap-1">
                          <Eye size={12} /> <span className="font-medium">{post.views}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2 font-medium">
                      <span>{post.comments?.length || 0} comments</span> • <span>{post.shares || 0} shares</span>
                    </div>
                  </div>

                  {/* COMMENT INPUT (Collapsible) */}
                  {activeCommentPost === post._id && (
                    <div className="px-4 py-3 bg-gray-50 border-b border-gray-100 flex gap-2">
                      <img src={userAvatar} className="w-8 h-8 rounded-full" />
                      <input 
                        type="text" 
                        placeholder="Write a comment..." 
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && submitComment(post._id, index)}
                        className="flex-1 bg-white border border-gray-200 rounded-full px-4 text-xs outline-none focus:border-[#00A3FF]"
                      />
                      <button onClick={() => submitComment(post._id, index)} className="text-[#00A3FF] font-bold text-xs px-2">Send</button>
                    </div>
                  )}

                  {/* Post Actions */}
                  <div className="px-2 py-1 flex items-center justify-between">
                    <button onClick={() => handleLike(post._id, index)} className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-semibold rounded-lg transition ${isLiked ? 'text-[#00A3FF] bg-blue-50' : 'text-gray-600 hover:bg-gray-50'}`}>
                      <ThumbsUp size={16} className={isLiked ? 'fill-[#00A3FF]' : ''} /> Like
                    </button>
                    
                    <button onClick={() => setActiveCommentPost(activeCommentPost === post._id ? null : post._id)} className="flex-1 flex items-center justify-center gap-2 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-50 rounded-lg transition">
                      <MessageCircle size={16} /> Comment
                    </button>
                    
                    <button onClick={() => handleShare(post._id, index)} className="flex-1 flex items-center justify-center gap-2 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-50 rounded-lg transition">
                      <Share size={16} /> Share
                    </button>
                    
                    <button onClick={() => handleSave(post._id, index)} className={`px-3 py-2 transition ${isSaved ? 'text-[#00A3FF]' : 'text-gray-400 hover:text-gray-600'}`}>
                      <Bookmark size={16} className={isSaved ? 'fill-[#00A3FF]' : ''} />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}