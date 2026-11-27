import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, CheckCircle, Clock, XCircle, Building2, MapPin, 
  User, FileText, Briefcase, ExternalLink, Image as ImageIcon
} from 'lucide-react';
import API from '../lib/api';

export default function BusinessDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [business, setBusiness] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get(`/manage/businesses/${id}`)
      .then(res => setBusiness(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, [id]);

  const updateStatus = async (status) => {
    await API.put(`/manage/businesses/${id}/status`, { status });
    setBusiness({ ...business, status });
  };

  if (loading) return <div className="p-8 text-center text-gray-500">Loading...</div>;
  if (!business) return <div className="p-8 text-center text-red-500">Business not found</div>;

  const docs = business.documents || {};

  const Section = ({ title, icon: Icon, children }) => (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
        <Icon size={20} className="text-[#00A3FF]" /> {title}
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
        {children}
      </div>
    </div>
  );

  const Field = ({ label, value }) => (
    <div>
      <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">{label}</p>
      <p className="font-medium mt-1">{value || <span className="text-gray-400 italic">Not Provided</span>}</p>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto pb-12">
      {/* Header */}
      <button onClick={() => navigate('/dashboard/businesses')} className="mb-6 flex items-center gap-2 text-gray-600 font-bold hover:text-[#00A3FF] transition">
        <ArrowLeft size={20} /> Back to Businesses
      </button>

      {/* Top Banner Card */}
      <div className="bg-gradient-to-br from-[#031A4A] to-[#0055FF] rounded-3xl p-8 text-white shadow-xl relative overflow-hidden mb-8">
        {/* Background Pattern (Optional) */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl -mr-20 -mt-20" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#00A3FF] rounded-full blur-3xl -ml-10 -mb-10" />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          
          {/* Company Identity & Logo */}
          <div className="flex items-center gap-5">
            {/* Logo Container */}
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-white shadow-lg flex items-center justify-center overflow-hidden border-4 border-white/20 shrink-0">
              {business.logoUrl ? (
                <img 
                  src={business.logoUrl} 
                  alt={business.brandName} 
                  className="w-full h-full object-cover" 
                />
              ) : (
                <ImageIcon size={32} className="text-gray-300" />
              )}
            </div>
            
            {/* Identity Details */}
            <div>
              <h1 className="text-2xl md:text-3xl font-bold mb-1">
                {business.brandName || business.legalName}
              </h1>
              <p className="text-blue-200 text-sm md:text-base">
                {business.businessCategory || 'Business Account'}
              </p>
              <p className="text-xs font-mono mt-2 bg-white/10 px-2 py-1 rounded inline-block border border-white/20">
                ID: {business.applicationId}
              </p>
            </div>
          </div>

          {/* Status & Actions */}
          <div className="flex flex-col items-start md:items-end gap-3 w-full md:w-auto">
            <span className={`px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-2 shadow-sm ${
              business.status === 'Verified' ? 'bg-green-500 text-white' : 
              business.status === 'Rejected' ? 'bg-red-500 text-white' : 'bg-amber-500 text-white'
            }`}>
              {business.status === 'Verified' ? <CheckCircle size={16}/> : business.status === 'Rejected' ? <XCircle size={16}/> : <Clock size={16}/>}
              {business.status}
            </span>
            
            {business.status === 'Pending' && (
              <div className="flex gap-2 w-full md:w-auto mt-2">
                <button 
                  onClick={() => updateStatus('Verified')} 
                  className="flex-1 md:flex-none bg-green-500 text-white px-6 py-2 rounded-xl text-sm font-bold hover:bg-green-600 transition shadow-md"
                >
                  Approve
                </button>
                <button 
                  onClick={() => updateStatus('Rejected')} 
                  className="flex-1 md:flex-none bg-red-500 text-white px-6 py-2 rounded-xl text-sm font-bold hover:bg-red-600 transition shadow-md"
                >
                  Reject
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Owner Info */}
      <Section title="Account Owner" icon={User}>
        <Field label="Owner Name" value={business.owner?.name} />
        <Field label="Owner Email" value={business.owner?.email} />
        <Field label="Owner Coins" value={`${business.owner?.coins || 0} NXC`} />
        <Field label="Joined Date" value={business.owner?.createdAt ? new Date(business.owner.createdAt).toLocaleDateString() : null} />
      </Section>

      {/* Step 1 & 2: Basic Info */}
      <Section title="Company Information" icon={Building2}>
        <Field label="Account Type" value={business.accountType} />
        <Field label="Legal Name" value={business.legalName} />
        <Field label="Brand Name" value={business.brandName} />
        <Field label="Registration Number" value={business.registrationNumber} />
        <Field label="Registration Date" value={business.registrationDate ? new Date(business.registrationDate).toLocaleDateString() : null} />
        <Field label="PAN Number" value={business.panNumber} />
        <Field label="VAT Registered" value={business.isVatRegistered ? `Yes (${business.vatNumber || 'No Number'})` : 'No'} />
        <Field label="Company Email" value={business.companyEmail} />
        <Field label="Contact Number" value={business.contactNumber} />
        <Field label="Website" value={business.website} />
        <Field label="Establishment Year" value={business.establishmentYear} />
        <Field label="User Role" value={business.userRole} />
      </Section>

      {/* Step 3: Classification */}
      <Section title="Business Classification" icon={Briefcase}>
        <Field label="Main Category" value={business.businessCategory} />
        <Field label="Subcategory" value={business.businessSubcategory} />
        <Field label="Industry Sector" value={business.industrySector} />
        <Field label="Company Size" value={business.companySize} />
        <Field label="Employee Count" value={business.employeeCount} />
        <Field label="Products/Services" value={business.productsServices} />
        <Field label="Operating Areas" value={business.operatingAreas} />
        <div className="md:col-span-2">
          <Field label="Description" value={business.description} />
        </div>
      </Section>

      {/* Step 4: Address */}
      <Section title="Company Address" icon={MapPin}>
        <Field label="Country" value={business.country} />
        <Field label="Province" value={business.province} />
        <Field label="District" value={business.district} />
        <Field label="Municipality" value={business.municipality} />
        <Field label="Ward Number" value={business.wardNumber} />
        <Field label="Tole/Street" value={business.tole} />
        <Field label="Building Number" value={business.buildingNumber} />
        <Field label="Full Address" value={business.fullAddress} />
        <div className="md:col-span-2">
          <Field label="Google Maps" value={business.googleMapsLocation} />
        </div>
      </Section>

      {/* Step 5: Representative */}
      <Section title="Authorized Representative" icon={User}>
        <Field label="Full Name" value={business.repFullName} />
        <Field label="Job Title" value={business.repJobTitle} />
        <Field label="Mobile Number" value={business.repMobile} />
        <Field label="Official Email" value={business.repEmail} />
        <Field label="Relationship" value={business.repRelationship} />
        <Field label="ID Document Type" value={business.idDocType} />
        <Field label="ID Document Number" value={business.idDocNumber} />
        <Field label="Authorized?" value={business.isAuthorized ? 'Yes' : 'No'} />
      </Section>

      {/* Step 6: Documents */}
      <Section title="Uploaded Documents" icon={FileText}>
        {[
          { key: 'registrationCertUrl', label: 'Registration Certificate' },
          { key: 'panCertUrl', label: 'PAN Certificate' },
          { key: 'vatCertUrl', label: 'VAT Certificate' },
          { key: 'licenseUrl', label: 'Operating License' },
          { key: 'authLetterUrl', label: 'Authorization Letter' },
          { key: 'partnershipDeedUrl', label: 'Partnership Deed' },
          { key: 'addressProofUrl', label: 'Address Proof' },
        ].map(doc => (
          <div key={doc.key} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg border border-gray-100">
            <span className="text-sm font-medium">{doc.label}</span>
            {docs[doc.key] ? (
              <a href={docs[doc.key]} target="_blank" rel="noreferrer" className="text-xs font-bold text-[#00A3FF] flex items-center gap-1 hover:underline">
                View <ExternalLink size={12} />
              </a>
            ) : (
              <span className="text-xs text-gray-400 italic">Not Uploaded</span>
            )}
          </div>
        ))}
      </Section>
      
      {/* Step 7: Services */}
      <Section title="Nexora Services Selected" icon={CheckCircle}>
        <div className="md:col-span-2 flex flex-wrap gap-2">
          {business.services?.length > 0 ? business.services.map(s => (
            <span key={s} className="bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1.5 rounded-full">{s}</span>
          )) : <span className="text-gray-400 italic text-sm">No services selected</span>}
        </div>
        <Field label="Hiring Status" value={business.hiringStatus} />
      </Section>

    </div>
  );
}