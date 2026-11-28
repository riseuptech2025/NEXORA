import { useEffect, useState } from 'react';
import API from '../lib/api';
import {
  UserCog, Plus, ShieldAlert, ShieldCheck, Trash2, X, Loader2,
} from 'lucide-react';

export default function ManageAdmins() {
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'admin' });

  const myRole = localStorage.getItem('admin_role');

  const load = () => {
    setLoading(true);
    setError('');
    API.get('/manage/admins')
      .then((res) => setAdmins(res.data))
      .catch((err) => setError(err.response?.data?.error || 'Failed to load admins'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setCreating(true);
    setError('');
    try {
      await API.post('/manage/admins', form);
      setShowCreate(false);
      setForm({ name: '', email: '', password: '', role: 'admin' });
      load();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create admin');
    } finally {
      setCreating(false);
    }
  };

  const changeRole = async (id, role) => {
    if (!window.confirm(`Change role to ${role}?`)) return;
    try {
      await API.put(`/manage/admins/${id}/role`, { role });
      load();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to change role');
    }
  };

  const toggleBlock = async (id) => {
    if (!window.confirm('Toggle block status for this admin?')) return;
    try {
      await API.put(`/manage/admins/${id}/block`);
      load();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to update');
    }
  };

  const remove = async (id) => {
    if (!window.confirm('Permanently delete this admin account? This cannot be undone.')) return;
    try {
      await API.delete(`/manage/admins/${id}`);
      load();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to delete');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <UserCog className="text-[#00A3FF]" /> Manage Admins
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Create and manage admin accounts. Only super admins can access this page.
          </p>
        </div>
        <button
          onClick={() => setShowCreate(true)}
          className="flex items-center gap-2 bg-[#00A3FF] text-white px-4 py-2.5 rounded-xl font-bold text-sm hover:bg-blue-600 transition shadow-md"
        >
          <Plus size={18} /> New Admin
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-xl text-sm mb-4">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-16 text-gray-400">
          <Loader2 className="animate-spin" size={24} />
        </div>
      ) : admins.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center text-gray-400 italic border border-gray-100">
          No admin accounts yet.
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-500 font-bold text-xs uppercase">
              <tr>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Created By</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {admins.map((a) => (
                <tr key={a._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-bold text-gray-900">{a.name}</td>
                  <td className="px-6 py-4 text-gray-600">{a.email}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1 ${
                      a.adminRole === 'superadmin'
                        ? 'bg-amber-50 text-amber-700'
                        : 'bg-blue-50 text-blue-700'
                    }`}>
                      {a.adminRole === 'superadmin'
                        ? <><ShieldAlert size={12} /> Super Admin</>
                        : <><ShieldCheck size={12} /> Admin</>}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      a.isBlocked ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'
                    }`}>
                      {a.isBlocked ? 'Blocked' : 'Active'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-500 text-xs">
                    {a.createdBy?.name || 'System'}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2 flex-wrap">
                      {a.adminRole === 'admin' ? (
                        <button
                          onClick={() => changeRole(a._id, 'superadmin')}
                          className="text-xs font-bold text-amber-600 hover:underline"
                        >
                          Promote
                        </button>
                      ) : (
                        <button
                          onClick={() => changeRole(a._id, 'admin')}
                          className="text-xs font-bold text-blue-600 hover:underline"
                        >
                          Demote
                        </button>
                      )}
                      <button
                        onClick={() => toggleBlock(a._id)}
                        className="text-xs font-bold text-gray-600 hover:underline"
                      >
                        {a.isBlocked ? 'Unblock' : 'Block'}
                      </button>
                      <button
                        onClick={() => remove(a._id)}
                        className="text-xs font-bold text-red-600 hover:underline inline-flex items-center gap-1"
                      >
                        <Trash2 size={12} /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Create modal */}
      {showCreate && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 relative">
            <button
              onClick={() => setShowCreate(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700"
            >
              <X size={20} />
            </button>
            <h2 className="text-xl font-bold mb-4">Create New Admin</h2>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Name</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-[#00A3FF]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Email</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-[#00A3FF]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
                  Password (min 8 chars)
                </label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-[#00A3FF]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Role</label>
                <select
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-[#00A3FF]"
                >
                  <option value="admin">Admin</option>
                  <option value="superadmin">Super Admin</option>
                </select>
              </div>
              <button
                type="submit"
                disabled={creating}
                className="w-full bg-[#00A3FF] text-white py-3 rounded-xl font-bold hover:bg-blue-600 transition disabled:opacity-60"
              >
                {creating ? 'Creating…' : 'Create Admin'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}