import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; // <-- Import Link
import API from '../lib/api';
import { CheckCircle, XCircle, Clock } from 'lucide-react';

export default function ManageBusinesses() {
  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBusinesses = () => {
    API.get('/manage/businesses').then(res => {
      setBusinesses(res.data);
      setLoading(false);
    });
  };

  useEffect(() => { fetchBusinesses(); }, []);

  const handleStatusChange = async (id, status) => {
    await API.put(`/manage/businesses/${id}/status`, { status });
    fetchBusinesses();
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Manage Businesses</h1>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-gray-500 font-bold text-xs uppercase">
            <tr>
              <th className="px-6 py-4">Company</th>
              <th className="px-6 py-4">Owner</th>
              <th className="px-6 py-4">App ID</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {businesses.map(b => (
              <tr key={b._id} className="hover:bg-gray-50">
                {/* CLICKABLE COMPANY NAME */}
                <td className="px-6 py-4">
                  <Link 
                    to={`/dashboard/businesses/${b._id}`} 
                    className="font-bold text-[#00A3FF] hover:underline hover:text-blue-700 transition"
                  >
                    {b.brandName || b.legalName || 'Unnamed Company'}
                  </Link>
                </td>
                <td className="px-6 py-4 text-gray-600">{b.owner?.name || 'Unknown'}</td>
                <td className="px-6 py-4 font-mono text-xs">{b.applicationId}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold flex items-center w-max gap-1 ${
                    b.status === 'Verified' ? 'bg-green-50 text-green-600' : 
                    b.status === 'Rejected' ? 'bg-red-50 text-red-600' : 'bg-amber-50 text-amber-600'
                  }`}>
                    {b.status === 'Verified' ? <CheckCircle size={14}/> : b.status === 'Rejected' ? <XCircle size={14}/> : <Clock size={14}/>}
                    {b.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {b.status === 'Pending' && (
                    <div className="flex gap-2">
                      <button onClick={() => handleStatusChange(b._id, 'Verified')} className="bg-green-500 text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-green-600">Approve</button>
                      <button onClick={() => handleStatusChange(b._id, 'Rejected')} className="bg-red-500 text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-red-600">Reject</button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}