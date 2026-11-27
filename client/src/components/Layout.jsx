import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Home as HomeIcon,
  Compass,
  Briefcase,
  Wrench,
  User,
  Crown,
  LogOut,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';

export default function Layout() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Determine active tab based on current URL
  const currentPath = location.pathname;
  
  const navItems = [
    { icon: HomeIcon, label: 'Home', path: '/home' },
    { icon: Compass, label: 'Discover', path: '/discover' },
    { icon: Briefcase, label: 'Work', path: '/work' },
    { icon: Wrench, label: 'Tools', path: '/tools' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-[100dvh] bg-[#F4F7FE] text-[#0F172A] font-sans flex relative">
      
      {/* =========================================
          DESKTOP LEFT SIDEBAR
      ========================================= */}
      <aside className="hidden lg:flex flex-col w-[260px] bg-[#031A4A] text-white fixed h-full z-20 border-r border-white/10 shadow-2xl">
        {/* Brand */}
        <div className="p-6 flex items-center gap-3 border-b border-white/10 cursor-pointer" onClick={() => navigate('/home')}>
          <img src="/logo.png" alt="Nexora" className="w-10 h-10 rounded-full border border-white/20 bg-white object-contain p-0.5" />
          <div className="flex flex-col">
            <span className="font-extrabold text-xl tracking-[0.1em] leading-none">NEXORA</span>
            <span className="text-[#00A3FF] text-[8px] tracking-[0.3em] font-semibold uppercase mt-1">by Riseup-Tech</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <button
                key={item.label}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
                  isActive 
                    ? 'bg-gradient-to-r from-[#0055FF] to-[#00A3FF] text-white shadow-lg shadow-blue-500/30' 
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <item.icon size={20} className={isActive ? 'text-white' : ''} />
                <span className={`text-sm ${isActive ? 'font-bold' : 'font-medium'}`}>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Upgrade Card */}
        <div className="p-4 mb-4">
          <div className="bg-gradient-to-br from-[#0055FF] to-[#00A3FF] rounded-2xl p-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-white/20 rounded-full blur-xl -mr-5 -mt-5"></div>
            <Crown className="text-yellow-300 mb-3" size={24} />
            <h4 className="font-bold text-white text-sm mb-1">Go Premium</h4>
            <p className="text-blue-100 text-[10px] mb-4 leading-tight">Unlock exclusive features and endless opportunities.</p>
            <button className="w-full bg-white text-[#031A4A] font-bold text-xs py-2 rounded-lg hover:bg-gray-100 transition">
              Upgrade Now
            </button>
          </div>
        </div>

        {/* User / Logout */}
        <div className="p-4 border-t border-white/10">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-xl transition">
            <LogOut size={20} />
            <span className="text-sm font-bold">Log Out</span>
          </button>
        </div>
      </aside>

      {/* =========================================
          MAIN CONTENT WRAPPER
      ========================================= */}
      <div className="flex-1 lg:ml-[260px] w-full relative pb-20 lg:pb-0">
        {/* The Outlet renders the specific page (e.g., Home.jsx) */}
        <Outlet />
      </div>

      {/* =========================================
          MOBILE BOTTOM NAVIGATION
      ========================================= */}
      <div className="lg:hidden fixed bottom-0 left-0 w-full bg-white border-t border-gray-100 flex justify-around items-center pt-2 pb-safe px-2 z-50 shadow-[0_-5px_20px_rgba(0,0,0,0.03)]">
        {navItems.map((tab) => {
          const isActive = currentPath === tab.path;
          return (
            <button
              key={tab.label}
              onClick={() => navigate(tab.path)}
              className={`flex flex-col items-center justify-center w-16 h-14 transition-colors ${
                isActive ? 'text-[#0055FF]' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <tab.icon size={22} className={isActive ? 'fill-[#E6F0FF]' : ''} strokeWidth={isActive ? 2.5 : 2} />
              <span className={`text-[10px] mt-1 ${isActive ? 'font-bold' : 'font-medium'}`}>
                {tab.label}
              </span>
              {isActive && <div className="w-1 h-1 rounded-full bg-[#0055FF] mt-0.5" />}
            </button>
          );
        })}
      </div>

    </div>
  );
}