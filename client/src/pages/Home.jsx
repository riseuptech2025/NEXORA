import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Briefcase, Store, Bot, Building2, Wallet, GraduationCap,
  MapPin, Clock, ChevronRight, Flame, Bell, Search,
  Users, FileText, Bookmark, Sparkles, ArrowUpRight, Plus,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};
const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const token = localStorage.getItem('nexora_token');
  const userId = user?.id || user?._id;
  const firstName = user?.name?.split(' ')[0] || 'there';

  // Live data
  const [recentJobs, setRecentJobs] = useState([]);
  const [recentPosts, setRecentPosts] = useState([]);
  const [applications, setApplications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [profileData, setProfileData] = useState(null);
  const [myPostCount, setMyPostCount] = useState(0);
  const [loadError, setLoadError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    const load = async () => {
      setLoading(true);

      const results = await Promise.allSettled([
        api.getAllJobs(token),
        api.getPosts(token, 'foryou'),
        api.getMyApplications(token),
        api.getNotifications(token),
        userId ? api.getUserById(userId, token) : Promise.resolve(null),
        userId ? api.getUserPosts(userId, token) : Promise.resolve(null),
      ]);

      const [jobsRes, postsRes, appsRes, notifRes, profileRes, myPostsRes] = results;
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
        const list = Array.isArray(notifRes.value) ? notifRes.value : [];
        setUnreadCount(list.filter((n) => !n.isRead).length);
      } else {
        failedRequests.push('notifications');
      }
      if (profileRes.status === 'fulfilled' && profileRes.value?.user) {
        setProfileData(profileRes.value.user);
      } else if (profileRes.status === 'rejected') {
        failedRequests.push('profile');
      }
      if (myPostsRes.status === 'fulfilled' && Array.isArray(myPostsRes.value)) {
        setMyPostCount(myPostsRes.value.length);
      } else if (myPostsRes.status === 'rejected') {
        failedRequests.push('post count');
      }

      setLoadError(failedRequests.length
        ? `Some dashboard data couldn't be loaded: ${failedRequests.join(', ')}.`
        : '');
      setLoading(false);
    };

    load();
  }, [token, userId]);

  // Activity stats
  const stats = useMemo(() => ({
    followers: profileData?.followers?.length ?? user?.followers?.length ?? 0,
    following: profileData?.following?.length ?? user?.following?.length ?? 0,
    posts: myPostCount,
    applications: applications.length,
    coins: profileData?.coins ?? user?.coins ?? 0,
  }), [profileData, user, myPostCount, applications]);

  // Only real, working feature tiles
  const tiles = [
    {
      icon: Briefcase, title: 'Jobs & Work', sub: 'Find opportunities',
      color: 'text-[#0055FF]', bg: 'bg-[#E6F0FF]', onClick: () => navigate('/work'),
    },
    {
      icon: Building2, title: 'Business', sub: 'Manage your company',
      color: 'text-[#0055FF]', bg: 'bg-[#E6F0FF]', onClick: () => navigate('/business'),
    },
    {
      icon: Bot, title: 'Rise AI', sub: 'Ask anything',
      color: 'text-[#0055FF]', bg: 'bg-[#E6F0FF]', onClick: () => navigate('/roshy-ai'),
    },
    {
      icon: Wallet, title: 'Riseup-Pay', sub: 'Coins & rewards',
      color: 'text-[#0055FF]', bg: 'bg-[#E6F0FF]', onClick: () => navigate('/wallet'),
    },
  ];

  return (
    <div className="w-full">
      <main className="px-4 lg:px-8 py-6 max-w-7xl mx-auto pb-8">

        {/* TOP BAR — greeting + wallet + notifications + search */}
        <div className="flex items-center justify-between gap-3 mb-6">
          <div className="min-w-0">
            <h1 className="text-xl lg:text-2xl font-bold text-gray-900 truncate">
              Hi, {firstName} 👋
            </h1>
            <p className="text-gray-500 text-xs lg:text-sm mt-0.5 truncate">
              Here's your command center.
            </p>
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
              {stats.coins} NXC
            </button>
          </div>
        </div>

        <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="space-y-6 lg:space-y-8">

          {loadError && (
            <motion.p variants={fadeInUp} role="status" className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">
              {loadError}
            </motion.p>
          )}

          {/* Feature tiles — only working features */}
          <motion.div variants={fadeInUp} className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
            {tiles.map((item) => (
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

          {/* Activity strip */}
          <motion.div variants={fadeInUp} className="grid grid-cols-2 sm:grid-cols-4 gap-2 lg:gap-4">
            {[
              { icon: Users, label: 'Followers', value: stats.followers, onClick: () => navigate('/network') },
              { icon: Users, label: 'Following', value: stats.following, onClick: () => navigate('/network') },
              { icon: FileText, label: 'Posts', value: stats.posts, onClick: () => navigate('/profile?tab=posts') },
              { icon: FileText, label: 'Applications', value: stats.applications, onClick: () => navigate('/profile?tab=applied') },
            ].map((item) => (
              <button
                key={item.label}
                onClick={item.onClick}
                className="bg-white rounded-2xl p-3 lg:p-4 border border-gray-100 shadow-sm hover:shadow-md transition text-left"
              >
                <item.icon size={16} className="text-[#00A3FF] mb-1.5" />
                <p className="text-base lg:text-xl font-bold text-gray-900 leading-none">
                  {item.value}
                </p>
                <p className="text-[10px] lg:text-xs text-gray-500 font-medium mt-1">{item.label}</p>
              </button>
            ))}
          </motion.div>

          {/* Two-column: recommended jobs + recent feed */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">

            {/* LEFT — Recommended jobs */}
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

              {/* Recent feed from network */}
              <motion.div variants={fadeInUp}>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg lg:text-xl font-bold text-gray-900 flex items-center gap-2">
                    <Sparkles size={20} className="text-[#00A3FF]" />
                    In Your Feed
                  </h2>
                  <button
                    onClick={() => navigate('/home')}
                    className="text-[#00A3FF] text-xs lg:text-sm font-semibold flex items-center gap-0.5 hover:underline"
                  >
                    See more <ArrowUpRight size={14} />
                  </button>
                </div>

                {loading ? (
                  <div className="space-y-3">
                    {[1, 2].map((i) => (
                      <div key={i} className="h-24 bg-gray-100 rounded-2xl animate-pulse" />
                    ))}
                  </div>
                ) : recentPosts.length === 0 ? (
                  <div className="text-center py-10 bg-white rounded-2xl border border-gray-100">
                    <Sparkles size={28} className="text-gray-300 mx-auto mb-2" />
                    <p className="text-gray-400 text-sm">Your feed is quiet. Follow people to see posts.</p>
                    <button
                      onClick={() => navigate('/discover')}
                      className="mt-3 text-[#00A3FF] text-sm font-semibold hover:underline"
                    >
                      Discover people
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {recentPosts.map((post) => (
                      <div
                        key={post._id}
                        className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm"
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden">
                            {post.author?.profileImageUrl
                              ? <img src={post.author.profileImageUrl} className="w-full h-full object-cover" />
                              : <span className="text-xs font-bold text-gray-500">
                                  {post.author?.name?.[0] || '?'}
                                </span>}
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-gray-900 truncate">{post.author?.name}</p>
                            <p className="text-[10px] text-gray-400 truncate">{post.author?.occupation}</p>
                          </div>
                        </div>
                        <p className="text-sm text-gray-700 line-clamp-3">{post.content}</p>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            </div>

            {/* RIGHT — Applications + quick links */}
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
                <h3 className="font-bold text-sm mb-1">Ask Rise AI</h3>
                <p className="text-[11px] text-blue-200 leading-relaxed mb-3">
                  Need help writing a resume, preparing for interviews, or exploring ideas?
                </p>
                <button
                  onClick={() => navigate('/roshy-ai')}
                  className="w-full bg-white text-[#031A4A] font-bold text-xs py-2 rounded-lg hover:bg-gray-100 transition"
                >
                  Open Rise AI
                </button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}