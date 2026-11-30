import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home as HomeIcon,
  Compass,
  Briefcase,
  Bot,
  User,
  Crown,
  LogOut,
  ShoppingBag,
  Users2Icon,
  Menu,
  X,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';

const ITEM_SIZE = 56; // w-14 h-14

export default function Layout() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const currentPath = location.pathname;

  const [menuOpen, setMenuOpen] = useState(false);
  const [togglePos, setTogglePos] = useState({ x: null, y: null });
  const dragConstraintsRef = useRef(null);
  const btnRef = useRef(null);

  // Radial config computed dynamically based on button position
  const [radial, setRadial] = useState({
    radius: 92,
    arcStart: 180,
    arcEnd: 0,
  });

  const navItems = [
    { icon: HomeIcon, label: 'Home', path: '/home' },
    { icon: Compass, label: 'Discover', path: '/discover' },
    { icon: Bot, label: 'Nexon AI', path: '/roshy-ai' },
    { icon: Briefcase, label: 'Work', path: '/work' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  const isActive = (path) =>
    currentPath === path || currentPath.startsWith(path + '/');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Recompute radius/arc whenever menu opens or toggle moves
  useEffect(() => {
    if (!menuOpen) return;
    if (!btnRef.current) return;

    const rect = btnRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // Space from button center to each screen edge (accounting for item radius)
    const pad = ITEM_SIZE / 2 + 6;
    const spaceLeft = cx - pad;
    const spaceRight = vw - cx - pad;
    const spaceTop = cy - pad;
    const spaceBottom = vh - cy - pad;

    // Max radius that keeps every item on-screen horizontally
    // For a 180° arc, widest point is at radius horizontally.
    const maxRadiusX = Math.min(spaceLeft, spaceRight);
    // For vertical, the arc goes up by radius
    const maxRadiusY = spaceTop;

    // Pick smallest safe radius (clamp between 60 and 100)
    const radius = Math.max(56, Math.min(100, maxRadiusX, maxRadiusY));

    // Decide arc: if button is in bottom half → arc upward (default).
    // If near top → arc downward. If near left → arc to the right. Etc.
    let arcStart = 180;
    let arcEnd = 0;

    // Vertical flip: if not enough space above, mirror downward
    if (spaceTop < radius) {
      // arc downward: angles 180 → 360 (i.e., 180 to 0 via bottom)
      // Use negative sweep: 180 → 360 mapped to 180 → 0 going down.
      arcStart = 180;
      arcEnd = 360;
    }

    // If horizontal space is tight on a side, we could shift arc, but with
    // clamping of radius above, items already fit. Keep simple.

    setRadial({ radius, arcStart, arcEnd });
  }, [menuOpen, togglePos]);

  return (
    <div className="min-h-[100dvh] bg-[#F4F7FE] text-[#0F172A] font-sans flex relative">

      {/* DESKTOP SIDEBAR - PRESERVED */}
      <aside className="hidden lg:flex flex-col w-[260px] bg-[#031A4A] text-white fixed h-full z-20 border-r border-white/10 shadow-2xl">
        <div
          className="p-6 flex items-center gap-3 border-b border-white/10 cursor-pointer"
          onClick={() => navigate('/home')}
        >
          <img
            src="/logo.png"
            alt="Nexora"
            className="w-10 h-10 rounded-full border border-white/20 bg-white object-contain p-0.5"
          />
          <div className="flex flex-col">
            <span className="font-extrabold text-xl tracking-[0.1em] leading-none">
              NEXORA
            </span>
            <span className="text-[#00A3FF] text-[8px] tracking-[0.3em] font-semibold uppercase mt-1">
              by Riseup-Tech
            </span>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => {
            const active = isActive(item.path);
            return (
              <button
                key={item.label}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
                  active
                    ? 'bg-gradient-to-r from-[#0055FF] to-[#00A3FF] text-white shadow-lg shadow-blue-500/30'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <item.icon size={20} />
                <span className={`text-sm ${active ? 'font-bold' : 'font-medium'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 mb-4">
          <div className="bg-gradient-to-br from-[#0055FF] to-[#00A3FF] rounded-2xl p-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-white/20 rounded-full blur-xl -mr-5 -mt-5" />
            <Crown className="text-yellow-300 mb-3" size={24} />
            <h4 className="font-bold text-white text-sm mb-1">Go Premium</h4>
            <p className="text-blue-100 text-[10px] mb-4 leading-tight">
              Unlock exclusive features and endless opportunities.
            </p>
            <button className="w-full bg-white text-[#031A4A] font-bold text-xs py-2 rounded-lg hover:bg-gray-100 transition">
              Upgrade Now
            </button>
          </div>
        </div>

        <div className="p-4 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-xl transition"
          >
            <LogOut size={20} />
            <span className="text-sm font-bold">Log Out</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 lg:ml-[260px] w-full relative pb-28 lg:pb-0">
        <Outlet />
      </main>

      {/* MOBILE DRAGGABLE TOGGLE + RADIAL NAV */}
      <div
        ref={dragConstraintsRef}
        className="lg:hidden fixed inset-0 z-50 pointer-events-none overflow-hidden"
      >
        {/* Backdrop when menu open */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 bg-[#031A4A]/40 backdrop-blur-sm pointer-events-auto"
            />
          )}
        </AnimatePresence>

        {/* Draggable toggle button */}
        <motion.button
          ref={btnRef}
          drag
          dragConstraints={dragConstraintsRef}
          dragElastic={0.12}
          dragMomentum={false}
          onDragEnd={(e, info) => {
            setTogglePos({ x: info.point.x, y: info.point.y });
          }}
          onClick={() => setMenuOpen((v) => !v)}
          style={{
            left: togglePos.x !== null ? togglePos.x : undefined,
            top: togglePos.y !== null ? togglePos.y : undefined,
          }}
          initial={false}
          animate={togglePos.x === null ? { x: 0, y: 0 } : {}}
          className="pointer-events-auto absolute bottom-6 right-5 w-14 h-14 rounded-full bg-gradient-to-br from-[#0055FF] to-[#00A3FF] text-white shadow-[0_10px_30px_rgba(0,85,255,0.45)] flex items-center justify-center active:scale-95 transition-transform"
          aria-label="Toggle navigation"
        >
          <AnimatePresence mode="wait" initial={false}>
            {menuOpen ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.15 }}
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
              >
                <Menu size={24} strokeWidth={2.6} />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>

        {/* Radial menu items */}
        <AnimatePresence>
          {menuOpen && (
            <div
              className="absolute w-14 h-14 pointer-events-none"
              style={{
                left: togglePos.x !== null ? togglePos.x : undefined,
                top: togglePos.y !== null ? togglePos.y : undefined,
                bottom: togglePos.x === null ? 24 : undefined,
                right: togglePos.x === null ? 20 : undefined,
              }}
            >
              {navItems.map((item, i) => {
                const active = isActive(item.path);
                const { radius, arcStart, arcEnd } = radial;
                const angleStep = (arcEnd - arcStart) / (navItems.length - 1);
                const angleDeg = arcStart + angleStep * i;
                const angleRad = (angleDeg * Math.PI) / 180;

                // Standard: arc upward → y negative
                // For downward arc (arcEnd = 360), sin will naturally flip
                const x = Math.cos(angleRad) * radius;
                const y = -Math.sin(angleRad) * radius;

                return (
                  <motion.button
                    key={item.label}
                    initial={{ x: 0, y: 0, opacity: 0, scale: 0.4 }}
                    animate={{ x, y, opacity: 1, scale: 1 }}
                    exit={{ x: 0, y: 0, opacity: 0, scale: 0.4 }}
                    transition={{
                      type: 'spring',
                      stiffness: 380,
                      damping: 26,
                      delay: i * 0.03,
                    }}
                    onClick={() => {
                      navigate(item.path);
                      setMenuOpen(false);
                    }}
                    className="pointer-events-auto absolute top-0 left-0 w-14 h-14 rounded-full flex flex-col items-center justify-center shadow-lg border"
                    style={{
                      background: active
                        ? 'linear-gradient(135deg, #0055FF, #00A3FF)'
                        : 'rgba(255,255,255,0.98)',
                      borderColor: active ? 'transparent' : '#E8EEFA',
                      color: active ? '#fff' : '#031A4A',
                      boxShadow: active
                        ? '0 8px 22px rgba(0,85,255,0.45)'
                        : '0 8px 22px rgba(3,26,74,0.12)',
                    }}
                    aria-label={item.label}
                  >
                    <item.icon size={20} strokeWidth={active ? 2.6 : 2.1} />
                    <span
                      className="text-[8px] mt-0.5 font-bold tracking-wide"
                      style={{ opacity: 0.9 }}
                    >
                      {item.label}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}