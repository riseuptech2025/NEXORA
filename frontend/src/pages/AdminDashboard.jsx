import { useNavigate, Link, Outlet, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Users, Building2, LogOut, ShieldCheck, ShieldAlert, UserCog,
} from 'lucide-react';
import { MessageSquare } from 'lucide-react';


export default function AdminDashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const role = localStorage.getItem('admin_role') || 'admin';
  const name = localStorage.getItem('admin_name') || 'Admin';
  const isSuperAdmin = role === 'superadmin';

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_role');
    localStorage.removeItem('admin_name');
    navigate('/');
  };

  const navItems = [
    { icon: LayoutDashboard, label: 'Overview', path: '/dashboard' },
    { icon: Users, label: 'Users', path: '/dashboard/users' },
    { icon: Building2, label: 'Businesses', path: '/dashboard/businesses' },
    ...(isSuperAdmin
      ? [{ icon: UserCog, label: 'Admins', path: '/dashboard/admins' }]
      : []),
    { icon: MessageSquare, label: 'Feedback', path: '/dashboard/feedback' }
  ];

  const isActive = (path) =>
    path === '/dashboard'
      ? location.pathname === '/dashboard'
      : location.pathname.startsWith(path);

  return (
    <div className="min-h-screen flex bg-[#F4F7FE]">
      <aside className="w-64 bg-[#031A4A] text-white flex flex-col">
        <div className="p-6 flex items-center gap-3 border-b border-white/10">
          <ShieldCheck size={28} className="text-[#00A3FF]" />
          <div>
            <h1 className="font-bold text-lg leading-none">Nexora</h1>
            <span className="text-[10px] text-[#00A3FF] uppercase tracking-widest">
              {isSuperAdmin ? 'Super Admin' : 'Admin Panel'}
            </span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                  active
                    ? 'bg-[#00A3FF] text-white'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <item.icon size={20} />
                <span className="font-semibold text-sm">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2">
          <div className="px-4 py-2 flex items-center gap-2 text-xs text-gray-300">
            {isSuperAdmin ? (
              <ShieldAlert size={14} className="text-amber-400" />
            ) : (
              <ShieldCheck size={14} className="text-[#00A3FF]" />
            )}
            <span className="truncate">{name}</span>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-xl transition"
          >
            <LogOut size={20} /> <span className="font-semibold text-sm">Logout</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 p-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}