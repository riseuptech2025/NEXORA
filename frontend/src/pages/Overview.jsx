import { useState, useEffect } from 'react';
import { Users, Building2, FileText, CheckCircle } from 'lucide-react';
import API from '../lib/api';

export default function Overview() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    API.get('/manage/stats').then(res => setStats(res.data));
  }, []);

  if (!stats) return <div>Loading...</div>;

  const cards = [
    { title: 'Total Users', value: stats.totalUsers, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { title: 'Registered Businesses', value: stats.totalBusinesses, icon: Building2, color: 'text-purple-600', bg: 'bg-purple-50' },
    { title: 'Pending Verifications', value: stats.pendingBusinesses, icon: CheckCircle, color: 'text-amber-600', bg: 'bg-amber-50' },
    { title: 'Total Posts', value: stats.totalPosts, icon: FileText, color: 'text-green-600', bg: 'bg-green-50' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard Overview</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className={`w-14 h-14 rounded-full ${card.bg} ${card.color} flex items-center justify-center`}>
              <card.icon size={28} />
            </div>
            <div>
              <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">{card.title}</p>
              <h2 className="text-3xl font-extrabold text-gray-900">{card.value}</h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}