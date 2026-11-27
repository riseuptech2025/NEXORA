import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  ScanLine,
  Search,
  SlidersHorizontal,
  GraduationCap,
  Briefcase,
  Store,
  Bot,
  Building2,
  Users,
  Wallet,
  Code2,
  MapPin,
  Clock,
  Bookmark,
  ChevronRight,
  Crown,
  Flame,
  Sparkles,
  Settings,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

// --- Animation Variants ---
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const userName = user?.name ? user.name.split(' ')[0] : 'Ramanand';

  return (
    <div className="w-full">
      
      {/* =========================================
          TOP HEADER (Blue gradient only on Mobile)
      ========================================= */}
      <div className="bg-gradient-to-br from-[#0A1C4F] via-[#003B99] to-[#00A3FF] lg:bg-white lg:bg-none lg:border-b lg:border-gray-200 rounded-b-[40px] lg:rounded-none px-5 lg:px-8 pt-12 lg:pt-6 pb-6 lg:pb-4 relative overflow-hidden lg:overflow-visible shadow-lg lg:shadow-sm">
        
        {/* Background Glows (Mobile only) */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none lg:hidden" />
        <div className="absolute bottom-10 left-0 w-40 h-40 bg-[#00A3FF]/30 rounded-full blur-2xl pointer-events-none lg:hidden" />

        {/* Desktop Header Layout */}
        <div className="hidden lg:flex items-center justify-between relative z-10">
          {/* Search */}
          <div className="relative w-96">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search size={18} className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search jobs, courses, services..."
              className="w-full bg-[#F4F7FE] text-gray-800 placeholder-gray-400 rounded-full pl-11 pr-12 py-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-[#00A3FF] border border-gray-200"
            />
            <button className="absolute inset-y-0 right-4 flex items-center">
              <SlidersHorizontal size={16} className="text-[#00A3FF]" />
            </button>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <button className="relative w-10 h-10 rounded-full bg-[#F4F7FE] border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition">
                <Bell size={18} className="text-gray-600" />
                <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white" />
              </button>
              <button className="w-10 h-10 rounded-full bg-[#F4F7FE] border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition">
                <Settings size={18} className="text-gray-600" />
              </button>
            </div>
            <div className="h-8 w-[1px] bg-gray-200"></div>
            <div className="flex items-center gap-3 cursor-pointer">
              <div className="text-right">
                <h2 className="text-[#0F172A] font-bold text-sm leading-tight flex items-center justify-end gap-1">
                  Hello, {userName}! <span className="text-sm">👋</span>
                </h2>
                <p className="text-gray-500 text-xs font-medium mt-0.5">Welcome back to Nexora!</p>
              </div>
              <div className="relative">
                <img
                  src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${userName}&backgroundColor=003B99`}
                  alt="Profile"
                  className="w-10 h-10 rounded-full border border-gray-200 object-cover bg-white shadow-sm"
                />
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Header Layout */}
        <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="lg:hidden relative z-10">
          {/* Top Bar: Logo + Icons */}
          <motion.div variants={fadeInUp} className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <img src="/logo.png" alt="Nexora" className="w-10 h-10 rounded-full border border-white/30 bg-white object-contain p-0.5 shadow-md" />
              <div className="flex flex-col">
                <span className="text-white font-extrabold text-xl tracking-[0.1em] leading-none">NEXORA</span>
                <span className="text-[#00A3FF] text-[8px] tracking-[0.3em] font-semibold uppercase mt-1">by Riseup-Tech</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="relative w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center backdrop-blur-sm hover:bg-white/20 transition">
                <Bell size={18} className="text-white" />
                <span className="absolute top-1.5 right-2 w-2 h-2 bg-red-500 rounded-full border border-white" />
              </button>
              <button className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center backdrop-blur-sm hover:bg-white/20 transition">
                <ScanLine size={18} className="text-white" />
              </button>
            </div>
          </motion.div>

          {/* User Greeting */}
          <motion.div variants={fadeInUp} className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${userName}&backgroundColor=003B99`} alt="Profile" className="w-12 h-12 rounded-full border-2 border-white object-cover bg-white shadow-md" />
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
              </div>
              <div>
                <h2 className="text-white font-bold text-lg leading-tight flex items-center gap-1">Hello, {userName}! <span className="text-xl">👋</span></h2>
                <p className="text-blue-200 text-xs font-medium mt-0.5">Welcome back to Nexora!</p>
              </div>
            </div>
            <button className="flex items-center gap-1.5 bg-gradient-to-r from-[#FFD700] to-[#FFA500] text-[#0A1C4F] px-3 py-1.5 rounded-full font-bold text-[11px] shadow-lg hover:scale-105 transition">
              <Crown size={12} className="fill-[#0A1C4F]" /> Premium
            </button>
          </motion.div>

          {/* Mobile Search */}
          <motion.div variants={fadeInUp} className="relative">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search size={18} className="text-gray-400" />
            </div>
            <input type="text" placeholder="Search jobs, courses, services..." className="w-full bg-white text-gray-800 placeholder-gray-400 rounded-2xl pl-11 pr-12 py-3.5 text-sm font-medium outline-none shadow-md focus:ring-2 focus:ring-[#00A3FF]" />
            <button className="absolute inset-y-0 right-4 flex items-center">
              <SlidersHorizontal size={18} className="text-[#00A3FF]" />
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* =========================================
          DASHBOARD BODY
      ========================================= */}
      <main className="px-4 lg:px-8 py-6 max-w-7xl mx-auto pb-8">
        
        {/* Page Title for Desktop View */}
        <div className="hidden lg:flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-500 text-sm mt-1">Here is what's happening today.</p>
          </div>
          <button className="flex items-center gap-1.5 bg-[#031A4A] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#003B99] transition shadow-md">
            <Crown size={16} className="text-yellow-400" /> Go Premium
          </button>
        </div>

        <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="space-y-6 lg:space-y-8">
          
          {/* 6 Grid Feature Cards */}
          <motion.div variants={fadeInUp} className="grid grid-cols-3 lg:grid-cols-6 gap-3 lg:gap-4">
            {[
              { icon: GraduationCap, title: 'Learn', sub: 'Courses & Skills', color: 'text-[#0055FF]', bg: 'bg-[#E6F0FF]' },
              { icon: Briefcase, title: 'Jobs & Work', sub: 'Find Opportunities', color: 'text-[#0055FF]', bg: 'bg-[#E6F0FF]' },
              { icon: Store, title: 'Marketplace', sub: 'Buy & Sell', color: 'text-[#0055FF]', bg: 'bg-[#E6F0FF]' },
              { icon: Bot, title: 'Roshy AI', sub: 'Work Smarter', color: 'text-[#0055FF]', bg: 'bg-[#E6F0FF]' },
              { icon: Building2, title: 'Business', sub: 'Grow Your Business', color: 'text-[#0055FF]', bg: 'bg-[#E6F0FF]', onClick: () => navigate('/business') },
              { icon: Wallet, title: 'Riseup-Pay', sub: 'Coins & Rewards', color: 'text-[#0055FF]', bg: 'bg-[#E6F0FF]', onClick: () => navigate('/wallet') },
              
            ].map((item, i) => (
              (() => {
                const Card = item.onClick ? 'button' : 'div';
                return <Card
                  key={i}
                  type={item.onClick ? 'button' : undefined}
                  onClick={item.onClick}
                  className="bg-white rounded-2xl p-3 lg:p-4 shadow-sm hover:shadow-lg transition cursor-pointer border border-gray-100 flex flex-col justify-between text-left"
                >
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
                </Card>;
              })()
            ))}
          </motion.div>

          {/* TWO COLUMN LAYOUT */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            
            {/* Left Column (Span 2) */}
            <div className="lg:col-span-2 space-y-6 lg:space-y-8">
              
              {/* Big Banner */}
              <motion.div variants={fadeInUp} className="relative bg-[#031A4A] rounded-3xl overflow-hidden shadow-xl p-6 lg:p-10 min-h-[160px] lg:min-h-[240px] flex flex-col justify-center">
                <div className="absolute inset-0">
                  <img src="/banner-bg.jpg" alt="Banner" className="w-full h-full object-cover opacity-30" onError={(e) => e.target.style.display = 'none'} />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#031A4A] via-[#031A4A]/90 to-transparent" />
                </div>
                
                <div className="relative z-10 w-full lg:w-3/5">
                  <div className="inline-flex items-center gap-1 bg-[#00A3FF]/20 border border-[#00A3FF]/30 text-[#00A3FF] px-3 py-1 rounded-full text-[10px] lg:text-xs font-bold uppercase tracking-wider mb-3 lg:mb-4">
                    <Sparkles size={12} /> Grow Together
                  </div>
                  <h2 className="text-white font-extrabold text-2xl lg:text-4xl leading-tight mb-2 lg:mb-3">
                    One Platform.<br />
                    <span className="text-[#00A3FF]">Endless Opportunities.</span>
                  </h2>
                  <p className="text-blue-200 text-[10px] lg:text-sm mb-4 lg:mb-6 font-medium">Learn • Work • Business • More</p>
                  <button className="bg-white text-[#031A4A] text-xs lg:text-sm font-bold px-5 py-2.5 lg:py-3 rounded-full flex items-center gap-2 shadow-md hover:scale-105 transition">
                    Explore Now <ArrowRight size={16} />
                  </button>
                </div>
                
                <div className="absolute -right-4 lg:right-10 bottom-0 w-32 h-32 lg:w-56 lg:h-56 opacity-90 pointer-events-none">
                   <img src="/logo.png" alt="Logo" className="w-full h-full object-contain drop-shadow-2xl" />
                </div>

                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
                  <div className="w-4 h-1.5 rounded-full bg-white" />
                  <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
                  <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
                </div>
              </motion.div>

              {/* Recommended */}
              <motion.div variants={fadeInUp}>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg lg:text-xl font-bold text-gray-900 flex items-center gap-2">
                    <Flame size={20} className="text-red-500 fill-red-500" /> Recommended for You
                  </h2>
                  <button className="text-[#00A3FF] text-xs lg:text-sm font-semibold flex items-center gap-0.5 hover:underline">
                    View All <ChevronRight size={16} />
                  </button>
                </div>

                {/* Job Card */}
                <div className="bg-white rounded-2xl p-4 lg:p-6 shadow-sm border border-gray-100 relative hover:shadow-md transition">
                  <div className="flex flex-col lg:flex-row gap-4 lg:items-center">
                    <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-xl lg:rounded-2xl bg-[#031A4A] flex items-center justify-center text-white shrink-0 shadow-md">
                      <Code2 size={24} className="lg:w-8 lg:h-8" />
                    </div>
                    <div className="flex-1">
                      <div className="inline-block bg-[#E6F0FF] text-[#0055FF] text-[9px] lg:text-[10px] font-bold px-2 py-0.5 rounded-md mb-1">
                        Internship
                      </div>
                      <h3 className="font-bold text-sm lg:text-lg text-gray-900 leading-tight">Frontend Developer Internship</h3>
                      <p className="text-xs lg:text-sm text-gray-500 mt-1 flex items-center gap-1">
                        Riseup-Tech Software Company 
                        <span className="bg-[#00A3FF] text-white rounded-full w-3 h-3 lg:w-4 lg:h-4 flex items-center justify-center text-[8px] lg:text-[10px]">✓</span>
                      </p>
                      <div className="flex items-center gap-4 mt-2 text-[10px] lg:text-xs text-gray-400 font-medium">
                        <span className="flex items-center gap-1"><MapPin size={14} /> Remote</span>
                        <span className="flex items-center gap-1"><Clock size={14} /> 3 Months</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between lg:flex-col lg:justify-center lg:h-full lg:gap-4 mt-2 lg:mt-0">
                      <button className="text-gray-400 hover:text-[#00A3FF] transition">
                        <Bookmark size={20} />
                      </button>
                      <button className="bg-[#0055FF] text-white text-xs lg:text-sm font-semibold px-6 py-2 lg:py-2.5 rounded-full shadow-md hover:bg-blue-700 transition flex items-center gap-1">
                        Apply Now <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>

            </div>

            {/* Right Column (Span 1) */}
            <div className="space-y-6 lg:space-y-8">
              
              {/* Stats Grid */}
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

              {/* Special Offer Banner */}
              <motion.div variants={fadeInUp} className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-2xl p-5 flex flex-col items-start shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-3xl">🎁</div>
                  <div>
                    <h3 className="font-bold text-[#031A4A] text-base">Special Offer!</h3>
                    <p className="text-gray-500 text-xs mt-0.5">Get 30% Discount on Premium Plan</p>
                  </div>
                </div>
                <button className="w-full bg-[#031A4A] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-md hover:bg-[#003B99] transition flex items-center justify-center gap-2 mt-2">
                  Upgrade Now <ChevronRight size={16} />
                </button>
              </motion.div>

              {/* Quick Links */}
              <motion.div variants={fadeInUp} className="hidden lg:block bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4 text-sm">Quick Links</h3>
                <div className="space-y-3">
                  {['My Profile', 'Settings', 'Saved Jobs', 'My Courses'].map((link, i) => (
                    <button key={i} className="w-full flex items-center justify-between text-sm text-gray-600 hover:text-[#0055FF] transition group py-1">
                      <span className="font-medium">{link}</span>
                      <ChevronRight size={16} className="text-gray-300 group-hover:text-[#0055FF] transition" />
                    </button>
                  ))}
                </div>
              </motion.div>

            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}