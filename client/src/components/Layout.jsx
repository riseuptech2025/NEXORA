
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home as HomeIcon,
  Compass,
  Briefcase,
  Wrench,
  User,
  Crown,
  LogOut,
  ShoppingBag,
  Users2Icon,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';

export default function Layout() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const currentPath = location.pathname;

  const navItems = [
    { icon: HomeIcon, label: 'Home', path: '/home' },
    { icon: Compass, label: 'Discover', path: '/discover' },
    { icon: Briefcase, label: 'Work', path: '/work' },
    { icon: Users2Icon, label: 'Companions', path: '/Companions' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  const isActive = (path) =>
    currentPath === path || currentPath.startsWith(path + '/');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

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

            <h4 className="font-bold text-white text-sm mb-1">
              Go Premium
            </h4>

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

      {/* PREMIUM MOBILE NAVIGATION */}

      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 px-4 pb-[max(env(safe-area-inset-bottom),12px)] pt-3 pointer-events-none">

        <nav className="pointer-events-auto relative max-w-md mx-auto flex items-center justify-around bg-white/95 backdrop-blur-2xl border border-[#E8EEFA] rounded-[26px] px-1 py-2 shadow-[0_8px_35px_rgba(3,26,74,0.13)]">

          {navItems.map((item) => {
            const active = isActive(item.path);

            return (
              <button
                key={item.label}
                onClick={() => navigate(item.path)}
                className="relative flex-1 flex flex-col items-center justify-center gap-1 py-2 min-w-0 outline-none"
              >

                {/* Active background */}

                {active && (
                  <motion.div
                    layoutId="mobile-active-tab"
                    className="absolute inset-x-1 top-0 bottom-0 bg-[#EAF2FF] rounded-2xl"
                    transition={{
                      type: 'spring',
                      stiffness: 400,
                      damping: 30,
                    }}
                  />
                )}

                {/* Icon */}

                <motion.div
                  animate={{
                    y: active ? -2 : 0,
                    scale: active ? 1.08 : 1,
                  }}
                  transition={{ duration: 0.2 }}
                  className="relative z-10"
                >
                  <item.icon
                    size={22}
                    strokeWidth={active ? 2.6 : 1.9}
                    className={
                      active ? 'text-[#0055FF]' : 'text-[#8492AA]'
                    }
                  />
                </motion.div>

                {/* Label */}

                <span
                  className={`relative z-10 text-[10px] tracking-wide ${
                    active
                      ? 'font-extrabold text-[#0055FF]'
                      : 'font-medium text-[#8492AA]'
                  }`}
                >
                  {item.label}
                </span>

                {/* Active indicator */}

                {active && (
                  <motion.div
                    layoutId="mobile-active-dot"
                    className="absolute -bottom-0.5 w-1 h-1 rounded-full bg-[#0055FF]"
                  />
                )}

              </button>
            );
          })}

        </nav>
      </div>

    </div>
  );
}
