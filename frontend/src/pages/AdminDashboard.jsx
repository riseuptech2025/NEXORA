import { useState, useEffect } from 'react';
import { useNavigate, Link, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Building2, LogOut, ShieldCheck } from 'lucide-react';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    navigate('/');
  };

  const navItems = [
    { icon: LayoutDashboard, label: 'Overview', path: '/dashboard' },
    { icon: Users, label: 'Users', path: '/dashboard/users' },
    { icon: Building2, label: 'Businesses', path: '/dashboard/businesses' },
  ];

  return (
    <div className="min-h-screen flex bg-[#F4F7FE]">
      {/* Sidebar */}
      <aside className="w-64 bg-[#031A4A] text-white flex flex-col">
        <div className="p-6 flex items-center gap-3 border-b border-white/10">
          <ShieldCheck size={28} className="text-[#00A3FF]" />
          <div>
            <h1 className="font-bold text-lg leading-none">Nexora</h1>
            <span className="text-[10px] text-[#00A3FF] uppercase tracking-widest">Admin Panel</span>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map(item => {
            const isActive = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition ${isActive ? 'bg-[#00A3FF] text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}>
                <item.icon size={20} />
                <span className="font-semibold text-sm">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-xl transition">
            <LogOut size={20} /> <span className="font-semibold text-sm">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}