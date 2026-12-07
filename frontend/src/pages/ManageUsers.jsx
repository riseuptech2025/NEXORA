import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../lib/api';
import { ShieldAlert, ShieldCheck, Loader2 } from 'lucide-react';

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchUsers = () => {
    setLoading(true);
    setError('');
    API.get('/manage/users')
      .then((res) => setUsers(res.data))
      .catch((err) => {
        console.error('[fetchUsers]', err);
        setError(err.response?.data?.error || err.message || 'Failed to load users');
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchUsers(); }, []);

  const toggleBlock = async (id, currentlyBlocked) => {
    if (!window.confirm(`Are you sure you want to ${currentlyBlocked ? 'unblock' : 'block'} this user?`)) return;
    try {
      const res = await API.put(`/manage/users/${id}/block`);
      setUsers((prev) =>
        prev.map((u) => (u._id === id ? { ...u, isBlocked: res.data.isBlocked } : u))
      );
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to update');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16 text-gray-400">
        <Loader2 className="animate-spin mr-2" size={20} /> Loading users…
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl">
        <p className="font-bold mb-1">Could not load users</p>
        <p className="text-sm">{error}</p>
        <button
          onClick={fetchUsers}
          className="mt-3 w-full sm:w-auto bg-red-500 text-white px-4 py-2.5 rounded-lg text-sm font-bold"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="px-4 sm:px-0">
      {/* Header */}
      <div className="flex items-baseline justify-between mb-5">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
          Manage Users{' '}
          <span className="text-sm font-normal text-gray-400">({users.length})</span>
        </h1>
      </div>

      {users.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 sm:p-12 text-center text-gray-400 italic border border-gray-100">
          No users registered yet.
        </div>
      ) : (
        <>
          {/* ===== Mobile: Card list (< md) ===== */}
          <div className="md:hidden space-y-3">
            {users.map((u) => (
              <div
                key={u._id}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4"
              >
                {/* Top row: name + status badge */}
                <div className="flex items-start justify-between gap-3 mb-1">
                  <Link
                    to={`/dashboard/users/${u._id}`}
                    className="font-bold text-[#00A3FF] hover:underline text-base leading-tight break-words min-w-0"
                  >
                    {u.name || 'Unnamed'}
                  </Link>
                  <span
                    className={`shrink-0 px-2.5 py-1 rounded-full text-[11px] font-bold inline-flex items-center gap-1 ${
                      u.isBlocked ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'
                    }`}
                  >
                    {u.isBlocked ? <ShieldAlert size={11} /> : <ShieldCheck size={11} />}
                    {u.isBlocked ? 'Blocked' : 'Active'}
                  </span>
                </div>

                {/* Email */}
                <p className="text-sm text-gray-600 break-all mb-1">{u.email}</p>

                {/* Joined date */}
                <p className="text-xs text-gray-400 mb-3">
                  Joined {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : '—'}
                </p>

                {/* Action button — full width, thumb-friendly */}
                <button
                  onClick={() => toggleBlock(u._id, u.isBlocked)}
                  className={`w-full min-h-[44px] rounded-xl text-sm font-bold transition-colors ${
                    u.isBlocked
                      ? 'bg-green-50 text-green-700 active:bg-green-100'
                      : 'bg-red-50 text-red-600 active:bg-red-100'
                  }`}
                >
                  {u.isBlocked ? 'Unblock User' : 'Block User'}
                </button>
              </div>
            ))}
          </div>

          {/* ===== Desktop: Table (md+) ===== */}
          <div className="hidden md:block bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-500 font-bold text-xs uppercase">
                <tr>
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4">Joined</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {users.map((u) => (
                  <tr key={u._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <Link
                        to={`/dashboard/users/${u._id}`}
                        className="font-bold text-[#00A3FF] hover:underline"
                      >
                        {u.name || 'Unnamed'}
                      </Link>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{u.email}</td>
                    <td className="px-6 py-4 text-gray-500 text-xs">
                      {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : '—'}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1 ${
                          u.isBlocked ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'
                        }`}
                      >
                        {u.isBlocked ? <ShieldAlert size={12} /> : <ShieldCheck size={12} />}
                        {u.isBlocked ? 'Blocked' : 'Active'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => toggleBlock(u._id, u.isBlocked)}
                        className="text-xs font-bold text-gray-700 hover:underline"
                      >
                        {u.isBlocked ? 'Unblock' : 'Block'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}