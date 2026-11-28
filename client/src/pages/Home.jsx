import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Bell, ScanLine, Search, SlidersHorizontal, GraduationCap, Briefcase,
  Store, Bot, Building2, Wallet, Code2, MapPin, Clock, Bookmark,
  ChevronRight, Crown, Flame, Sparkles, Settings, ArrowRight, Users
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api'; // <-- Import API

const fadeInUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } } };
const staggerContainer = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.08 } } };

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const token = localStorage.getItem('nexora_token');
  const userName = user?.name ? user.name.split(' ')[0] : 'User';

  const [recentJobs, setRecentJobs] = useState([]);

  // Fetch real recent jobs for the "Recommended" section
  useEffect(() => {
    if (token) {
      api.getAllJobs(token)
        .then(data => setRecentJobs(data.slice(0, 3))) // Show top 3
        .catch(console.error);
    }
  }, [token]);

  return (
    <div className="w-full">
      {/* ... HEADER (keep your existing header) ... */}
      
      <main className="px-4 lg:px-8 py-6 max-w-7xl mx-auto pb-8">
        <div className="hidden lg:flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-500 text-sm mt-1">Here is what's happening today.</p>
          </div>
          <button onClick={() => navigate('/wallet')} className="flex items-center gap-1.5 bg-[#031A4A] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#003B99] transition shadow-md">
            <Wallet size={16} className="text-[#00A3FF]" /> {user?.coins || 0} NXC
          </button>
        </div>

        <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="space-y-6 lg:space-y-8">
          
          {/* 6 Grid Feature Cards (Updated with Real Links) */}
          <motion.div variants={fadeInUp} className="grid grid-cols-3 lg:grid-cols-6 gap-3 lg:gap-4">
            {[
              { icon: GraduationCap, title: 'Learn', sub: 'Courses & Skills', color: 'text-[#0055FF]', bg: 'bg-[#E6F0FF]', onClick: () => alert('Coming soon') },
              { icon: Briefcase, title: 'Jobs & Work', sub: 'Find Opportunities', color: 'text-[#0055FF]', bg: 'bg-[#E6F0FF]', onClick: () => navigate('/work') }, // <-- Link to Work Page
              { icon: Store, title: 'Marketplace', sub: 'Buy & Sell', color: 'text-[#0055FF]', bg: 'bg-[#E6F0FF]', onClick: () => alert('Coming soon') },
              { icon: Bot, title: 'AI Tools', sub: 'Work Smarter', color: 'text-[#0055FF]', bg: 'bg-[#E6F0FF]', onClick: () => alert('Coming soon') },
              { icon: Building2, title: 'Business', sub: 'Grow Your Business', color: 'text-[#0055FF]', bg: 'bg-[#E6F0FF]', onClick: () => navigate('/business') },
              { icon: Wallet, title: 'Riseup-Pay', sub: 'Coins & Rewards', color: 'text-[#0055FF]', bg: 'bg-[#E6F0FF]', onClick: () => navigate('/wallet') },
            ].map((item, i) => (
              <div key={i} onClick={item.onClick} className="bg-white rounded-2xl p-3 lg:p-4 shadow-sm hover:shadow-lg transition cursor-pointer border border-gray-100 flex flex-col justify-between">
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-8 h-8 lg:w-10 lg:h-10 rounded-full ${item.bg} flex items-center justify-center`}>
                    <item.icon size={16} className={`lg:w-5 lg:h-5 ${item.color}`} />
                  </div>
                  <div className="hidden lg:flex w-6 h-6 rounded-full bg-gray-50 items-center justify-center group-hover:bg-[#E6F0FF] transition">
                    <ChevronRight size={14} className="text-gray-400" />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-[12px] lg:text-sm text-gray-900 leading-tight">{item.title}</h3>
                  <p className="text-[9px] lg:text-[10px] text-gray-500 mt-1 leading-tight">{item.sub}</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* TWO COLUMN LAYOUT */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            
            <div className="lg:col-span-2 space-y-6 lg:space-y-8">
              
              {/* Big Banner (Keep as is) */}
              {/* ... */}

              {/* Recommended for You (Now uses REAL data) */}
              <motion.div variants={fadeInUp}>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg lg:text-xl font-bold text-gray-900 flex items-center gap-2">
                    <Flame size={20} className="text-red-500 fill-red-500" /> Recommended for You
                  </h2>
                  <button onClick={() => navigate('/work')} className="text-[#00A3FF] text-xs lg:text-sm font-semibold flex items-center gap-0.5 hover:underline">
                    View All <ChevronRight size={16} />
                  </button>
                </div>

                <div className="space-y-4">
                  {recentJobs.length > 0 ? (
                    recentJobs.map(job => (
                      <div key={job._id} onClick={() => navigate('/work')} className="bg-white rounded-2xl p-4 lg:p-6 shadow-sm border border-gray-100 relative hover:shadow-md transition cursor-pointer">
                        <div className="flex flex-col lg:flex-row gap-4 lg:items-center">
                          <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-xl bg-white border border-gray-200 flex items-center justify-center shrink-0 shadow-sm overflow-hidden">
                            {job.business?.logoUrl ? (
                              <img src={job.business.logoUrl} className="w-full h-full object-cover" />
                            ) : (
                              <Building2 size={24} className="text-gray-400" />
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="inline-block bg-[#E6F0FF] text-[#0055FF] text-[9px] lg:text-[10px] font-bold px-2 py-0.5 rounded-md mb-1">
                              {job.type}
                            </div>
                            <h3 className="font-bold text-sm lg:text-lg text-gray-900 leading-tight">{job.title}</h3>
                            <p className="text-xs lg:text-sm text-gray-500 mt-1 flex items-center gap-1">
                              {job.business?.brandName || job.business?.legalName}
                            </p>
                            <div className="flex items-center gap-4 mt-2 text-[10px] lg:text-xs text-gray-400 font-medium">
                              <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
                              <span className="flex items-center gap-1"><Clock size={14} /> {job.workType}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-6 bg-white rounded-2xl border border-gray-100">
                      <p className="text-gray-400 text-sm">No recommendations yet.</p>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>

            {/* Right Column (Stats, Offer, etc.) */}
            <div className="space-y-6 lg:space-y-8">
              
              <motion.div variants={fadeInUp} className="grid grid-cols-3 lg:grid-cols-1 gap-2 lg:gap-4">
                <div className="bg-white rounded-2xl p-3 lg:p-4 text-center lg:text-left shadow-sm border border-gray-100 relative overflow-hidden flex flex-col lg:flex-row items-center lg:gap-4">
                  <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-blue-50 to-transparent -z-10" />
                  <div className="w-8 h-8 lg:w-12 lg:h-12 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                    <Users size={16} className="lg:w-6 lg:h-6 text-blue-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm lg:text-xl text-gray-900 mt-1 lg:mt-0">2.5K+</h4>
                    <p className="text-[9px] lg:text-xs text-gray-500 font-medium mt-0.5">Active Users</p>
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-3 lg:p-4 text-center lg:text-left shadow-sm border border-gray-100 relative overflow-hidden flex flex-col lg:flex-row items-center lg:gap-4">
                  <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-purple-50 to-transparent -z-10" />
                  <div className="w-8 h-8 lg:w-12 lg:h-12 rounded-full bg-purple-50 flex items-center justify-center shrink-0">
                    <Briefcase size={16} className="lg:w-6 lg:h-6 text-purple-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm lg:text-xl text-gray-900 mt-1 lg:mt-0">500+</h4>
                    <p className="text-[9px] lg:text-xs text-gray-500 font-medium mt-0.5">Opportunities</p>
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-3 lg:p-4 text-center lg:text-left shadow-sm border border-gray-100 relative overflow-hidden flex flex-col lg:flex-row items-center lg:gap-4">
                  <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-green-50 to-transparent -z-10" />
                  <div className="w-8 h-8 lg:w-12 lg:h-12 rounded-full bg-green-50 flex items-center justify-center shrink-0">
                    <GraduationCap size={16} className="lg:w-6 lg:h-6 text-green-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm lg:text-xl text-gray-900 mt-1 lg:mt-0">1K+</h4>
                    <p className="text-[9px] lg:text-xs text-gray-500 font-medium mt-0.5">Courses</p>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}