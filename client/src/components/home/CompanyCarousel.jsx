import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2 } from 'lucide-react';
import { api } from '../../lib/api';

export default function CompanyCarousel() {
  const navigate = useNavigate();
  const token = localStorage.getItem('nexora_token');
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getTrendingCompanies(token)
      .then((result) => setCompanies(Array.isArray(result) ? result : []))
      .catch((error) => console.error('companies load failed:', error))
      .finally(() => setLoading(false));
  }, [token]);

  return (
    <section className="mb-6">
      <div className="flex items-center justify-between mb-2 px-1">
        <h2 className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
          <Building2 size={15} className="text-[#00A3FF]" /> Companies on Nexora
        </h2>
        <button onClick={() => navigate('/companies')} className="text-[11px] font-bold text-[#00A3FF]">See all →</button>
      </div>
      {loading ? (
        <p className="text-xs text-gray-400 px-1 py-3">Loading companies…</p>
      ) : companies.length === 0 ? (
        <p className="text-xs text-gray-400 px-1 py-3">No companies yet. Businesses will appear here once registered.</p>
      ) : (
        <div className="flex gap-3 overflow-x-auto hide-scrollbar py-1">
          {companies.map((company) => (
            <button key={company._id} onClick={() => navigate(`/company/${company._id}`)} className="flex flex-col items-center shrink-0 w-24 p-2 rounded-2xl bg-white border border-gray-100 hover:shadow transition">
              <img src={company.logoUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(company.brandName)}`} alt="" className="w-14 h-14 rounded-2xl object-cover border border-gray-200" />
              <span className="text-[10px] font-bold text-gray-800 mt-1.5 truncate w-full text-center">{company.brandName}</span>
              <span className="text-[9px] text-gray-400">{company.followerCount || 0} followers</span>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
