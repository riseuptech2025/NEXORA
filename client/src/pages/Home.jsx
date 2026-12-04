import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Briefcase, Store, Bot, Building2, Wallet, GraduationCap,
  MapPin, Clock, ChevronRight, Flame, Bell, Search,
  Users, FileText, Sparkles, ArrowRight, ArrowUpRight, Plus,
  Smartphone, Download, MessageSquare, Heart, Sun,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import RichTextContent from '../components/RichTextContent';

const APP_DOWNLOAD_URL = 'https://github.com/ramanand00/Nexora-Android/releases/download/v1.0.1/nexora.1.apk';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};
const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

/* Track the lg breakpoint (1024px) so we render exactly one layout */
function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : false
  );
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const handler = (e) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);
  return isDesktop;
}

export default function Home() {
  const { user, token: authToken, isGuest } = useAuth();
  const navigate = useNavigate();
  const token = authToken;
  const userId = user?.id || user?._id;
  const firstName = user?.name?.split(' ')[0] || 'there';
  const isDesktop = useIsDesktop();

  // Live data
  const [recentJobs, setRecentJobs] = useState([]);
  const [recentPosts, setRecentPosts] = useState([]);
  const [applications, setApplications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [profileData, setProfileData] = useState(null);
  const [loadError, setLoadError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);

      const results = await Promise.allSettled([
        api.getAllJobs(token),
        api.getPosts(token, 'foryou'),
        token ? api.getMyApplications(token) : Promise.resolve([]),
        token ? api.getNotifications(token) : Promise.resolve([]),
        token && userId ? api.getUserById(userId, token) : Promise.resolve(null),
      ]);

      const [jobsRes, postsRes, appsRes, notifRes, profileRes] = results;
      const failedRequests = [];

      if (jobsRes.status === 'fulfilled') {
        setRecentJobs(Array.isArray(jobsRes.value) ? jobsRes.value.slice(0, 3) : []);
      } else {
        failedRequests.push('jobs');
      }
      if (postsRes.status === 'fulfilled') {
        setRecentPosts(Array.isArray(postsRes.value) ? postsRes.value.slice(0, 4) : []);
      } else {
        failedRequests.push('feed');
      }
      if (appsRes.status === 'fulfilled') {
        setApplications(Array.isArray(appsRes.value) ? appsRes.value : []);
      } else {
        failedRequests.push('applications');
      }
      if (notifRes.status === 'fulfilled') {
        const list = Array.isArray(notifRes.value)
          ? notifRes.value
          : Array.isArray(notifRes.value?.all)
            ? notifRes.value.all
            : [];
        setUnreadCount(list.filter((n) => !n.isRead).length);
      } else {
        failedRequests.push('notifications');
      }
      if (profileRes.status === 'fulfilled' && profileRes.value?.user) {
        setProfileData(profileRes.value.user);
      } else if (profileRes.status === 'rejected') {
        failedRequests.push('profile');
      }

      setLoadError(failedRequests.length
        ? `Some dashboard data couldn't be loaded: ${failedRequests.join(', ')}.`
        : '');
      setLoading(false);
    };

    load();
  }, [token, userId]);

  const coins = profileData?.coins ?? user?.coins ?? 0;

  // Profile completeness (used by desktop hero)
  const profileComplete = useMemo(() => {
    const p = profileData || user;
    if (!p) return 0;
    const fields = ['name', 'email', 'gender', 'dob', 'address', 'occupation', 'education', 'skills', 'bio', 'profileImageUrl'];
    const filled = fields.filter(f => p[f] && (Array.isArray(p[f]) ? p[f].length > 0 : String(p[f]).trim() !== '')).length;
    return Math.round((filled / fields.length) * 100);
  }, [profileData, user]);

  const currentFollowers = profileData?.followers?.length || user?.followers?.length || 0;

  /* ---------------- MOBILE LAYOUT ---------------- */
  const mobileTiles = [
    { icon: Briefcase, title: 'Jobs & Work', sub: 'Find opportunities', color: 'text-[#0055FF]', bg: 'bg-[#E6F0FF]', onClick: () => navigate('/work') },
    { icon: Building2, title: 'Business', sub: 'Manage your company', color: 'text-[#0055FF]', bg: 'bg-[#E6F0FF]', onClick: () => navigate('/business') },
    { icon: Bot, title: 'Nexon AI', sub: 'Ask anything', color: 'text-[#0055FF]', bg: 'bg-[#E6F0FF]', onClick: () => navigate('/nexon-ai') },
    { icon: Wallet, title: 'Riseup-Pay', sub: 'Coins & rewards', color: 'text-[#0055FF]', bg: 'bg-[#E6F0FF]', onClick: () => navigate('/wallet') },
  ];

  const MobileView = (
    <main className="px-4 lg:px-8 py-6 max-w-7xl mx-auto pb-8">

      {/* TOP BAR — avatar + greeting + wallet + notifications + search */}
      <div className="flex items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-2 min-w-0">
          <img
            src={profileData?.profileImageUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${firstName}`}
            alt="Profile"
            onClick={() => navigate('/profile')}
            className="w-10 h-10 rounded-full border border-[#00A3FF] shrink-0 cursor-pointer"
          />
          <div className="min-w-0">
            <h1 className="text-xl lg:text-2xl font-bold text-gray-900 truncate">
              Hi, {firstName} 👋
            </h1>
            <p className="text-gray-500 text-xs lg:text-sm mt-0.5 truncate">
              Here's your command center.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => navigate('/discover')}
            className="p-2 rounded-xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition"
            title="Search"
          >
            <Search size={16} className="text-gray-600" />
          </button>

          <button
            onClick={() => navigate('/discover')}
            className="flex items-center gap-1.5 p-2 lg:px-3 rounded-xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition text-xs font-semibold text-gray-700"
            title="Create a post"
          >
            <Plus size={16} className="text-[#00A3FF]" />
            <span className="hidden sm:inline">Create post</span>
          </button>

          <button
            onClick={() => navigate('/notifications')}
            className="relative p-2 rounded-xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition"
            title="Notifications"
          >
            <Bell size={16} className="text-gray-600" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[16px] h-[16px] px-1 rounded-full bg-red-500 text-white text-[9px] font-bold flex items-center justify-center">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>

          <button
            onClick={() => navigate('/wallet')}
            className="flex items-center gap-1.5 bg-[#031A4A] text-white px-3 py-2 rounded-xl text-xs lg:text-sm font-semibold hover:bg-[#003B99] transition shadow-md"
          >
            <Wallet size={14} className="text-[#00A3FF]" />
            {coins} NXC
          </button>
        </div>
      </div>

      <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="space-y-6 lg:space-y-8">

        {isGuest && (
          <motion.div variants={fadeInUp} className="rounded-2xl bg-gradient-to-r from-[#031A4A] to-[#0055FF] px-4 py-3 text-white flex items-center justify-between gap-3 shadow-lg">
            <p className="text-sm font-medium">You are previewing Nexora as a guest.</p>
            <button type="button" onClick={() => navigate('/login', { state: { from: '/home' } })} className="shrink-0 rounded-lg bg-white px-3 py-2 text-xs font-bold text-[#031A4A]">
              Log In
            </button>
          </motion.div>
        )}

        {loadError && (
          <motion.p variants={fadeInUp} role="status" className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">
            {loadError}
          </motion.p>
        )}

        {/* Feature tiles */}
        <motion.div variants={fadeInUp} className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
          {mobileTiles.map((item) => (
            <button
              key={item.title}
              onClick={item.onClick}
              className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-lg transition border border-gray-100 text-left"
            >
              <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center mb-3`}>
                <item.icon size={18} className={item.color} />
              </div>
              <h3 className="font-bold text-sm text-gray-900 leading-tight">{item.title}</h3>
              <p className="text-[11px] text-gray-500 mt-1 leading-tight">{item.sub}</p>
            </button>
          ))}
        </motion.div>

        {/* Two-column: recommended jobs + right sidebar (Feed section removed) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">

          {/* LEFT — Recommended jobs only */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div variants={fadeInUp}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg lg:text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Flame size={20} className="text-red-500 fill-red-500" />
                  Recommended Jobs
                </h2>
                <button
                  onClick={() => navigate('/work')}
                  className="text-[#00A3FF] text-xs lg:text-sm font-semibold flex items-center gap-0.5 hover:underline"
                >
                  View All <ChevronRight size={16} />
                </button>
              </div>

              {loading ? (
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-20 bg-gray-100 rounded-2xl animate-pulse" />
                  ))}
                </div>
              ) : recentJobs.length === 0 ? (
                <div className="text-center py-10 bg-white rounded-2xl border border-gray-100">
                  <Briefcase size={28} className="text-gray-300 mx-auto mb-2" />
                  <p className="text-gray-400 text-sm">No jobs posted yet.</p>
                  <button
                    onClick={() => navigate('/work')}
                    className="mt-3 text-[#00A3FF] text-sm font-semibold hover:underline"
                  >
                    Browse jobs
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {recentJobs.map((job) => (
                    <button
                      key={job._id}
                      onClick={() => navigate(`/work/job/${job._id}`)}
                      className="w-full text-left bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition flex gap-3 items-center"
                    >
                      <div className="w-12 h-12 rounded-xl bg-white border border-gray-200 flex items-center justify-center shrink-0 overflow-hidden">
                        {job.business?.logoUrl
                          ? <img src={job.business.logoUrl} className="w-full h-full object-cover" />
                          : <Building2 size={22} className="text-gray-400" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="inline-block bg-[#E6F0FF] text-[#0055FF] text-[10px] font-bold px-2 py-0.5 rounded-md mb-1">
                          {job.type}
                        </span>
                        <h3 className="font-bold text-sm text-gray-900 leading-tight truncate">{job.title}</h3>
                        <p className="text-xs text-gray-500 truncate">
                          {job.business?.brandName || job.business?.legalName}
                        </p>
                        <div className="flex items-center gap-3 mt-1 text-[10px] text-gray-400 font-medium">
                          <span className="flex items-center gap-1"><MapPin size={11} /> {job.location}</span>
                          <span className="flex items-center gap-1"><Clock size={11} /> {job.workType}</span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          </div>

          {/* RIGHT — Applications + Nexon AI + App download */}
          <div className="space-y-6">
            <motion.div variants={fadeInUp} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
              <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                <FileText size={16} className="text-[#00A3FF]" />
                Your Applications
              </h3>

              {loading ? (
                <div className="space-y-2">
                  {[1, 2].map((i) => (
                    <div key={i} className="h-10 bg-gray-100 rounded-xl animate-pulse" />
                  ))}
                </div>
              ) : applications.length === 0 ? (
                <p className="text-xs text-gray-400 italic py-2">
                  You haven't applied to any jobs yet.
                </p>
              ) : (
                <div className="space-y-2">
                  {applications.slice(0, 4).map((app) => (
                    <button
                      key={app._id}
                      onClick={() => navigate(`/work/job/${app.job?._id}`)}
                      className="w-full text-left flex items-center gap-2 p-2 rounded-xl hover:bg-gray-50 transition"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-gray-900 truncate">{app.job?.title}</p>
                        <p className="text-[10px] text-gray-500 truncate">
                          {app.job?.business?.brandName}
                        </p>
                      </div>
                      <span className={`shrink-0 px-2 py-0.5 rounded-full text-[9px] font-bold ${
                        app.status === 'Accepted' ? 'bg-green-50 text-green-700' :
                        app.status === 'Rejected' ? 'bg-red-50 text-red-700' :
                        'bg-amber-50 text-amber-700'
                      }`}>
                        {app.status}
                      </span>
                    </button>
                  ))}
                  <button
                    onClick={() => navigate('/profile?tab=applied')}
                    className="w-full text-center text-[#00A3FF] text-xs font-semibold mt-2 hover:underline"
                  >
                    View all
                  </button>
                </div>
              )}
            </motion.div>

            <motion.div variants={fadeInUp} className="bg-gradient-to-br from-[#031A4A] to-[#003B99] rounded-2xl p-5 text-white">
              <Bot size={22} className="text-[#00A3FF] mb-2" />
              <h3 className="font-bold text-sm mb-1">Ask Nexon AI</h3>
              <p className="text-[11px] text-blue-200 leading-relaxed mb-3">
                Need help writing a resume, preparing for interviews, or exploring ideas?
              </p>
              <button
                onClick={() => navigate('/nexon-ai')}
                className="w-full bg-white text-[#031A4A] font-bold text-xs py-2 rounded-lg hover:bg-gray-100 transition"
              >
                Open Nexon AI
              </button>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="hidden lg:block bg-white rounded-2xl p-5 border border-gray-100 shadow-sm"
            >
              <div className="w-10 h-10 rounded-xl bg-[#E6F0FF] flex items-center justify-center mb-3">
                <Smartphone size={18} className="text-[#0055FF]" />
              </div>
              <h3 className="font-bold text-sm text-gray-900 mb-1">Get the Nexora App</h3>
              <p className="text-[11px] text-gray-500 leading-relaxed mb-3">
                Install the Android app directly on your phone for a faster experience.
              </p>
              <a
                href={APP_DOWNLOAD_URL}
                download
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-1.5 bg-[#031A4A] text-white font-bold text-xs py-2 rounded-lg hover:bg-[#003B99] transition"
              >
                <Download size={14} className="text-[#00A3FF]" />
                Download APK
              </a>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </main>
  );

  /* ---------------- DESKTOP LAYOUT (unchanged) ---------------- */
  const desktopQuickActions = [
    { title: 'Riseup Pay', icon: Users, path: '/wallet', color: 'from-blue-600 to-cyan-500' },
    { title: 'Jobs & Internships', icon: Briefcase, path: '/work', color: 'from-purple-600 to-fuchsia-500' },
    { title: 'Business', icon: Building2, path: '/business', color: 'from-violet-700 to-purple-500' },
  ];

  const DesktopView = (
    <main className="px-4 lg:px-8 py-6 max-w-7xl mx-auto pb-12">

      {/* TOP BAR */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search on Nexora..."
            onClick={() => navigate('/discover')}
            readOnly
            className="w-full bg-gray-50 border border-gray-200 rounded-full pl-11 pr-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:border-[#00A3FF] cursor-pointer hover:bg-gray-100 transition"
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto justify-end">
          <button className="p-2.5 rounded-full bg-gray-50 border border-gray-200 text-gray-600 hover:text-gray-900 transition">
            <Sun size={18} />
          </button>
          <button
            onClick={() => navigate('/notifications')}
            className="relative p-2.5 rounded-full bg-gray-50 border border-gray-200 text-gray-600 hover:text-gray-900 transition"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 rounded-full text-[9px] font-bold flex items-center justify-center border-2 border-white text-white">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>
          <div
            onClick={() => navigate('/profile')}
            className="flex items-center gap-3 cursor-pointer pl-2"
          >
            <img
              src={profileData?.profileImageUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${firstName}`}
              alt="Profile"
              className="w-9 h-9 rounded-full border border-[#00A3FF]"
            />
            <div className="hidden md:block text-left">
              <p className="text-sm font-bold text-gray-900 leading-tight">{user?.name}</p>
              <p className="text-[10px] text-gray-500">Creator</p>
            </div>
          </div>
        </div>
      </div>

      {loadError && (
        <p role="status" className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800 mb-6">
          {loadError}
        </p>
      )}

      {/* HERO BANNER */}
      <motion.div
        initial="hidden" animate="visible" variants={fadeInUp}
        className="relative rounded-3xl bg-gradient-to-r from-[#031A4A] via-[#061B50] to-[#003B99] p-8 md:p-12 overflow-hidden mb-8 border border-white/5 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#00A3FF]/20 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 md:w-1/2">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-3 leading-tight text-white">
            Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00A3FF] to-blue-400">Nexora!</span>
          </h1>
          <p className="text-lg md:text-xl font-semibold mb-2 text-white">One Platform. Endless Possibilities.</p>
          <p className="text-sm text-gray-300 mb-8 max-w-md">
            Connect with people, discover opportunities, and build a better future.
          </p>
          <button
            onClick={() => navigate('/discover')}
            className="bg-gradient-to-r from-blue-600 to-[#00A3FF] text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg shadow-blue-500/30 hover:scale-105 transition flex items-center gap-2"
          >
            Explore Now <ArrowRight size={16} />
          </button>
        </div>

        {/* Activity Card */}
        <div className="relative z-10 w-full md:w-[320px] bg-white/90 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-gray-900">
          <h3 className="text-sm font-bold mb-4 flex items-center justify-between">
            Your Nexora Activity
            <span className="text-[10px] text-green-600 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> Live
            </span>
          </h3>

          <div className="flex flex-col items-center mb-6">
            <div className="relative w-32 h-16 overflow-hidden mb-2">
              <div className="absolute top-0 left-0 w-32 h-32 rounded-full border-[10px] border-gray-200"></div>
              <div
                className="absolute top-0 left-0 w-32 h-32 rounded-full border-[10px] border-[#00A3FF]"
                style={{ clipPath: `polygon(0 0, 100% 0, 100% 100%, 0 100%)`, transform: `rotate(${45 + (profileComplete * 1.8)}deg)`, transition: 'transform 1s ease-out' }}
              ></div>
            </div>
            <h2 className="text-3xl font-bold">{profileComplete}%</h2>
            <p className="text-xs text-gray-600">Profile Complete</p>
          </div>

          <div className="flex justify-between items-center text-center border-t border-gray-200 pt-4">
            <div>
              <p className="font-bold text-lg">{currentFollowers}</p>
              <p className="text-[10px] text-gray-600">Followers</p>
            </div>
            <div>
              <p className="font-bold text-lg">{recentPosts.length}</p>
              <p className="text-[10px] text-gray-600">Posts</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 3 QUICK ACTION PILLS */}
      <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
        {desktopQuickActions.map((action, i) => (
          <motion.button
            key={i}
            variants={fadeInUp}
            onClick={() => navigate(action.path)}
            className={`bg-gradient-to-br ${action.color} p-4 rounded-xl flex items-center justify-between text-white shadow-lg hover:-translate-y-1 transition-all`}
          >
            <div className="flex items-center gap-3">
              <action.icon size={20} className="bg-white/20 p-1.5 rounded-lg" />
              <span className="text-xs font-bold text-left leading-tight">{action.title}</span>
            </div>
            <ArrowRight size={16} className="opacity-70" />
          </motion.button>
        ))}
      </motion.div>

      {/* THREE COLUMN LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* COLUMN 1: Trending Posts */}
        <motion.div variants={fadeInUp} className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold flex items-center gap-2"><Flame size={18} className="text-orange-500" /> Trending Posts</h2>
            <button onClick={() => navigate('/home')} className="text-[#00A3FF] text-xs font-semibold hover:underline">See All →</button>
          </div>
          {recentPosts.length === 0 ? (
            <p className="text-sm text-gray-500 italic py-4">No posts yet. Start following people!</p>
          ) : (
            recentPosts.slice(0, 2).map(post => (
              <div key={post._id} className="mb-4 bg-gray-50 rounded-xl p-4 border border-gray-200">
                <div className="flex items-center gap-2 mb-2">
                  <img src={post.author?.profileImageUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${post.author?.name}`} className="w-8 h-8 rounded-full bg-gray-200" />
                  <div>
                    <p className="text-xs font-bold">{post.author?.name} {post.author?.isVerified && '✓'}</p>
                    <p className="text-[9px] text-gray-500">{new Date(post.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
                <RichTextContent html={post.content} className="text-xs text-gray-600 line-clamp-3 mb-2" />
                {post.mediaUrl && <img src={post.mediaUrl} className="w-full h-32 object-cover rounded-lg mb-2" />}
                <div className="flex items-center gap-4 text-[10px] text-gray-500 border-t border-gray-200 pt-2">
                  <span className="flex items-center gap-1"><Heart size={12} /> {post.likes?.length || 0}</span>
                  <span className="flex items-center gap-1"><MessageSquare size={12} /> {post.comments?.length || 0}</span>
                </div>
              </div>
            ))
          )}
        </motion.div>

        {/* COLUMN 2: Top Opportunities */}
        <motion.div variants={fadeInUp} className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold flex items-center gap-2"><Briefcase size={18} className="text-purple-400" /> Top Opportunities</h2>
            <button onClick={() => navigate('/work')} className="text-[#00A3FF] text-xs font-semibold hover:underline">See All →</button>
          </div>
          {recentJobs.length === 0 ? (
            <p className="text-sm text-gray-500 italic py-4">No jobs posted yet.</p>
          ) : (
            recentJobs.map(job => (
              <div key={job._id} className="mb-3 flex items-center gap-3 bg-gray-50 p-3 rounded-xl border border-gray-200 hover:border-[#00A3FF]/50 transition cursor-pointer" onClick={() => navigate(`/work/job/${job._id}`)}>
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center shrink-0">
                  {job.business?.logoUrl ? <img src={job.business.logoUrl} className="w-full h-full object-cover rounded-lg" /> : <Building2 size={18} className="text-gray-400" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold truncate">{job.title}</p>
                  <p className="text-[10px] text-gray-500 truncate">{job.business?.brandName || job.business?.legalName}</p>
                  <div className="flex gap-2 mt-1 text-[9px] text-gray-500">
                    <span className="flex items-center gap-1"><MapPin size={10} /> {job.workType}</span>
                  </div>
                </div>
                <button className="bg-blue-600 text-white text-[10px] px-3 py-1.5 rounded-lg font-bold hover:bg-blue-500">Apply</button>
              </div>
            ))
          )}
        </motion.div>

        {/* COLUMN 3: Right Sidebar */}
        <motion.div variants={fadeInUp} className="space-y-6">
          <div className="bg-gradient-to-br from-[#031A4A] to-[#0055FF] rounded-2xl p-6 border border-white/10 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-xl -mr-5 -mt-5" />
            <Bot size={28} className="text-white mb-3" />
            <h3 className="font-bold text-lg mb-2 text-white">Nexon AI Assistant</h3>
            <p className="text-xs text-blue-100 mb-4 leading-relaxed">
              Need help writing a resume, preparing for interviews, or exploring ideas? Ask Nexon AI anything.
            </p>
            <button
              onClick={() => navigate('/nexon-ai')}
              className="w-full bg-white text-[#031A4A] font-bold text-sm py-2.5 rounded-xl hover:bg-gray-100 transition flex justify-center items-center gap-2"
            >
              <Sparkles size={16} /> Open Nexon AI
            </button>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center mb-3">
              <Smartphone size={20} className="text-[#00A3FF]" />
            </div>
            <h3 className="font-bold text-sm mb-1">Get the Nexora App</h3>
            <p className="text-[11px] text-gray-600 leading-relaxed mb-3">
              Install the Android app directly on your phone for a faster experience.
            </p>
            <a
              href={APP_DOWNLOAD_URL}
              download
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-1.5 bg-[#00A3FF] text-white font-bold text-xs py-2 rounded-lg hover:bg-blue-600 transition"
            >
              <Download size={14} />
              Download APK
            </a>
          </div>
        </motion.div>
      </div>
    </main>
  );

  return (
    <div className="w-full min-h-screen bg-white text-gray-900">
      {isDesktop ? DesktopView : MobileView}
    </div>
  );
}