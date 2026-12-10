import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Building2, Search } from 'lucide-react';
import { api } from '../lib/api';

export default function Companies() {
  const navigate = useNavigate();
  const token = localStorage.getItem('nexora_token');
  const [q, setQ] = useState('');
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getBusinesses(q, token)
      .then((result) => setCompanies(Array.isArray(result) ? result : []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [q, token]);

  return (
    <div className="max-w-4xl mx-auto p-4 py-6">
      <div className="flex items-center gap-3 mb-5">
        <button onClick={() => navigate(-1)} className="p-2 rounded-full bg-white shadow"><ArrowLeft size={18} /></button>
        <h1 className="text-xl font-bold flex items-center gap-2"><Building2 size={20} className="text-[#00A3FF]" /> Companies</h1>
      </div>
      <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-3 py-2.5 mb-4">
        <Search size={16} className="text-gray-400" />
        <input value={q} onChange={(event) => setQ(event.target.value)} placeholder="Search companies…" className="flex-1 text-sm outline-none" />
      </div>
      {loading ? (
        <p className="text-sm text-gray-400 text-center py-10">Loading companies…</p>
      ) : companies.length === 0 ? (
        <p className="text-sm text-gray-400 text-center py-10">No companies found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {companies.map((company) => (
            <button key={company._id} onClick={() => navigate(`/company/${company._id}`)} className="flex items-center gap-3 bg-white border border-gray-100 rounded-2xl p-4 text-left hover:shadow-md">
              <img src={company.logoUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(company.brandName)}`} alt="" className="w-14 h-14 rounded-2xl object-cover border border-gray-200" />
              <div className="min-w-0"><p className="font-bold text-gray-900 truncate">{company.brandName || company.legalName}</p><p className="text-xs text-gray-500 truncate">{company.businessCategory || 'Company'} • {company.followers?.length || 0} followers</p></div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
