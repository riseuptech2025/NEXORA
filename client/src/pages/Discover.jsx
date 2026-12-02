import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bell, MessageSquare, Plus, Image as ImageIcon, MoreHorizontal,
  Heart, Sparkles, MessageCircle, Share, Bookmark, Globe, CheckCircle2, Search, X,
  Home, Users, ChevronRight, UserPlus, Send, Flame, Eye, Camera, ChevronLeft, Minimize2,
  Bold, Italic, Underline, List, ListOrdered, Link as LinkIcon, Heading2, Quote, Lock
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import DOMPurify from 'dompurify';

const fadeInUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } } };
const staggerContainer = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };

const isVisibleInDiscover = (post) => {
  if (!post) return false;
  if (post.visibility === 'private') return false;
  if (!post.visibility) return true;
  return post.visibility === 'public';
};

// 🖼️ Robust avatar resolver
// Handles: profileImageUrl, avatar, avatarUrl, profilePictureUrl → all common field names
const getUserAvatar = (userOrName, bgColor = '003B99') => {
  if (userOrName && typeof userOrName === 'object') {
    const candidate =
      userOrName.profileImageUrl ||
      userOrName.avatar ||
      userOrName.avatarUrl ||
      userOrName.profilePictureUrl ||
      userOrName.profilePicture;
    if (candidate && typeof candidate === 'string' && candidate.trim() !== '') {
      return candidate;
    }
    return `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(userOrName.name || 'User')}&backgroundColor=${bgColor}`;
  }
  return `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(userOrName || 'User')}&backgroundColor=${bgColor}`;
};

export default function Discover() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const token = localStorage.getItem('nexora_token');
  const commentInputRef = useRef(null);
  const editorRef = useRef(null);

  const [activeTab, setActiveTab] = useState('For You');

  // Search
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  // Feed
  const [posts, setPosts] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [stories, setStories] = useState([]);

  const [newPostContent, setNewPostContent] = useState('');
  const [file, setFile] = useState(null);
  const [mediaPreview, setMediaPreview] = useState(null);
  const [showPostEditor, setShowPostEditor] = useState(false);
  const [isPosting, setIsPosting] = useState(false);
  const [isFetchingPosts, setIsFetchingPosts] = useState(false);

  const [postVisibility, setPostVisibility] = useState('public');

  const [activeCommentPost, setActiveCommentPost] = useState(null);
  const [commentText, setCommentText] = useState('');
  const [isLiking, setIsLiking] = useState({});
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);
  const [postActionErrors, setPostActionErrors] = useState({});
  const likingPostIds = useRef(new Set());
  const commentSubmissionInProgress = useRef(false);
  const [expandedPosts, setExpandedPosts] = useState({});

  const [showStoryModal, setShowStoryModal] = useState(false);
  const [storyFile, setStoryFile] = useState(null);
  const [storyPreview, setStoryPreview] = useState(null);
  const [storyFileType, setStoryFileType] = useState(null); // 'image' | 'video'
  const [uploadingStory, setUploadingStory] = useState(false);
  const [activeStoryGroup, setActiveStoryGroup] = useState(null);
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);

  const [selectedPost, setSelectedPost] = useState(null);

  const userName = user?.name || 'User';
  const userAvatar = getUserAvatar(user);

  useEffect(() => {
    if (token) {
      api.getSuggestions(token).then(setSuggestions).catch(console.error);
      api.getStories(token).then(setStories).catch(console.error);
    }
  }, [token]);

  useEffect(() => {
    const fetchPosts = async () => {
      setIsFetchingPosts(true);
      try {
        const tabParam = activeTab === 'For You' ? 'foryou' : activeTab.toLowerCase();
        const fetchedPosts = await api.getPosts(token, tabParam);
        const safePosts = (Array.isArray(fetchedPosts) ? fetchedPosts : []).filter(isVisibleInDiscover);
        setPosts(safePosts);
      } catch (err) {
        console.error('Failed to fetch posts:', err);
        setPosts([]);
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
      } catch (err) { console.error(err); } finally { setIsSearching(false); }
    } else { setSearchResults([]); }
  };

  useEffect(() => {
    if (!file) { setMediaPreview(null); return; }
    const previewUrl = URL.createObjectURL(file);
    setMediaPreview(previewUrl);
    return () => URL.revokeObjectURL(previewUrl);
  }, [file]);

  // 🔹 Story file selection — detect type + generate preview
  const handleStoryFileChange = (e) => {
    const selected = e.target.files?.[0];
    e.target.value = '';
    if (!selected) return;

    const isImage = selected.type.startsWith('image/');
    const isVideo = selected.type.startsWith('video/');

    if (!isImage && !isVideo) {
      alert('Please select an image or video only.');
      return;
    }
    if (isVideo && selected.size > 50 * 1024 * 1024) {
      alert('Video must be under 50MB.');
      return;
    }

    // Revoke old preview URL if any
    if (storyPreview) URL.revokeObjectURL(storyPreview);

    setStoryFile(selected);
    setStoryFileType(isImage ? 'image' : 'video');
    setStoryPreview(URL.createObjectURL(selected));
  };

  // Clean up story preview URL when modal closes / component unmounts
  useEffect(() => {
    return () => {
      if (storyPreview) URL.revokeObjectURL(storyPreview);
    };
  }, [storyPreview]);

  const resetStoryModal = () => {
    if (storyPreview) URL.revokeObjectURL(storyPreview);
    setStoryFile(null);
    setStoryPreview(null);
    setStoryFileType(null);
    setShowStoryModal(false);
  };

  const handlePostImageChange = (event) => {
    const selectedFile = event.target.files?.[0];
    event.target.value = '';
    if (!selectedFile) return;
    if (!selectedFile.type.startsWith('image/')) {
      alert('Please select an image only.');
      return;
    }
    setFile(selectedFile);
  };

  const formatText = (command, value = null) => {
    if (!editorRef.current) return;
    editorRef.current.focus();
    document.execCommand(command, false, value);
    setNewPostContent(editorRef.current.innerHTML);
  };

  const insertPostLink = () => {
    const enteredUrl = window.prompt('Enter the link URL:');
    if (!enteredUrl) return;
    try {
      const parsedUrl = new URL(enteredUrl);
      if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
        alert('Please enter a valid http or https URL.');
        return;
      }
      formatText('createLink', parsedUrl.href);
    } catch { alert('Please enter a valid URL.'); }
  };

  const handleCreatePost = async () => {
    const editorHtml = editorRef.current?.innerHTML || newPostContent || '';
    const plainText = editorRef.current?.innerText?.trim() || '';
    if (!plainText && !file) return;

    setIsPosting(true);
    const formData = new FormData();
    formData.append('content', editorHtml);
    formData.append('visibility', postVisibility);
    if (file) formData.append('media', file);

    try {
      const createdPost = await api.createPost(formData, token);
      if (isVisibleInDiscover(createdPost)) {
        setPosts(prevPosts => [createdPost, ...prevPosts]);
      }
      setNewPostContent('');
      setFile(null);
      setPostVisibility('public');
      setShowPostEditor(false);
      if (editorRef.current) editorRef.current.innerHTML = '';
    } catch (err) {
      console.error('Failed to create post:', err);
      alert('Failed to create post. Please try again.');
    } finally {
      setIsPosting(false);
    }
  };

  const handleFollowSuggestion = async (id) => {
    try {
      await api.toggleFollow(id, token);
      setSuggestions(suggestions.filter(s => s._id !== id));
    } catch (err) { alert("Error following user"); }
  };

  const handleStoryUpload = async (e) => {
    e.preventDefault();
    if (!storyFile) return;
    setUploadingStory(true);
    const formData = new FormData();
    formData.append('media', storyFile);
    try {
      const newStory = await api.createStory(formData, token);
      // Ensure author has profileImageUrl even if backend didn't return it
      const enriched = {
        ...newStory,
        author: newStory.author && typeof newStory.author === 'object'
          ? { ...newStory.author, profileImageUrl: newStory.author.profileImageUrl || user.profileImageUrl }
          : { ...user, _id: user.id || user._id },
      };
      setStories([enriched, ...stories]);
      resetStoryModal();
    } catch (err) {
      console.error(err);
      alert('Failed to upload story');
    } finally { setUploadingStory(false); }
  };

  const handleLike = async (postId) => {
    if (likingPostIds.current.has(postId)) return;

    likingPostIds.current.add(postId);
    setIsLiking(prev => ({ ...prev, [postId]: true }));
    setPostActionErrors(prev => ({ ...prev, [postId]: '' }));
    try {
      const res = await api.toggleLike(postId, token);
      const updateLikes = post => {
        const likes = post.likes || [];
        return {
          ...post,
          likes: res.isLiked
            ? (likes.includes(user.id) ? likes : [...likes, user.id])
            : likes.filter(id => id !== user.id),
        };
      };
      setPosts(prev => prev.map(post => post._id === postId ? updateLikes(post) : post));
      setSelectedPost(prev => prev?._id === postId ? updateLikes(prev) : prev);
    } catch (err) {
      console.error('Failed to like post:', err);
      setPostActionErrors(prev => ({ ...prev, [postId]: 'Could not update your like. Please try again.' }));
    } finally {
      likingPostIds.current.delete(postId);
      setIsLiking(prev => ({ ...prev, [postId]: false }));
    }
  };

  const handleShare = async (postId, index, isModal = false) => {
    try {
      const res = await api.sharePost(postId, token);
      if (isModal) { setSelectedPost(prev => ({ ...prev, shares: res.sharesCount })); }
      else {
        const updatedPosts = [...posts];
        updatedPosts[index].shares = res.sharesCount;
        setPosts(updatedPosts);
      }
      navigator.clipboard.writeText(`${window.location.origin}/post/${postId}`);
      alert('Post link copied to clipboard!');
    } catch (err) { console.error(err); }
  };

  const handleSave = async (postId, index, isModal = false) => {
    try {
      const res = await api.toggleSave(postId, token);
      if (isModal) {
        setSelectedPost(prev => ({ ...prev, saves: res.isSaved ? [...(prev.saves || []), user.id] : prev.saves.filter(id => id !== user.id) }));
      } else {
        const updatedPosts = [...posts];
        updatedPosts[index].saves = res.isSaved ? [...(updatedPosts[index].saves || []), user.id] : updatedPosts[index].saves.filter(id => id !== user.id);
        setPosts(updatedPosts);
      }
    } catch (err) { console.error(err); }
  };

  const submitComment = async (postId) => {
    const text = commentText.trim();
    if (!text || commentSubmissionInProgress.current) return;
    commentSubmissionInProgress.current = true;
    setIsSubmittingComment(true);
    setPostActionErrors(prev => ({ ...prev, [postId]: '' }));
    try {
      const res = await api.addComment(postId, text, token);
      const appendComment = post => ({ ...post, comments: [...(post.comments || []), res.comment] });
      setPosts(prev => prev.map(post => post._id === postId ? appendComment(post) : post));
      setSelectedPost(prev => prev?._id === postId ? appendComment(prev) : prev);
      setCommentText('');
      setActiveCommentPost(null);
    } catch (err) {
      console.error('Failed to submit comment:', err);
      setPostActionErrors(prev => ({ ...prev, [postId]: 'Could not post your comment. Please try again.' }));
    } finally {
      commentSubmissionInProgress.current = false;
      setIsSubmittingComment(false);
    }
  };

  const openPostModal = (post, focusComment = false) => {
    setSelectedPost(post);
    if (focusComment) { setTimeout(() => { if (commentInputRef.current) commentInputRef.current.focus(); }, 300); }
  };

  const renderContent = (post, isModal = false) => {
    const safeHtml = DOMPurify.sanitize(post?.content || '', { USE_PROFILES: { html: true }, ADD_ATTR: ['target', 'rel'] });
    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = safeHtml;
    const plainText = tempDiv.innerText || tempDiv.textContent || "";
    const words = plainText.trim().split(/\s+/);
    const isExpanded = expandedPosts[post._id];

    if (words.length <= 25 || isExpanded || isModal) {
      return (
        <div className={`post-rich-content text-sm text-gray-800 leading-relaxed mb-2 break-words ${isModal ? 'text-base' : ''}`} dangerouslySetInnerHTML={{ __html: safeHtml }} />
      );
    }
    const truncatedHtml = words.slice(0, 25).join(' ') + '... ';
    return (
      <div className="text-sm text-gray-800 leading-relaxed mb-2">
        {truncatedHtml}
        <button onClick={() => setExpandedPosts({ ...expandedPosts, [post._id]: true })} className="text-[#00A3FF] font-bold hover:underline">Read More</button>
      </div>
    );
  };

  const groupedStories = stories.reduce((acc, story) => {
    const author = story?.author;
    if (!author?._id) return acc;
    const authorId = author._id;
    if (!acc[authorId]) acc[authorId] = { author, stories: [] };
    acc[authorId].stories.push(story);
    return acc;
  }, {});
  const storyGroups = Object.values(groupedStories);

  const nextStory = () => { if (currentStoryIndex < activeStoryGroup.stories.length - 1) setCurrentStoryIndex(currentStoryIndex + 1); else setActiveStoryGroup(null); };
  const prevStory = () => { if (currentStoryIndex > 0) setCurrentStoryIndex(currentStoryIndex - 1); };

  const visibilityMeta = {
    public:     { icon: Globe, label: 'Public',     color: 'text-green-600' },
    companions: { icon: Users, label: 'Companions', color: 'text-blue-600' },
    private:    { icon: Lock,  label: 'Private',    color: 'text-amber-600' },
  };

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
            <button onClick={() => navigate('/notifications')} className="relative w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center backdrop-blur-sm hover:bg-white/20 transition">
              <Bell size={16} className="text-white" />
              <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-[#031A4A]" />
            </button>
            <button
              onClick={() => navigate('/chat')}
              className="w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center backdrop-blur-sm hover:bg-white/20 transition"
              title="Messages"
            >
              <MessageSquare size={16} className="text-white" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 lg:px-8 -mt-4 relative z-20">

        {/* 🔹 STICKY SEARCH + TABS — pins to top while scrolling posts */}
        <div className="sticky top-0 z-40 -mx-4 lg:-mx-8 px-4 lg:px-8 pt-4 pb-3 bg-[#F4F7FE]/95 backdrop-blur-md">
          {/* SEARCH */}
          <div className="relative mb-3">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search size={18} className="text-gray-400" />
            </div>
            <input type="text" placeholder="Search users by name..." value={searchQuery} onChange={handleSearch} className="w-full bg-white text-gray-800 placeholder-gray-400 rounded-2xl pl-11 pr-10 py-3 text-sm font-medium outline-none shadow-sm border border-gray-200 focus:ring-2 focus:ring-[#00A3FF] transition" />
            {searchQuery && (
              <button onClick={() => { setSearchQuery(''); setSearchResults([]); }} className="absolute inset-y-0 right-4 flex items-center text-gray-400 hover:text-red-500"><X size={16} /></button>
            )}
            <AnimatePresence>
              {searchQuery.length > 2 && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="absolute top-full left-0 w-full mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50 max-h-60 overflow-y-auto">
                  {isSearching ? (<div className="p-4 text-center text-sm text-gray-500">Searching...</div>) : searchResults.length > 0 ? (
                    searchResults.map((u) => (
                      <div key={u._id} onClick={() => navigate(`/profile/${u._id}`)} className="flex items-center gap-3 p-3 hover:bg-gray-50 cursor-pointer border-b border-gray-50 last:border-0">
                        <img src={getUserAvatar(u)} alt={u.name} className="w-10 h-10 rounded-full bg-blue-50 object-cover" />
                        <div><h4 className="text-sm font-bold text-gray-900">{u.name}</h4><p className="text-xs text-gray-500">{u.occupation || 'Nexora Member'}</p></div>
                      </div>
                    ))
                  ) : (<div className="p-4 text-center text-sm text-gray-500">No users found.</div>)}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* TABS */}
          <div className="bg-white rounded-full p-1.5 flex justify-between items-center shadow-sm border border-gray-100">
            {['For You', 'Following', 'Trending'].map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)} className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-full text-xs font-semibold transition-all ${activeTab === tab ? 'bg-[#00A3FF] text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}>
                {tab === 'For You' && <Home size={14} />} {tab === 'Following' && <Users size={14} />} {tab === 'Trending' && <Flame size={14} />} {tab}
              </button>
            ))}
          </div>
        </div>

        {/* STORIES */}
        <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="flex gap-3 overflow-x-auto hide-scrollbar mb-6 pb-2">
          <motion.div variants={fadeInUp} onClick={() => setShowStoryModal(true)} className="flex flex-col items-center min-w-[80px] cursor-pointer">
            <div className="relative w-20 h-24 rounded-2xl overflow-hidden border-2 border-white bg-[#031A4A] shadow-sm flex items-center justify-center">
              <img src={userAvatar} className="absolute inset-0 w-full h-full object-cover opacity-50" alt="Your avatar" />
              <Plus size={24} className="text-white relative z-10" />
            </div>
            <span className="text-[10px] font-bold text-gray-700 mt-1.5">Create Story</span>
          </motion.div>

          {storyGroups.map((group) => (
            <motion.div variants={fadeInUp} key={group.author._id} onClick={() => { setActiveStoryGroup(group); setCurrentStoryIndex(0); }} className="flex flex-col items-center min-w-[80px] cursor-pointer">
              <div className="relative w-20 h-24 rounded-2xl overflow-hidden border-2 border-[#00A3FF] bg-gray-200 shadow-sm">
                <img src={getUserAvatar(group.author)} alt="story avatar" className="w-full h-full object-cover opacity-90" />
                {group.stories.length > 1 && (
                  <div className="absolute top-1 right-1 bg-black/50 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full">{group.stories.length}</div>
                )}
              </div>
              <span className="text-[10px] font-bold text-gray-700 mt-1.5 truncate w-20 text-center">{(typeof group.author?.name === 'string' && group.author.name.trim().split(/\s+/)[0]) || 'User'}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* CREATE POST PROMPT */}
        <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-6">
          <div className="flex gap-3 items-start">
            <img src={userAvatar} alt="User" className="w-10 h-10 rounded-full border border-gray-200 bg-blue-50 object-cover" />
            <button type="button" onClick={() => setShowPostEditor(true)} className="flex-1 min-h-[68px] bg-[#F4F7FE] rounded-xl p-4 text-left text-sm text-gray-500 hover:ring-2 hover:ring-[#00A3FF]/40 transition">Share your ideas, insights, and professional experiences...</button>
          </div>
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
            <button type="button" onClick={() => setShowPostEditor(true)} className="text-blue-500 hover:bg-blue-50 p-2 rounded-full flex items-center gap-2 text-xs font-bold transition"><ImageIcon size={18} /> Photo</button>
            <button type="button" onClick={() => setShowPostEditor(true)} className="bg-[#00A3FF] text-white px-6 py-2 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-blue-600 transition"><Send size={16} /> Create Post</button>
          </div>
        </motion.div>

        {/* POST EDITOR MODAL */}
        <AnimatePresence>
          {showPostEditor && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[150] bg-black/60 backdrop-blur-sm flex items-center justify-center p-0 sm:p-4" onMouseDown={(event) => { if (event.target === event.currentTarget && !isPosting) setShowPostEditor(false); }}>
              <motion.div initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20 }} className="bg-white w-full sm:max-w-2xl h-full sm:h-auto sm:max-h-[92vh] rounded-none sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden">
                <div className="p-4 border-b border-gray-100">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="text-lg font-bold text-gray-900">Create a post</h2>
                      <p className="text-xs text-gray-500 mt-1">Share your ideas, knowledge and experiences.</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={handleCreatePost}
                        disabled={isPosting || (!(editorRef.current?.innerText || '').trim() && !file)}
                        className="bg-[#00A3FF] hover:bg-blue-600 disabled:opacity-50 text-white px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 transition shadow-sm"
                      >
                        {isPosting ? 'Publishing...' : <><Send size={14} /> Post</>}
                      </button>
                      <button type="button" disabled={isPosting} onClick={() => setShowPostEditor(false)} className="p-2 rounded-full bg-gray-100 hover:bg-red-50 hover:text-red-500 transition disabled:opacity-50"><X size={20} /></button>
                    </div>
                  </div>
                </div>
                <div className="p-4 flex items-center gap-3">
                  <img src={userAvatar} alt="User" className="w-11 h-11 rounded-full border object-cover" />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-sm text-gray-900">{userName}</h3>
                    <select
                      value={postVisibility}
                      onChange={(e) => setPostVisibility(e.target.value)}
                      className="mt-1 bg-gray-50 border border-gray-200 rounded-lg px-2 py-1 text-[11px] font-semibold text-gray-700 outline-none focus:ring-2 focus:ring-[#00A3FF] cursor-pointer"
                    >
                      <option value="public">Public</option>
                      <option value="companions">Companions</option>
                      <option value="private">Private</option>
                    </select>
                  </div>
                  <label className="cursor-pointer flex items-center gap-1.5 text-blue-500 hover:bg-blue-50 px-3 py-2 rounded-full text-xs font-bold transition">
                    <ImageIcon size={16} /> Photo
                    <input type="file" className="hidden" accept="image/*" onChange={handlePostImageChange} />
                  </label>
                </div>
                <div className="px-3 py-2 border-y border-gray-100 bg-gray-50 flex flex-wrap items-center gap-1">
                  {[{ icon: Bold, command: 'bold', label: 'Bold' }, { icon: Italic, command: 'italic', label: 'Italic' }, { icon: Underline, command: 'underline', label: 'Underline' }, { icon: Heading2, command: 'formatBlock', value: 'H2', label: 'Heading' }, { icon: List, command: 'insertUnorderedList', label: 'Bulleted list' }, { icon: ListOrdered, command: 'insertOrderedList', label: 'Numbered list' }, { icon: Quote, command: 'formatBlock', value: 'BLOCKQUOTE', label: 'Quote' }].map((tool) => {
                    const ToolIcon = tool.icon;
                    return (<button key={tool.label} type="button" title={tool.label} onMouseDown={(event) => event.preventDefault()} onClick={() => formatText(tool.command, tool.value || null)} className="w-9 h-9 flex items-center justify-center rounded-lg text-gray-600 hover:bg-blue-100 hover:text-blue-600 transition"><ToolIcon size={17} /></button>);
                  })}
                  <button type="button" title="Insert link" onMouseDown={(event) => event.preventDefault()} onClick={insertPostLink} className="w-9 h-9 flex items-center justify-center rounded-lg text-gray-600 hover:bg-blue-100 hover:text-blue-600 transition"><LinkIcon size={17} /></button>
                </div>
                <div className="flex-1 min-h-0 overflow-y-auto p-4">
                  <div ref={editorRef} contentEditable suppressContentEditableWarning role="textbox" aria-label="Write your post" aria-multiline="true" onInput={(event) => setNewPostContent(event.currentTarget.innerHTML)} data-placeholder="Share your ideas, insights, and professional experiences..." className="post-editor min-h-[190px] outline-none text-sm text-gray-800 leading-relaxed break-words" />
                  {file && mediaPreview && (
                    <div className="relative mt-4 border border-gray-200 rounded-xl overflow-hidden bg-gray-50">
                      <button type="button" onClick={() => setFile(null)} aria-label="Remove photo" className="absolute top-2 right-2 z-10 bg-black/70 text-white p-2 rounded-full hover:bg-red-500 transition"><X size={16} /></button>
                      <img src={mediaPreview} alt="Selected post attachment preview" className="w-full max-h-[380px] object-contain" />
                      <div className="px-3 py-2 text-xs text-gray-500 truncate">{file.name}</div>
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* FEED */}
        {isFetchingPosts ? (
          <div className="flex justify-center py-10"><div className="w-8 h-8 border-4 border-[#00A3FF] border-t-transparent rounded-full animate-spin"></div></div>
        ) : posts.length === 0 ? (
          <div className="text-center py-10 bg-white rounded-2xl border border-gray-100 text-gray-500 font-medium text-sm">
            {activeTab === 'Following'
              ? 'No posts from your companions yet. Start following people to see their posts here.'
              : 'No public posts to show in this tab yet.'}
          </div>
        ) : (
          <div className="space-y-4">
            {posts.map((post, index) => {
              if (!isVisibleInDiscover(post)) return null;

              const isLiked = post.likes?.includes(user?.id);
              const isSaved = post.saves?.includes(user?.id);
              const vMeta = visibilityMeta[post.visibility || 'public'];
              const VIcon = vMeta.icon;

              return (
                <div key={post._id}>
                  <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden relative isolate">
                    <div className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate(`/profile/${post.author._id}`)}>
                        <img src={getUserAvatar(post.author)} alt="User" className="w-10 h-10 rounded-full border border-gray-200 object-cover" />
                        <div>
                          <h3 className="text-sm font-bold text-gray-900 flex items-center gap-1 hover:underline">{post.author.name} <CheckCircle2 size={14} className="text-[#00A3FF] fill-[#00A3FF]/20" /></h3>
                          <p className="text-[10px] text-gray-500 flex items-center gap-1 mt-0.5">
                            {new Date(post.createdAt).toLocaleDateString()} •{' '}
                            <VIcon size={10} className={vMeta.color} />
                            <span className={vMeta.color}>{vMeta.label}</span>
                          </p>
                        </div>
                      </div>
                      <button className="text-gray-400"><MoreHorizontal size={20} /></button>
                    </div>
                    <div className="px-4 pb-3">{renderContent(post)}</div>
                    {post.mediaUrl && post.mediaType === 'image' && (
                      <div className="w-full max-h-96 overflow-hidden bg-gray-100 cursor-pointer" onClick={() => openPostModal(post)}><img src={post.mediaUrl} alt="Post Media" className="w-full h-full max-h-96 object-cover hover:opacity-95 transition" /></div>
                    )}
                    {post.mediaUrl && post.mediaType === 'video' && (<div className="w-full max-h-96 overflow-hidden bg-black"><video src={post.mediaUrl} controls className="w-full h-full max-h-96" /></div>)}
                    <div className="px-4 py-2 flex items-center justify-between text-[10px] text-gray-500 border-b border-gray-100">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1"><span className="bg-[#00A3FF] text-white rounded-full w-4 h-4 flex items-center justify-center text-[8px]"><Heart size={10} className="fill-white" /></span><span className="ml-0.5 font-medium">{post.likes?.length || 0}</span></div>
                      </div>
                      <div className="flex gap-2 font-medium">
                        <button onClick={() => openPostModal(post, true)} className="hover:underline hover:text-[#00A3FF] transition">{post.comments?.length || 0} comments</button> • <span>{post.shares || 0} shares</span>
                      </div>
                    </div>
                    {activeCommentPost === post._id && (
                      <div className="px-4 py-3 bg-gray-50 border-b border-gray-100 flex gap-2">
                        <img src={userAvatar} className="w-8 h-8 rounded-full object-cover" alt="You" />
                        <input
                          type="text"
                          placeholder="Write a comment..."
                          value={commentText}
                          onChange={(e) => setCommentText(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              if (!isSubmittingComment) submitComment(post._id);
                            }
                          }}
                          disabled={isSubmittingComment}
                          className="flex-1 bg-white border border-gray-200 rounded-full px-4 text-xs outline-none focus:border-[#00A3FF] disabled:opacity-50"
                        />
                        <button onClick={() => submitComment(post._id)} disabled={isSubmittingComment || !commentText.trim()} className="text-[#00A3FF] font-bold text-xs px-2 disabled:opacity-50">
                          {isSubmittingComment ? 'Sending...' : 'Send'}
                        </button>
                      </div>
                    )}
                    {postActionErrors[post._id] && <p role="alert" className="px-4 pb-2 text-xs text-red-600">{postActionErrors[post._id]}</p>}
                    <div className="px-2 py-1 flex items-center justify-between">
                      <button onClick={() => handleLike(post._id)} disabled={isLiking[post._id]} className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-semibold rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed ${isLiked ? 'text-[#00A3FF] bg-blue-50' : 'text-gray-600 hover:bg-gray-50'}`}>{isLiked ? <Heart size={16} className="fill-[#00A3FF]" /> : <Heart size={16} />} {isLiking[post._id] ? 'Liking...' : 'Like'}</button>
                      <button onClick={() => setActiveCommentPost(activeCommentPost === post._id ? null : post._id)} className="flex-1 flex items-center justify-center gap-2 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-50 rounded-lg transition"><MessageCircle size={16} /> Comment</button>
                      <button onClick={() => handleShare(post._id, index)} className="flex-1 flex items-center justify-center gap-2 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-50 rounded-lg transition"><Share size={16} /> Share</button>
                      <button onClick={() => handleSave(post._id, index)} className={`px-3 py-2 transition ${isSaved ? 'text-[#00A3FF]' : 'text-gray-400 hover:text-gray-600'}`}><Bookmark size={16} className={isSaved ? 'fill-[#00A3FF]' : ''} /></button>
                    </div>
                  </motion.div>

                  {activeTab === 'Following' && (index + 1) % 10 === 0 && suggestions.length > 0 && (
                    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 my-6">
                      <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2"><UserPlus size={16} className="text-[#00A3FF]" /> Companion Suggestions</h3>
                      <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
                        {suggestions.map((s) => (
                          <div key={s._id} className="flex flex-col items-center min-w-[80px]">
                            <img src={getUserAvatar(s)} className="w-14 h-14 rounded-full bg-gray-100 border-2 border-white shadow-sm cursor-pointer hover:opacity-80 transition object-cover" onClick={() => navigate(`/profile/${s._id}`)} alt={s.name} />
                            <span className="text-[11px] font-bold text-gray-800 mt-1 truncate w-20 text-center">{(typeof s.name === 'string' && s.name.trim().split(/\s+/)[0]) || 'User'}</span>
                            <button onClick={() => handleFollowSuggestion(s._id)} className="text-[10px] font-bold text-[#00A3FF] bg-blue-50 px-4 py-1 rounded-full hover:bg-blue-100 transition mt-1">Follow</button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* STORY VIEWER */}
      <AnimatePresence>
        {activeStoryGroup && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black z-[100] flex flex-col">
            <div className="flex gap-1 p-2 absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/60 to-transparent">
              {activeStoryGroup.stories.map((_, i) => (<div key={i} className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden"><div className={`h-full bg-white transition-all duration-300 ${i === currentStoryIndex ? 'w-full' : i < currentStoryIndex ? 'w-full' : 'w-0'}`} /></div>))}
            </div>
            <div className="flex items-center justify-between p-4 pt-6 absolute top-0 left-0 right-0 z-10">
              <div className="flex items-center gap-3">
                <img src={getUserAvatar(activeStoryGroup.author)} className="w-10 h-10 rounded-full border border-white/50 object-cover" alt={activeStoryGroup.author.name} />
                <span className="text-white font-bold text-sm">{activeStoryGroup.author.name}</span>
              </div>
              <button onClick={() => setActiveStoryGroup(null)} className="text-white hover:bg-white/20 p-2 rounded-full transition"><X size={24} /></button>
            </div>
            <div className="flex-1 flex items-center justify-center relative px-4 md:px-20">
              {activeStoryGroup.stories[currentStoryIndex].mediaType === 'image' ? (<img src={activeStoryGroup.stories[currentStoryIndex].mediaUrl} className="max-h-[80vh] max-w-full object-contain rounded-xl shadow-2xl" alt="Story" />) : (<video src={activeStoryGroup.stories[currentStoryIndex].mediaUrl} autoPlay controls className="max-h-[80vh] max-w-full rounded-xl shadow-2xl" />)}
              {currentStoryIndex > 0 && (<button onClick={prevStory} className="absolute left-2 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 flex items-center justify-center bg-white/20 hover:bg-white/40 border border-white/30 text-white rounded-full transition backdrop-blur-md z-20 shadow-xl"><ChevronLeft size={32} /></button>)}
              <button onClick={nextStory} className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 flex items-center justify-center bg-white/20 hover:bg-white/40 border border-white/30 text-white rounded-full transition backdrop-blur-md z-20 shadow-xl"><ChevronRight size={32} /></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* POST IMAGE MODAL */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/95 z-[100] flex flex-col md:flex-row overflow-hidden backdrop-blur-sm">
            <button onClick={() => setSelectedPost(null)} className="absolute top-4 right-4 md:top-6 md:right-6 z-50 bg-white text-gray-900 hover:bg-red-500 hover:text-white px-5 py-2.5 rounded-full font-bold flex items-center gap-2 transition shadow-[0_0_20px_rgba(255,255,255,0.3)]"><Minimize2 size={18} /> <span className="hidden md:inline">Close</span></button>
            <div className="flex-1 flex items-center justify-center p-4 md:p-10 bg-black/50 h-[50vh] md:h-full relative">
              {selectedPost.mediaType === 'image' ? (<img src={selectedPost.mediaUrl} alt="Post" className="max-h-full max-w-full object-contain shadow-2xl rounded-lg" />) : (<video src={selectedPost.mediaUrl} controls className="max-h-full max-w-full shadow-2xl rounded-lg" />)}
            </div>
            <div className="w-full md:w-[450px] bg-white h-[50vh] md:h-full flex flex-col shadow-2xl">
              <div className="p-4 border-b border-gray-100 flex items-center gap-3">
                <img src={getUserAvatar(selectedPost.author)} className="w-10 h-10 rounded-full border border-gray-200 object-cover" alt={selectedPost.author.name} />
                <div><h3 className="text-sm font-bold text-gray-900 flex items-center gap-1">{selectedPost.author.name} <CheckCircle2 size={14} className="text-[#00A3FF]" /></h3><p className="text-[10px] text-gray-500">{new Date(selectedPost.createdAt).toLocaleDateString()}</p></div>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                <div className="pb-4 border-b border-gray-100">{renderContent(selectedPost, true)}</div>
                {selectedPost.comments?.length > 0 ? (selectedPost.comments.map((comment, i) => (<div key={i} className="flex gap-2">
                  <img src={getUserAvatar(comment.user || { name: 'User' })} className="w-8 h-8 rounded-full shrink-0 object-cover" alt={comment.user?.name || 'User'} />
                  <div className="bg-gray-50 p-2.5 rounded-xl rounded-tl-none flex-1"><span className="font-bold text-xs text-gray-900 block">{comment.user?.name || 'User'}</span><span className="text-sm text-gray-700">{comment.text}</span></div>
                </div>))) : (<p className="text-center text-gray-400 text-sm py-4">No comments yet.</p>)}
              </div>
              <div className="border-t border-gray-100 p-3 bg-gray-50">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex gap-4">
                    <button onClick={() => handleLike(selectedPost._id)} disabled={isLiking[selectedPost._id]} className={`flex items-center gap-1 text-sm font-bold transition disabled:opacity-50 ${selectedPost.likes?.includes(user.id) ? 'text-[#00A3FF]' : 'text-gray-600'}`}><Heart size={20} className={selectedPost.likes?.includes(user.id) ? 'fill-[#00A3FF]' : ''} /> {selectedPost.likes?.length || 0}</button>
                    <button className="flex items-center gap-1 text-sm font-bold text-gray-600"><MessageCircle size={20} /> {selectedPost.comments?.length || 0}</button>
                    <button onClick={() => handleShare(selectedPost._id, null, true)} className="flex items-center gap-1 text-sm font-bold text-gray-600"><Share size={20} /> {selectedPost.shares || 0}</button>
                  </div>
                  <button onClick={() => handleSave(selectedPost._id, null, true)} className={`transition ${selectedPost.saves?.includes(user.id) ? 'text-[#00A3FF]' : 'text-gray-400'}`}><Bookmark size={20} className={selectedPost.saves?.includes(user.id) ? 'fill-[#00A3FF]' : ''} /></button>
                </div>
                <div className="flex gap-2">
                  <input
                    ref={commentInputRef}
                    type="text"
                    placeholder="Add a comment..."
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        if (!isSubmittingComment) submitComment(selectedPost._id);
                      }
                    }}
                    disabled={isSubmittingComment}
                    className="flex-1 bg-white border border-gray-200 rounded-full px-4 py-2 text-sm outline-none focus:border-[#00A3FF] disabled:opacity-50"
                  />
                  <button onClick={() => submitComment(selectedPost._id)} disabled={isSubmittingComment || !commentText.trim()} className="text-[#00A3FF] font-bold px-2 disabled:opacity-50">
                    {isSubmittingComment ? 'Sending...' : 'Post'}
                  </button>
                </div>
                {postActionErrors[selectedPost._id] && <p role="alert" className="mt-2 text-xs text-red-600">{postActionErrors[selectedPost._id]}</p>}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`.post-editor:empty::before { content: attr(data-placeholder); color: #9CA3AF; pointer-events: none; } .post-editor h2, .post-rich-content h2 { font-size: 1.25rem; font-weight: 700; margin: 0.5rem 0; } .post-editor ul, .post-rich-content ul { list-style: disc; padding-left: 1.5rem; } .post-editor ol, .post-rich-content ol { list-style: decimal; padding-left: 1.5rem; } .post-editor blockquote, .post-rich-content blockquote { border-left: 4px solid #60A5FA; padding-left: 0.75rem; margin: 0.5rem 0; color: #4B5563; } .post-rich-content a { color: #0284C7; text-decoration: underline; }`}</style>

      {/* STORY UPLOAD MODAL — with image/video preview */}
      {showStoryModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl">
            <h2 className="text-lg font-bold mb-4">Upload Story</h2>
            <form onSubmit={handleStoryUpload} className="space-y-4">
              {!storyFile ? (
                <label className="cursor-pointer border-2 border-dashed border-gray-300 rounded-xl p-6 flex flex-col items-center justify-center hover:bg-gray-50 transition">
                  <Camera size={32} className="text-gray-400 mb-2" />
                  <span className="text-sm font-bold text-gray-600">Select Image or Video</span>
                  <span className="text-[10px] text-gray-400 mt-1">Max 50MB for video</span>
                  <input type="file" className="hidden" accept="image/*,video/*" onChange={handleStoryFileChange} />
                </label>
              ) : (
                <div className="space-y-3">
                  {/* Preview area */}
                  <div className="relative rounded-xl overflow-hidden bg-gray-900 flex items-center justify-center min-h-[200px]">
                    {storyFileType === 'image' && storyPreview && (
                      <img src={storyPreview} alt="Story preview" className="max-h-[300px] w-full object-contain" />
                    )}
                    {storyFileType === 'video' && storyPreview && (
                      <video src={storyPreview} controls className="max-h-[300px] w-full object-contain" />
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        if (storyPreview) URL.revokeObjectURL(storyPreview);
                        setStoryFile(null);
                        setStoryPreview(null);
                        setStoryFileType(null);
                      }}
                      className="absolute top-2 right-2 bg-black/70 text-white p-2 rounded-full hover:bg-red-500 transition"
                      aria-label="Remove selected file"
                    >
                      <X size={16} />
                    </button>
                    <div className="absolute bottom-2 left-2 bg-black/60 text-white text-[10px] px-2 py-1 rounded-full font-bold">
                      {storyFileType === 'image' ? '🖼️ Image' : '🎥 Video'}
                    </div>
                  </div>

                  <div className="text-xs text-gray-500 truncate">
                    <span className="font-bold text-gray-700">Selected:</span> {storyFile.name}
                  </div>

                  <label className="cursor-pointer flex items-center justify-center gap-2 text-sm font-bold text-[#00A3FF] bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-xl transition">
                    <Camera size={16} /> Change file
                    <input type="file" className="hidden" accept="image/*,video/*" onChange={handleStoryFileChange} />
                  </label>
                </div>
              )}

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={resetStoryModal}
                  className="flex-1 py-2 text-sm font-bold text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploadingStory || !storyFile}
                  className="flex-1 py-2 text-sm font-bold text-white bg-[#00A3FF] rounded-lg disabled:opacity-50 hover:bg-blue-600 transition"
                >
                  {uploadingStory ? 'Uploading...' : 'Post Story'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}