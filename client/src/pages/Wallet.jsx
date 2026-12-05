import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, Copy, Gift, TrendingUp, History, 
  Coins, CheckCircle2, Share2, Users, Eye, EyeOff,
  Sparkles, ChevronRight, Zap, Shield, Wifi
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const fadeInUp = { 
  hidden: { opacity: 0, y: 24 }, 
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } } 
};
const staggerContainer = { 
  hidden: { opacity: 0 }, 
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } } 
};

export default function Wallet() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [copied, setCopied] = useState(false);
  const [showBalance, setShowBalance] = useState(true);

  const coins = user?.coins || 0;
  const referralCode = user?.referralCode || 'NEX-LOADING';
  const userName = user?.name?.toUpperCase() || 'NEXORA MEMBER';

  const handleCopy = () => {
    navigator.clipboard.writeText(referralCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formattedCoins = new Intl.NumberFormat('en-US').format(coins);

  return (
    <div className="min-h-screen bg-[#F4F7FE] pb-24 font-sans">
      
      {/* ===== HEADER ===== */}
      <div className="bg-white/80 backdrop-blur-xl px-4 py-4 flex items-center gap-4 border-b border-gray-100/80 sticky top-0 z-50">
        <button 
          onClick={() => navigate(-1)} 
          className="p-2.5 bg-gray-50 rounded-full hover:bg-gray-100 active:scale-95 transition-all"
        >
          <ArrowLeft size={20} className="text-gray-700" />
        </button>
        <h1 className="text-lg font-bold text-gray-900 flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#FFD700] to-[#FFA500] flex items-center justify-center shadow-md shadow-amber-200">
            <Coins className="text-white" size={14} />
          </div>
          Riseup-Pay
        </h1>
        <div className="ml-auto flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-full">
          <Shield size={12} className="text-emerald-600" />
          <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">Secure</span>
        </div>
      </div>

      <motion.div 
        initial="hidden" 
        animate="visible" 
        variants={staggerContainer} 
        className="max-w-2xl mx-auto p-4 space-y-6 mt-2"
      >
        
        {/* =========================================
            PREMIUM VISA-STYLE CARD
        ========================================= */}
        <motion.div 
          variants={fadeInUp} 
          className="relative w-full h-[240px] rounded-[28px] overflow-hidden shadow-[0_30px_70px_-15px_rgba(0,85,255,0.55)]"
        >
          {/* Base gradient - deep navy to electric blue */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#0A0E27] via-[#0D1B4C] to-[#0055FF]" />
          
          {/* Animated aurora orbs */}
          <motion.div 
            animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 right-0 w-80 h-80 bg-[#00A3FF]/50 rounded-full blur-[90px] -mr-24 -mt-24 pointer-events-none" 
          />
          <motion.div 
            animate={{ x: [0, -20, 0], y: [0, 20, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-0 left-0 w-72 h-72 bg-[#7B2FF7]/40 rounded-full blur-[70px] -ml-24 -mb-24 pointer-events-none" 
          />

          {/* =========================================
              LARGE WATERMARK LOGO (Center → Right)
              - Ali badhi left ma slide gareko (22% → 32%)
              - Tara purai left ma haina
          ========================================= */}
          <div className="absolute inset-0 flex items-center justify-end pointer-events-none overflow-hidden">
            <motion.img 
              src="/logo.png" 
              alt="" 
              animate={{ 
                opacity: [0.10, 0.16, 0.10],
                scale: [1, 1.03, 1]
              }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="h-[280px] w-[280px] object-contain translate-x-[32%] select-none"
              style={{ 
                filter: 'grayscale(1) brightness(2) contrast(0.6)',
              }}
            />
            {/* Right edge fade — logo right ma smoothly blend huncha */}
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#0055FF]/40 via-[#0A1C4F]/10 to-transparent" />
          </div>

          {/* Holographic shimmer sweep */}
          <motion.div
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", repeatDelay: 3 }}
            className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-20deg] pointer-events-none"
          />

          {/* Dot matrix texture */}
          <div 
            className="absolute inset-0 opacity-[0.15] pointer-events-none" 
            style={{ 
              backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', 
              backgroundSize: '20px 20px' 
            }} 
          />

          {/* Curved decorative lines */}
          <svg className="absolute bottom-0 left-0 w-full h-32 opacity-20 pointer-events-none" viewBox="0 0 400 120" fill="none">
            <path d="M0 120 C 100 60, 200 100, 400 40" stroke="white" strokeWidth="0.5" fill="none"/>
            <path d="M0 120 C 120 80, 240 110, 400 70" stroke="white" strokeWidth="0.5" fill="none"/>
            <path d="M0 120 C 140 95, 260 115, 400 95" stroke="white" strokeWidth="0.5" fill="none"/>
          </svg>

          {/* Card Content */}
          <div className="relative z-10 p-6 h-full flex flex-col justify-between">
            
            {/* TOP ROW: Logo + Contactless + Network */}
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center p-1.5">
                  <img src="/logo.png" alt="Nexora" className="w-full h-full object-contain" />
                </div>
                <div className="flex flex-col">
                  <span className="text-white font-extrabold text-sm tracking-[0.18em] leading-none">NEXORA</span>
                  <span className="text-[#00C2FF] text-[7px] tracking-[0.35em] font-bold uppercase mt-1.5">Riseup-Pay</span>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Wifi size={18} className="text-white/60 rotate-90" />
                <div className="flex items-center gap-1">
                  <div className="w-6 h-6 rounded-full bg-red-500/80" />
                  <div className="w-6 h-6 rounded-full bg-amber-400/80 -ml-3" />
                </div>
              </div>
            </div>

            {/* MIDDLE: Chip + Balance */}
            <div className="flex items-end justify-between">
              <div className="space-y-3">
                {/* EMV Chip */}
                <div className="w-11 h-8 rounded-md bg-gradient-to-br from-[#FFD700] via-[#FFC107] to-[#FF9800] relative overflow-hidden shadow-lg">
                  <div className="absolute inset-0 grid grid-cols-2 grid-rows-3 gap-px p-0.5">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="bg-amber-600/40 rounded-[1px]" />
                    ))}
                  </div>
                  <div className="absolute inset-x-1 top-1/2 h-px bg-amber-700/50" />
                </div>

                {/* Balance */}
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-blue-200/80 text-[9px] uppercase tracking-[0.2em] font-semibold">Available Balance</p>
                    <button 
                      onClick={() => setShowBalance(!showBalance)}
                      className="text-blue-200/80 hover:text-white transition focus:outline-none"
                    >
                      {showBalance ? <Eye size={13} /> : <EyeOff size={13} />}
                    </button>
                  </div>
                  <div className="flex items-baseline gap-2 h-11">
                    <AnimatePresence mode="wait">
                      {showBalance ? (
                        <motion.h2 
                          key="balance"
                          initial={{ opacity: 0, y: 6 }} 
                          animate={{ opacity: 1, y: 0 }} 
                          exit={{ opacity: 0, y: -6 }}
                          className="text-[38px] font-black text-white tracking-tight drop-shadow-lg leading-none"
                        >
                          {formattedCoins}
                        </motion.h2>
                      ) : (
                        <motion.h2 
                          key="hidden"
                          initial={{ opacity: 0, y: 6 }} 
                          animate={{ opacity: 1, y: 0 }} 
                          exit={{ opacity: 0, y: -6 }}
                          className="text-[38px] font-black text-white tracking-[0.1em] drop-shadow-lg leading-none"
                        >
                          XXXX
                        </motion.h2>
                      )}
                    </AnimatePresence>
                    <span className="text-[#00C2FF] font-black text-xs tracking-wider">NXC</span>
                  </div>
                </div>
              </div>

              {/* Network Logo - VISA style */}
              <div className="text-right">
                <div className="text-white font-black italic text-2xl tracking-tighter opacity-90 select-none leading-none">
                  NXC
                </div>
                <div className="text-white/40 text-[7px] tracking-[0.3em] mt-1 font-semibold">PLATINUM</div>
              </div>
            </div>

            {/* BOTTOM ROW: Cardholder + Referral */}
            <div className="flex justify-between items-end pt-1">
              <div>
                <p className="text-blue-200/60 text-[7px] uppercase tracking-[0.25em] mb-1 font-semibold">Card Holder</p>
                <p className="text-white font-mono tracking-[0.18em] text-[13px] font-medium">{userName}</p>
              </div>
              
              <div className="text-right">
                <p className="text-blue-200/60 text-[7px] uppercase tracking-[0.25em] mb-1 font-semibold">Referral Code</p>
                {/* <p className="text-[#00C2FF] font-mono font-bold text-[13px] tracking-[0.15em]">{referralCode}</p> */}
                <p className="text-[#00C2FF] font-mono font-bold text-[13px] tracking-[0.15em]">Code will appear after official launch</p>
              </div>
            </div>
          </div>

          {/* Edge highlight */}
          <div className="absolute inset-0 rounded-[28px] ring-1 ring-inset ring-white/10 pointer-events-none" />
        </motion.div>

        {/* ===== QUICK ACTIONS ===== */}
        <motion.div variants={fadeInUp} className="grid grid-cols-3 gap-3">
          {/* <button 
            onClick={handleCopy}
            className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-2 hover:shadow-md hover:-translate-y-0.5 active:scale-[0.97] transition-all group"
          >
            <div className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-all ${copied ? 'bg-emerald-100 text-emerald-600' : 'bg-blue-50 text-[#0055FF] group-hover:bg-blue-100'}`}>
              {copied ? <CheckCircle2 size={20} /> : <Copy size={20} />}
            </div>
            <span className="text-[11px] font-bold text-gray-800 text-center leading-tight">
              {copied ? 'Copied!' : 'Copy Code'}
            </span>
          </button> */}

          {/* <button className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-2 hover:shadow-md hover:-translate-y-0.5 active:scale-[0.97] transition-all group">
            <div className="w-11 h-11 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center group-hover:bg-purple-100 transition-colors">
              <Share2 size={20} />
            </div>
            <span className="text-[11px] font-bold text-gray-800 text-center leading-tight">Share Link</span>
          </button> */}

          {/* <button className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-2 hover:shadow-md hover:-translate-y-0.5 active:scale-[0.97] transition-all group">
            <div className="w-11 h-11 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:bg-amber-100 transition-colors">
              <Zap size={20} />
            </div>
            <span className="text-[11px] font-bold text-gray-800 text-center leading-tight">Withdraw</span>
          </button> */}
        </motion.div>

        {/* ===== STATS BAR ===== */}
        <motion.div variants={fadeInUp} className="bg-gradient-to-r from-[#0A0E27] to-[#0055FF] rounded-2xl p-5 shadow-lg shadow-blue-200/50">
          <div className="grid grid-cols-3 divide-x divide-white/10">
            <div className="text-center px-2">
              <p className="text-blue-200/70 text-[9px] uppercase tracking-wider font-semibold mb-1">Total Earned</p>
              <p className="text-white font-extrabold text-lg">{formattedCoins}</p>
            </div>
            <div className="text-center px-2">
              <p className="text-blue-200/70 text-[9px] uppercase tracking-wider font-semibold mb-1">Referrals</p>
              <p className="text-white font-extrabold text-lg">0</p>
            </div>
            <div className="text-center px-2">
              <p className="text-blue-200/70 text-[9px] uppercase tracking-wider font-semibold mb-1">Rank</p>
              <p className="text-[#FFD700] font-extrabold text-lg">Starter</p>
            </div>
          </div>
        </motion.div>

        {/* ===== HOW TO EARN ===== */}
        <motion.div variants={fadeInUp} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-900 flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-amber-50 flex items-center justify-center">
                <Gift size={15} className="text-amber-500" />
              </div>
              Earn More Coins
            </h3>
            <button className="text-[11px] font-bold text-[#0055FF] flex items-center gap-0.5 hover:gap-1 transition-all">
              View All <ChevronRight size={13} />
            </button>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3.5 bg-gradient-to-r from-blue-50/80 to-transparent rounded-xl border border-blue-100/60">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#0055FF] flex items-center justify-center text-white shadow-md shadow-blue-200">
                  <Users size={17} />
                </div>
                <div>
                  <h4 className="text-[13px] font-bold text-gray-900">Invite a Friend</h4>
                  <p className="text-[10px] text-gray-500">They join using your code</p>
                </div>
              </div>
              <span className="text-xs font-extrabold text-[#0055FF] bg-white px-3 py-1.5 rounded-full shadow-sm border border-blue-100">
                +5 NXC
              </span>
            </div>

            <div className="flex items-center justify-between p-3.5 bg-gray-50/60 rounded-xl border border-gray-100 opacity-70">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gray-200 flex items-center justify-center text-gray-500">
                  <TrendingUp size={17} />
                </div>
                <div>
                  <h4 className="text-[13px] font-bold text-gray-700">Complete Profile</h4>
                  <p className="text-[10px] text-gray-400">Add education, skills & company</p>
                </div>
              </div>
              <span className="text-[9px] font-bold text-gray-400 bg-gray-200 px-2.5 py-1.5 rounded-full uppercase tracking-wide">
                Soon
              </span>
            </div>
          </div>
        </motion.div>

        {/* ===== TRANSACTION HISTORY ===== */}
        <motion.div variants={fadeInUp} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-900 flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center">
                <History size={15} className="text-[#0055FF]" />
              </div>
              Recent Activity
            </h3>
            <span className="text-[10px] font-semibold text-gray-400 bg-gray-50 px-2.5 py-1 rounded-full">
              {coins > 0 ? '1 transaction' : 'No activity'}
            </span>
          </div>
          
          {coins === 0 ? (
            <div className="text-center py-10">
              <div className="w-14 h-14 mx-auto rounded-full bg-gray-50 flex items-center justify-center mb-3">
                <History size={22} className="text-gray-300" />
              </div>
              <p className="text-sm font-semibold text-gray-500">No transactions yet</p>
              <p className="text-xs text-gray-400 mt-1">Start referring friends to earn coins!</p>
              <button 
                onClick={handleCopy}
                className="mt-4 text-xs font-bold text-[#0055FF] bg-blue-50 px-4 py-2 rounded-full hover:bg-blue-100 transition"
              >
                Copy Referral Code
              </button>
            </div>
          ) : (
            <div className="space-y-1">
              <div className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
                    <CheckCircle2 size={15} />
                  </div>
                  <div>
                    <h4 className="text-[13px] font-bold text-gray-800">Referral Reward</h4>
                    <p className="text-[10px] text-gray-500">Friend joined using your code</p>
                  </div>
                </div>
                <span className="text-sm font-extrabold text-emerald-600">+5</span>
              </div>
            </div>
          )}
        </motion.div>

        {/* ===== FOOTER BADGE ===== */}
        <motion.div variants={fadeInUp} className="flex items-center justify-center gap-2 py-2">
          <Sparkles size={12} className="text-amber-400" />
          <p className="text-[10px] text-gray-400 font-medium">Powered by Nexora • Riseup-Pay</p>
          <Sparkles size={12} className="text-amber-400" />
        </motion.div>

      </motion.div>
    </div>
  );
}