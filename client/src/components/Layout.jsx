import { useState, useRef, useEffect, useLayoutEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home as HomeIcon,
  Compass,
  Briefcase,
  Bot,
  User,
  Crown,
  LogOut,
  Menu,
  X,
  MessageSquarePlus,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import FeedbackModal from '../components/FeedbackModal';

const BTN_SIZE = 56;
const ITEM_SIZE = 56;
const GAP = 12;
const EDGE_PAD = 12;
const MENU_PAD = 10;

export default function Layout() {
  const { logout, isGuest } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const currentPath = location.pathname;

  const [menuOpen, setMenuOpen] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [viewportTick, setViewportTick] = useState(0);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const containerRef = useRef(null);
  const btnRef = useRef(null);

  const [layout, setLayout] = useState({
    side: 'up',
    align: 'center',
    menuLeft: 0,
    menuTop: 0,
  });

  const navItems = [
    { icon: HomeIcon, label: 'Home', path: '/home' },
    { icon: Compass, label: 'Discover', path: '/discover' },
    { icon: Bot, label: 'Nexon AI', path: '/nexon-ai' },
    { icon: Briefcase, label: 'Work', path: '/work' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  const isActive = (path) =>
    currentPath === path || currentPath.startsWith(path + '/');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const guardAuthNavigation = (path) => {
    if (isGuest) {
      navigate('/login', { state: { from: path } });
      return;
    }
    navigate(path);
  };

  // Include the Feedback item in mobile float math
  const mobileMenuItems = navItems.length + 1; // +1 for Feedback
  const menuHeight = mobileMenuItems * ITEM_SIZE + (mobileMenuItems - 1) * GAP;
  const menuWidth = ITEM_SIZE;

  useLayoutEffect(() => {
    if (!menuOpen) return;
    if (!btnRef.current) return;

    const rect = btnRef.current.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const btnCenterX = rect.left + rect.width / 2;

    const spaceAbove = rect.top - EDGE_PAD;
    const spaceBelow = vh - rect.bottom - EDGE_PAD;
    const need = menuHeight + MENU_PAD;

    let side = 'up';
    if (spaceAbove < need && spaceBelow >= need) side = 'down';
    else if (spaceAbove < need && spaceBelow < need) {
      side = spaceAbove >= spaceBelow ? 'up' : 'down';
    }

    let menuTop;
    if (side === 'up') menuTop = rect.top - MENU_PAD - menuHeight;
    else menuTop = rect.bottom + MENU_PAD;

    menuTop = Math.max(EDGE_PAD, Math.min(vh - menuHeight - EDGE_PAD, menuTop));

    let menuLeft = btnCenterX - menuWidth / 2;
    menuLeft = Math.max(EDGE_PAD, Math.min(vw - menuWidth - EDGE_PAD, menuLeft));

    let align = 'center';
    if (menuLeft + menuWidth / 2 < btnCenterX - 2) align = 'left';
    else if (menuLeft + menuWidth / 2 > btnCenterX + 2) align = 'right';

    setLayout({ side, align, menuLeft, menuTop });
  }, [menuOpen, menuHeight, viewportTick]);

  useEffect(() => {
    const onResize = () => setViewportTick((t) => t + 1);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [menuOpen]);

  return (
    <div className="min-h-[100dvh] bg-[#F4F7FE] text-[#0F172A] font-sans flex relative">

      {/* DESKTOP SIDEBAR */}
      <aside
        className={`hidden lg:flex flex-col bg-[#031A4A] text-white fixed h-full z-20 border-r border-white/10 shadow-2xl transition-all duration-300 ease-in-out ${
          sidebarCollapsed ? 'w-[88px]' : 'w-[260px]'
        }`}
      >
        {/* Top header: logo + collapse toggle */}
        <div
          className={`border-b border-white/10 flex items-center ${
            sidebarCollapsed ? 'justify-center px-2 py-6' : 'justify-between px-6 py-6'
          }`}
        >
          <div
            className={`flex items-center min-w-0 ${sidebarCollapsed ? '' : 'gap-3 cursor-pointer'}`}
            onClick={() => !sidebarCollapsed && navigate('/home')}
          >
            <img
              src="/logo.png"
              alt="Nexora"
              className="w-10 h-10 rounded-full border border-white/20 bg-white object-contain p-0.5 shrink-0"
            />
            {!sidebarCollapsed && (
              <div className="flex flex-col min-w-0">
                <span className="font-extrabold text-xl tracking-[0.1em] leading-none">
                  NEXORA
                </span>
                <span className="text-[#00A3FF] text-[8px] tracking-[0.3em] font-semibold uppercase mt-1">
                  by Riseup-Tech
                </span>
              </div>
            )}
          </div>

          <button
            onClick={() => setSidebarCollapsed((c) => !c)}
            className="w-9 h-9 flex items-center justify-center rounded-lg text-gray-400 hover:bg-white/10 hover:text-white transition shrink-0"
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {sidebarCollapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
          </button>
        </div>

        <nav className={`flex-1 py-4 space-y-2 ${sidebarCollapsed ? 'px-2' : 'px-4'}`}>
          {navItems.map((item) => {
            const active = isActive(item.path);
            return (
              <button
                key={item.label}
                onClick={() => ['/nexon-ai', '/profile'].includes(item.path)
                  ? guardAuthNavigation(item.path)
                  : navigate(item.path)}
                title={sidebarCollapsed ? item.label : undefined}
                className={`w-full flex items-center rounded-xl transition-all ${
                  sidebarCollapsed ? 'justify-center px-0 py-3' : 'gap-4 px-4 py-3'
                } ${
                  active
                    ? 'bg-gradient-to-r from-[#0055FF] to-[#00A3FF] text-white shadow-lg shadow-blue-500/30'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <item.icon size={20} className="shrink-0" />
                {!sidebarCollapsed && (
                  <span className={`text-sm ${active ? 'font-bold' : 'font-medium'}`}>
                    {item.label}
                  </span>
                )}
              </button>
            );
          })}

          {/* Feedback button */}
          <button
            onClick={() => isGuest ? navigate('/login', { state: { from: '/feedback' } }) : setFeedbackOpen(true)}
            title={sidebarCollapsed ? 'Feedback' : undefined}
            className={`w-full flex items-center rounded-xl text-[#00A3FF] bg-white/5 border border-white/10 hover:bg-white/10 transition ${
              sidebarCollapsed ? 'justify-center px-0 py-3' : 'gap-4 px-4 py-3'
            }`}
          >
            <MessageSquarePlus size={20} className="shrink-0" />
            {!sidebarCollapsed && <span className="text-sm font-bold">Feedback</span>}
          </button>
        </nav>

        <div className={`mb-4 ${sidebarCollapsed ? 'px-2' : 'p-4'}`}>
          {sidebarCollapsed ? (
            <button
              onClick={() => guardAuthNavigation('/premium')}
              title="Go Premium"
              className="w-full flex items-center justify-center bg-gradient-to-br from-[#0055FF] to-[#00A3FF] rounded-2xl py-4 text-yellow-300 hover:brightness-110 transition"
            >
              <Crown size={22} />
            </button>
          ) : (
            <div className="bg-gradient-to-br from-[#0055FF] to-[#00A3FF] rounded-2xl p-5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-white/20 rounded-full blur-xl -mr-5 -mt-5" />

              <Crown className="text-yellow-300 mb-3" size={24} />

              <h3 className="text-white font-extrabold text-lg mb-1">
                Go Premium
              </h3>

              <p className="text-blue-100 text-[10px] mb-4 leading-tight">
                Unlock exclusive features and endless opportunities.
              </p>

              <button
                onClick={() => guardAuthNavigation('/premium')}
                className="w-full bg-white text-[#031A4A] font-bold text-xs py-3 rounded-lg hover:bg-gray-100 transition-all active:scale-95"
              >
                Upgrade Now
              </button>
            </div>
          )}
        </div>

        <div className={`border-t border-white/10 ${sidebarCollapsed ? 'p-2' : 'p-4'}`}>
          <button
            onClick={isGuest ? () => navigate('/login') : handleLogout}
            title={sidebarCollapsed ? (isGuest ? 'Log In' : 'Log Out') : undefined}
            className={`w-full flex items-center text-red-400 hover:bg-red-500/10 rounded-xl transition ${
              sidebarCollapsed ? 'justify-center px-0 py-3' : 'gap-3 px-4 py-3'
            }`}
          >
            <LogOut size={20} className="shrink-0" />
            {!sidebarCollapsed && (
              <span className="text-sm font-bold">{isGuest ? 'Log In' : 'Log Out'}</span>
            )}
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main
        className={`flex-1 w-full relative pb-28 lg:pb-0 transition-all duration-300 ease-in-out ${
          sidebarCollapsed ? 'lg:ml-[88px]' : 'lg:ml-[260px]'
        }`}
      >
        <Outlet />
      </main>

      {/* MOBILE DRAGGABLE TOGGLE + FLOATING DOCK */}
      <div
        ref={containerRef}
        className="lg:hidden fixed inset-0 z-50 pointer-events-none overflow-hidden"
      >
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 bg-[#031A4A]/40 backdrop-blur-sm pointer-events-auto"
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: layout.side === 'up' ? 10 : -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: layout.side === 'up' ? 10 : -10 }}
              transition={{ type: 'spring', stiffness: 340, damping: 28 }}
              className="pointer-events-auto absolute flex flex-col items-center"
              style={{ left: layout.menuLeft, top: layout.menuTop, width: menuWidth, gap: GAP }}
            >
              {navItems.map((item, i) => {
                const active = isActive(item.path);
                return (
                  <motion.button
                    key={item.label}
                    initial={{ opacity: 0, scale: 0.5, y: layout.side === 'up' ? 20 : -20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 26, delay: i * 0.035 }}
                    onClick={() => {
                      if (['/nexon-ai', '/profile'].includes(item.path)) guardAuthNavigation(item.path);
                      else navigate(item.path);
                      setMenuOpen(false);
                    }}
                    className="relative w-14 h-14 rounded-2xl flex flex-col items-center justify-center shadow-lg transition-transform active:scale-95"
                    style={{
                      background: active
                        ? 'linear-gradient(135deg, #0055FF 0%, #00A3FF 100%)'
                        : 'rgba(255,255,255,0.98)',
                      border: active ? '1px solid transparent' : '1px solid #E8EEFA',
                      color: active ? '#fff' : '#031A4A',
                      boxShadow: active
                        ? '0 10px 24px rgba(0,85,255,0.45)'
                        : '0 8px 20px rgba(3,26,74,0.10)',
                      backdropFilter: 'blur(8px)',
                    }}
                    aria-label={item.label}
                  >
                    <item.icon size={20} strokeWidth={active ? 2.6 : 2.1} />
                    <span className="text-[8px] mt-0.5 font-bold tracking-wide" style={{ opacity: active ? 1 : 0.75 }}>
                      {item.label}
                    </span>
                    {active && (
                      <span
                        className="absolute -right-1 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#00A3FF]"
                        style={{ boxShadow: '0 0 8px rgba(0,163,255,0.9)' }}
                      />
                    )}
                  </motion.button>
                );
              })}

              {/* Feedback item */}
              <motion.button
                initial={{ opacity: 0, scale: 0.5, y: layout.side === 'up' ? 20 : -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ type: 'spring', stiffness: 420, damping: 26, delay: navItems.length * 0.035 }}
                onClick={() => {
                  setMenuOpen(false);
                  if (isGuest) navigate('/login', { state: { from: '/feedback' } });
                  else setFeedbackOpen(true);
                }}
                className="relative w-14 h-14 rounded-2xl flex flex-col items-center justify-center shadow-lg active:scale-95"
                style={{
                  background: 'rgba(255,255,255,0.98)',
                  border: '1px solid #E8EEFA',
                  color: '#031A4A',
                  boxShadow: '0 8px 20px rgba(3,26,74,0.10)',
                  backdropFilter: 'blur(8px)',
                }}
                aria-label="Feedback"
              >
                <MessageSquarePlus size={20} strokeWidth={2.1} />
                <span className="text-[8px] mt-0.5 font-bold tracking-wide opacity-75">Feedback</span>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Draggable toggle */}
        <motion.button
          ref={btnRef}
          drag
          dragConstraints={containerRef}
          dragElastic={0}
          dragMomentum={false}
          dragTransition={{ bounceStiffness: 600, bounceDamping: 30 }}
          onTap={() => setMenuOpen((open) => !open)}
          initial={false}
          className="pointer-events-auto absolute right-5 bottom-6 w-14 h-14 rounded-full bg-gradient-to-br from-[#0055FF] to-[#00A3FF] text-white flex items-center justify-center active:scale-95"
          style={{ touchAction: 'none' }}
          aria-label="Toggle navigation"
        >
          <span
            className="absolute inset-0 rounded-full"
            style={{ boxShadow: '0 12px 32px rgba(0,85,255,0.45), 0 0 0 6px rgba(0,85,255,0.10)' }}
          />
          <AnimatePresence mode="wait" initial={false}>
            {menuOpen ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="relative z-10"
              >
                <X size={24} strokeWidth={2.6} />
              </motion.span>
            ) : (
              <motion.span
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="relative z-10"
              >
                <Menu size={24} strokeWidth={2.6} />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Feedback modal — rendered once at root */}
      <FeedbackModal isOpen={feedbackOpen} onClose={() => setFeedbackOpen(false)} />
    </div>
  );
}