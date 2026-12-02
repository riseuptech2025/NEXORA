import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import API from '../lib/api';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setError('');
  try {
    const { data } = await API.post('/auth/login', form);
    localStorage.setItem('admin_token', data.token);
    localStorage.setItem('admin_role', data.admin.role);
    localStorage.setItem('admin_name', data.admin.name);
    navigate('/dashboard');
  } catch (err) {
    setError(err.response?.data?.error || 'Login failed');
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#031A4A] p-4 relative overflow-hidden">
      {/* Animated background gradients */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-[#00A3FF]/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-[#00A3FF]/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00A3FF]/5 rounded-full blur-[150px]" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Main Card */}
      <div className="relative w-full max-w-md z-10">
        {/* Glow effect behind card */}
        <div className="absolute -inset-1 bg-gradient-to-r from-[#00A3FF]/40 via-[#00A3FF]/10 to-[#00A3FF]/40 rounded-[2rem] blur-xl opacity-60" />

        <div className="relative bg-white/95 backdrop-blur-xl p-8 rounded-[2rem] shadow-2xl border border-white/20">
          {/* Logo & Header */}
          <div className="flex flex-col items-center mb-8">
            <div className="relative mb-5">
              <div className="absolute inset-0 bg-[#00A3FF]/20 rounded-full blur-xl scale-150" />
              <div className="relative w-24 h-24 bg-white rounded-2xl flex items-center justify-center shadow-lg border border-gray-100 p-3">
                <img
                  src="/logo.png"
                  alt="Nexora Logo"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
              Nexora Admin
            </h1>
            <div className="flex items-center gap-2 mt-2">
              <span className="h-px w-6 bg-gradient-to-r from-transparent to-[#00A3FF]" />
              <p className="text-[#00A3FF] text-xs font-semibold uppercase tracking-[0.2em]">
                Authorized Personnel Only
              </p>
              <span className="h-px w-6 bg-gradient-to-l from-transparent to-[#00A3FF]" />
            </div>
          </div>

          {/* Security badge */}
          <div className="flex items-center gap-2 bg-blue-50/80 border border-blue-100 rounded-xl px-4 py-2.5 mb-6">
            <ShieldAlert size={16} className="text-[#00A3FF] shrink-0" />
            <p className="text-[11px] text-gray-600 font-medium leading-tight">
              This is a secure area. All login attempts are monitored and logged.
            </p>
          </div>

          {/* Error */}
          {error && (
            <div className="flex items-center gap-2 bg-red-50 border border-red-100 text-red-600 p-3 rounded-xl text-sm mb-5 text-center font-semibold animate-shake">
              <ShieldAlert size={16} className="shrink-0" />
              <span className="flex-1">{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div className="group">
              <label className="block text-xs font-semibold text-gray-500 mb-1.5 ml-1 uppercase tracking-wide">
                Admin Email
              </label>
              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#00A3FF] transition-colors"
                />
                <input
                  type="email"
                  placeholder="admin@nexora.com"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-gray-50/80 border border-gray-200 rounded-xl pl-12 pr-4 py-3.5 text-gray-800 outline-none focus:bg-white focus:border-[#00A3FF] focus:ring-4 focus:ring-[#00A3FF]/10 transition-all placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* Password */}
            <div className="group">
              <label className="block text-xs font-semibold text-gray-500 mb-1.5 ml-1 uppercase tracking-wide">
                Password
              </label>
              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#00A3FF] transition-colors"
                />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  required
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full bg-gray-50/80 border border-gray-200 rounded-xl pl-12 pr-12 py-3.5 text-gray-800 outline-none focus:bg-white focus:border-[#00A3FF] focus:ring-4 focus:ring-[#00A3FF]/10 transition-all placeholder:text-gray-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#00A3FF] transition-colors"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full bg-gradient-to-r from-[#00A3FF] to-[#0077CC] text-white py-3.5 rounded-xl font-bold hover:shadow-lg hover:shadow-[#00A3FF]/30 transition-all disabled:opacity-70 disabled:cursor-not-allowed overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-[#00C2FF] to-[#00A3FF] opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative flex items-center justify-center gap-2">
                {loading ? (
                  <>
                    <svg
                      className="animate-spin h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                    Authenticating...
                  </>
                ) : (
                  <>
                    Login as Admin
                    <ArrowRight
                      size={18}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </>
                )}
              </span>
            </button>
          </form>

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-gray-100">
            <p className="text-center text-[11px] text-gray-400 leading-relaxed">
              Protected by Nexora Security Systems.
              <br />
              <span className="text-gray-400/70">
                © {new Date().getFullYear()} Nexora Inc. All rights reserved.
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Custom shake animation */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px); }
          75% { transform: translateX(4px); }
        }
        .animate-shake {
          animation: shake 0.3s ease-in-out;
        }
      `}</style>
    </div>
  );
}