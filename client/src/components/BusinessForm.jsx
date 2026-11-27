import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight, ChevronLeft, Upload, CheckCircle2, Loader2,
  Building2, FileText, MapPin, User, Briefcase, ClipboardList,
  ShieldCheck, Sparkles, Image as ImageIcon, AlertCircle
} from 'lucide-react';
import { api } from '../lib/api';

// ✅ Moved OUTSIDE the component to prevent re-mount on every keystroke
const Input = ({ label, name, type = 'text', required = false, placeholder = '', value, onChange, icon: Icon }) => (
  <div className="mb-4 group">
    <label className="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1.5">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <div className="relative">
      {Icon && (
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#00A3FF] transition-colors">
          <Icon size={16} />
        </div>
      )}
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={`w-full bg-white border border-gray-200 rounded-xl ${Icon ? 'pl-10' : 'pl-4'} pr-4 py-3 text-sm text-gray-800 placeholder:text-gray-400 focus:border-[#00A3FF] focus:ring-4 focus:ring-[#00A3FF]/10 outline-none transition-all`}
      />
    </div>
  </div>
);

const Select = ({ label, name, options, required = false, value, onChange, icon: Icon }) => (
  <div className="mb-4 group">
    <label className="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1.5">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <div className="relative">
      {Icon && (
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#00A3FF] transition-colors pointer-events-none">
          <Icon size={16} />
        </div>
      )}
      <select
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className={`w-full bg-white border border-gray-200 rounded-xl ${Icon ? 'pl-10' : 'pl-4'} pr-10 py-3 text-sm text-gray-800 focus:border-[#00A3FF] focus:ring-4 focus:ring-[#00A3FF]/10 outline-none transition-all appearance-none cursor-pointer`}
      >
        <option value="">Select...</option>
        {options.map(opt => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
      <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
        <ChevronRight size={16} className="rotate-90" />
      </div>
    </div>
  </div>
);

const Textarea = ({ label, name, rows = 3, placeholder = '', value, onChange, required = false }) => (
  <div className="mb-4">
    <label className="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1.5">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <textarea
      name={name}
      value={value}
      onChange={onChange}
      rows={rows}
      placeholder={placeholder}
      required={required}
      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder:text-gray-400 focus:border-[#00A3FF] focus:ring-4 focus:ring-[#00A3FF]/10 outline-none transition-all resize-none"
    />
  </div>
);

const steps = [
  { label: 'Account Type', icon: Building2 },
  { label: 'Company Info', icon: FileText },
  { label: 'Classification', icon: Briefcase },
  { label: 'Address', icon: MapPin },
  { label: 'Representative', icon: User },
  { label: 'Documents', icon: ClipboardList },
  { label: 'Services', icon: Sparkles },
  { label: 'Review', icon: ShieldCheck },
  { label: 'Submit', icon: CheckCircle2 },
];

export default function BusinessForm({ onSuccess }) {
  const token = localStorage.getItem('nexora_token');
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    accountType: '', countryOfRegistration: 'Nepal', userRole: '',
    legalName: '', brandName: '', registrationNumber: '', registrationDate: '', panNumber: '',
    isVatRegistered: false, vatNumber: '', companyEmail: '', contactNumber: '', website: '', logoUrl: '', establishmentYear: '',
    businessCategory: '', businessSubcategory: '', industrySector: '', description: '', employeeCount: '', companySize: '', productsServices: '', operatingAreas: '',
    country: 'Nepal', province: '', district: '', municipality: '', wardNumber: '', tole: '', buildingNumber: '', fullAddress: '', googleMapsLocation: '',
    repFullName: '', repJobTitle: '', repMobile: '', repEmail: '', repRelationship: '', idDocType: '', idDocNumber: '', idDocUrl: '', isAuthorized: true, authLetterUrl: '',
    documents: { registrationCertUrl: '', panCertUrl: '', vatCertUrl: '', licenseUrl: '', authLetterUrl: '', partnershipDeedUrl: '', addressProofUrl: '' },
    services: [], hiringStatus: '', lookingForRoles: [],
    declarations: { truth: false, ownership: false, authorization: false, verification: false, terms: false, privacy: false }
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleDocChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, documents: { ...prev.documents, [name]: value } }));
  };

  const handleServiceToggle = (service) => {
    setFormData(prev => {
      const services = prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service];
      return { ...prev, services };
    });
  };

  const handleDeclarationToggle = (key) => {
    setFormData(prev => ({
      ...prev,
      declarations: { ...prev.declarations, [key]: !prev.declarations[key] }
    }));
  };

  const handleFileUpload = async (e, fieldName, isDocument = false) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      setUploading(true);
      const res = await api.uploadBusinessDoc(file, token);
      if (isDocument) {
        handleDocChange({ target: { name: fieldName, value: res.url } });
      } else {
        handleChange({ target: { name: fieldName, value: res.url } });
      }
    } catch (err) {
      setError('Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const nextStep = () => {
    setError('');
    setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
  };
  const prevStep = () => {
    setError('');
    setCurrentStep(prev => Math.max(prev - 1, 0));
  };

  const handleSubmit = async () => {
    const allDeclared = Object.values(formData.declarations).every(Boolean);
    if (!allDeclared) return setError('Please accept all declarations to submit.');

    try {
      setLoading(true);
      setError('');
      const res = await api.registerBusiness(formData, token);
      onSuccess(res.business);
    } catch (err) {
      setError(err.message || 'Submission failed');
    } finally {
      setLoading(false);
    }
  };

  const progress = useMemo(
    () => ((currentStep + 1) / steps.length) * 100,
    [currentStep]
  );

  const CurrentIcon = steps[currentStep].icon;

  return (
    <div className="max-w-3xl mx-auto p-4 py-8">

      {/* Progress header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00A3FF] to-[#0055FF] flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
              <CurrentIcon size={18} />
            </div>
            <div>
              <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                Step {currentStep + 1} of {steps.length}
              </p>
              <h2 className="text-sm font-bold text-gray-900">{steps[currentStep].label}</h2>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-[#00A3FF]">{Math.round(progress)}%</p>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Complete</p>
          </div>
        </div>

        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-[#00A3FF] to-[#0055FF] rounded-full"
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
          />
        </div>

        {/* Step dots */}
        <div className="flex justify-between mt-3">
          {steps.map((s, i) => {
            const Icon = s.icon;
            const done = i < currentStep;
            const active = i === currentStep;
            return (
              <div key={s.label} className="flex flex-col items-center gap-1 flex-1">
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition-all ${
                    done ? 'bg-green-500 text-white'
                    : active ? 'bg-[#00A3FF] text-white ring-4 ring-[#00A3FF]/20'
                    : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {done ? <CheckCircle2 size={12} /> : <Icon size={11} />}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Error banner */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mb-4 bg-red-50 text-red-700 p-3 rounded-xl text-sm font-semibold border border-red-100 flex items-center gap-2"
          >
            <AlertCircle size={16} /> {error}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Card */}
      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl shadow-gray-200/40 border border-gray-100 min-h-[420px] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-50 to-transparent rounded-full -translate-y-20 translate-x-20 pointer-events-none" />

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className="relative"
          >

            {/* STEP 1: Account Type */}
            {currentStep === 0 && (
              <div>
                <StepHeader
                  title="Choose Your Account Type"
                  subtitle="Tell us what kind of organization you're registering."
                />
                <Select
                  label="Account Type" name="accountType" required icon={Building2}
                  value={formData.accountType} onChange={handleChange}
                  options={[
                    'Registered Company', 'Registered Partnership Firm', 'Sole Proprietorship / Private Firm',
                    'NGO / INGO', 'Cooperative', 'Educational Institution', 'Government Organization',
                    'Unregistered Business / Startup', 'Individual Employer'
                  ]}
                />
                <Input
                  label="Country of Registration" name="countryOfRegistration" required icon={MapPin}
                  value={formData.countryOfRegistration} onChange={handleChange}
                />
                <Select
                  label="Your Role" name="userRole" required icon={User}
                  value={formData.userRole} onChange={handleChange}
                  options={[
                    'Owner', 'Director', 'HR Manager', 'Admin', 'Authorized Representative', 'Other'
                  ]}
                />
              </div>
            )}

            {/* STEP 2: Company Info */}
            {currentStep === 1 && (
              <div>
                <StepHeader
                  title="Tell Us About Your Company"
                  subtitle="Basic legal and brand information."
                />
                <Input label="Legal Company Name" name="legalName" required icon={Building2} value={formData.legalName} onChange={handleChange} />
                <Input label="Brand / Display Name" name="brandName" required icon={Sparkles} value={formData.brandName} onChange={handleChange} />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input label="Registration Number" name="registrationNumber" required value={formData.registrationNumber} onChange={handleChange} />
                  <Input label="Registration Date" name="registrationDate" type="date" required value={formData.registrationDate} onChange={handleChange} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input label="PAN Number" name="panNumber" required value={formData.panNumber} onChange={handleChange} />
                  <Input label="Establishment Year" name="establishmentYear" required value={formData.establishmentYear} onChange={handleChange} />
                </div>

                <label className="flex items-center gap-3 mb-4 cursor-pointer">
                  <input
                    type="checkbox" name="isVatRegistered"
                    checked={formData.isVatRegistered} onChange={handleChange}
                    className="w-4 h-4 text-[#00A3FF] rounded focus:ring-2 focus:ring-[#00A3FF]/30"
                  />
                  <span className="text-sm font-semibold text-gray-700">Is your company VAT registered?</span>
                </label>

                {formData.isVatRegistered && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                    <Input label="VAT Number" name="vatNumber" value={formData.vatNumber} onChange={handleChange} />
                  </motion.div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input label="Company Email" name="companyEmail" type="email" required value={formData.companyEmail} onChange={handleChange} />
                  <Input label="Contact Number" name="contactNumber" required value={formData.contactNumber} onChange={handleChange} />
                </div>
                <Input label="Company Website (Optional)" name="website" value={formData.website} onChange={handleChange} />

                <div className="mb-4">
                  <label className="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1.5">
                    Company Logo (Optional)
                  </label>
                  <div className="flex items-center gap-4">
                    {formData.logoUrl ? (
                      <img src={formData.logoUrl} alt="Logo" className="w-14 h-14 rounded-xl object-cover border border-gray-200" />
                    ) : (
                      <div className="w-14 h-14 rounded-xl bg-gray-50 border border-dashed border-gray-300 flex items-center justify-center text-gray-400">
                        <ImageIcon size={20} />
                      </div>
                    )}
                    <label className="cursor-pointer bg-gray-50 border border-gray-200 px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-gray-100 transition">
                      <Upload size={16} /> {formData.logoUrl ? 'Change Logo' : 'Upload Logo'}
                      <input type="file" className="hidden" onChange={(e) => handleFileUpload(e, 'logoUrl')} accept="image/*" />
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: Classification */}
            {currentStep === 2 && (
              <div>
                <StepHeader
                  title="What Does Your Company Do?"
                  subtitle="Help us understand your business."
                />
                <Input label="Main Business Category" name="businessCategory" icon={Briefcase} value={formData.businessCategory} onChange={handleChange} />
                <Input label="Business Subcategory" name="businessSubcategory" value={formData.businessSubcategory} onChange={handleChange} />
                <Input label="Industry / Sector" name="industrySector" value={formData.industrySector} onChange={handleChange} />
                <Textarea
                  label="Company Description" name="description"
                  value={formData.description} onChange={handleChange}
                  placeholder="Briefly describe what your company does..."
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Select
                    label="Number of Employees" name="employeeCount"
                    value={formData.employeeCount} onChange={handleChange}
                    options={['1-10', '11-50', '51-200', '200+']}
                  />
                  <Select
                    label="Company Size" name="companySize"
                    value={formData.companySize} onChange={handleChange}
                    options={['1–5 Employees', '6–10 Employees', '11–50 Employees', '51–200 Employees', '201–500 Employees', '500+ Employees']}
                  />
                </div>
                <Input label="Products / Services Offered" name="productsServices" value={formData.productsServices} onChange={handleChange} />
                <Input label="Business Operating Areas" name="operatingAreas" value={formData.operatingAreas} onChange={handleChange} />
              </div>
            )}

            {/* STEP 4: Address */}
            {currentStep === 3 && (
              <div>
                <StepHeader
                  title="Where Is Your Company Located?"
                  subtitle="Your registered office address."
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input label="Country" name="country" required icon={MapPin} value={formData.country} onChange={handleChange} />
                  <Input label="Province / State" name="province" required value={formData.province} onChange={handleChange} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input label="District" name="district" required value={formData.district} onChange={handleChange} />
                  <Input label="Municipality / Rural Municipality" name="municipality" required value={formData.municipality} onChange={handleChange} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input label="Ward Number" name="wardNumber" required value={formData.wardNumber} onChange={handleChange} />
                  <Input label="Tole / Street" name="tole" required value={formData.tole} onChange={handleChange} />
                </div>
                <Input label="House / Building Number (Optional)" name="buildingNumber" value={formData.buildingNumber} onChange={handleChange} />
                <Input label="Full Office Address" name="fullAddress" required value={formData.fullAddress} onChange={handleChange} />
                <Input label="Google Maps Location (Optional)" name="googleMapsLocation" value={formData.googleMapsLocation} onChange={handleChange} />
              </div>
            )}

            {/* STEP 5: Representative */}
            {currentStep === 4 && (
              <div>
                <StepHeader
                  title="Who Is Managing This Account?"
                  subtitle="Authorized representative details."
                />
                <Input label="Full Name" name="repFullName" required icon={User} value={formData.repFullName} onChange={handleChange} />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input label="Job Title / Designation" name="repJobTitle" required value={formData.repJobTitle} onChange={handleChange} />
                  <Input label="Mobile Number" name="repMobile" required value={formData.repMobile} onChange={handleChange} />
                </div>
                <Input label="Official Email Address" name="repEmail" type="email" required value={formData.repEmail} onChange={handleChange} />
                <Input label="Relationship with Company" name="repRelationship" value={formData.repRelationship} onChange={handleChange} />
                <Select
                  label="Identity Document Type" name="idDocType"
                  value={formData.idDocType} onChange={handleChange}
                  options={['Citizenship', 'Passport', 'Driving License', 'National ID']}
                />
                <Input label="Identity Document Number" name="idDocNumber" value={formData.idDocNumber} onChange={handleChange} />

                <label className="flex items-center gap-3 mt-2 cursor-pointer">
                  <input
                    type="checkbox" name="isAuthorized"
                    checked={formData.isAuthorized} onChange={handleChange}
                    className="w-4 h-4 text-[#00A3FF] rounded focus:ring-2 focus:ring-[#00A3FF]/30"
                  />
                  <span className="text-sm font-semibold text-gray-700">
                    I am authorized to manage this company account
                  </span>
                </label>
              </div>
            )}

            {/* STEP 6: Documents */}
            {currentStep === 5 && (
              <div>
                <StepHeader
                  title="Upload Your Company Documents"
                  subtitle="Official documents required to verify your company."
                />

                <div className="space-y-3">
                  {[
                    { key: 'registrationCertUrl', label: 'Business Registration Certificate', req: true },
                    { key: 'panCertUrl', label: 'PAN Certificate', req: true },
                    { key: 'vatCertUrl', label: 'VAT Certificate', req: false },
                    { key: 'licenseUrl', label: 'Sector-specific Operating License', req: false },
                    { key: 'authLetterUrl', label: 'Authorized Representative Letter', req: false },
                    { key: 'partnershipDeedUrl', label: 'Partnership Deed', req: false },
                    { key: 'addressProofUrl', label: 'Office Address Proof', req: false },
                  ].map(doc => {
                    const uploaded = !!formData.documents[doc.key];
                    return (
                      <div
                        key={doc.key}
                        className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                          uploaded
                            ? 'bg-green-50/50 border-green-200'
                            : 'bg-gray-50 border-gray-100'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                            uploaded ? 'bg-green-100 text-green-600' : 'bg-white text-gray-400 border border-gray-200'
                          }`}>
                            {uploaded ? <CheckCircle2 size={16} /> : <FileText size={16} />}
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-gray-800 truncate">
                              {doc.label} {doc.req && <span className="text-red-500">*</span>}
                            </p>
                            <p className={`text-xs ${uploaded ? 'text-green-600 font-semibold' : 'text-gray-400'}`}>
                              {uploaded ? 'Uploaded' : 'PDF, JPG, or PNG'}
                            </p>
                          </div>
                        </div>
                        <label className="cursor-pointer bg-white border border-gray-200 px-4 py-2 rounded-lg text-xs font-bold hover:bg-gray-50 transition shrink-0 ml-3">
                          {uploaded ? 'Replace' : 'Upload'}
                          <input
                            type="file" className="hidden"
                            onChange={(e) => handleFileUpload(e, doc.key, true)}
                            accept=".pdf,.jpg,.jpeg,.png"
                          />
                        </label>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 7: Services */}
            {currentStep === 6 && (
              <div>
                <StepHeader
                  title="What Would You Like to Use?"
                  subtitle="Select the Nexora services for your company."
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-6">
                  {[
                    { label: 'Nexora Work', desc: 'Hire employees, interns & freelancers' },
                    { label: 'Nexora Business', desc: 'Manage company operations & employees' },
                    { label: 'Nexora Marketplace', desc: 'Sell products & manage orders' },
                    { label: 'Nexora Social', desc: 'Create company posts & build your brand' },
                    { label: 'Nexora Learn', desc: 'Provide training & skill development' },
                    { label: 'Nexora Advertising', desc: 'Promote products & services' },
                  ].map(service => {
                    const key = service.label;
                    const checked = formData.services.includes(key);
                    return (
                      <label
                        key={key}
                        className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                          checked
                            ? 'border-[#00A3FF] bg-blue-50/50 ring-2 ring-[#00A3FF]/10'
                            : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => handleServiceToggle(key)}
                          className="mt-0.5 w-4 h-4 text-[#00A3FF] rounded focus:ring-2 focus:ring-[#00A3FF]/30"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-gray-800">{service.label}</p>
                          <p className="text-xs text-gray-500">{service.desc}</p>
                        </div>
                      </label>
                    );
                  })}
                </div>

                <Select
                  label="Are you currently hiring?" name="hiringStatus"
                  value={formData.hiringStatus} onChange={handleChange}
                  options={['Yes', 'No', 'Planning to hire soon']}
                />
              </div>
            )}

            {/* STEP 8: Review & Declaration */}
            {currentStep === 7 && (
              <div>
                <StepHeader
                  title="Review Your Information"
                  subtitle="Please verify everything before submitting."
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                  <ReviewRow label="Legal Name" value={formData.legalName} />
                  <ReviewRow label="Brand Name" value={formData.brandName} />
                  <ReviewRow label="Company Email" value={formData.companyEmail} />
                  <ReviewRow label="Contact Number" value={formData.contactNumber} />
                  <ReviewRow label="Category" value={formData.businessCategory} />
                  <ReviewRow label="Country" value={formData.country} />
                </div>

                <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <ShieldCheck size={16} className="text-[#00A3FF]" /> Declarations
                </h3>
                <div className="space-y-2">
                  {[
                    { key: 'truth', text: 'All information provided is true and accurate.' },
                    { key: 'ownership', text: 'Uploaded documents belong to the mentioned company.' },
                    { key: 'authorization', text: 'I am authorized to create and manage this account.' },
                    { key: 'verification', text: 'I authorize Nexora to verify the submitted information.' },
                    { key: 'terms', text: 'I agree to Nexora\'s Company Account Terms and Conditions.' },
                    { key: 'privacy', text: 'I agree to Nexora\'s Privacy Policy and Document Verification Policy.' },
                  ].map(dec => (
                    <label
                      key={dec.key}
                      className="flex items-start gap-3 cursor-pointer p-2.5 rounded-lg hover:bg-gray-50 transition"
                    >
                      <input
                        type="checkbox"
                        checked={formData.declarations[dec.key]}
                        onChange={() => handleDeclarationToggle(dec.key)}
                        className="mt-0.5 w-4 h-4 text-[#00A3FF] rounded focus:ring-2 focus:ring-[#00A3FF]/30"
                      />
                      <span className="text-sm text-gray-600">{dec.text}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 9: Final Submission */}
            {currentStep === 8 && (
              <div className="text-center py-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                  className="w-24 h-24 bg-gradient-to-br from-[#00A3FF] to-[#0055FF] rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-blue-500/30"
                >
                  <CheckCircle2 size={44} className="text-white" />
                </motion.div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Ready to Submit</h2>
                <p className="text-gray-500 mb-8 max-w-md mx-auto text-sm">
                  Your application is ready. Our verification team will review your information and notify you about the result.
                </p>
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="bg-gradient-to-r from-[#031A4A] to-[#003B99] text-white px-8 py-3.5 rounded-xl font-bold text-base hover:shadow-xl hover:shadow-blue-900/20 transition disabled:opacity-50 flex items-center justify-center gap-2 mx-auto"
                >
                  {loading ? (
                    <><Loader2 className="animate-spin" size={20} /> Submitting...</>
                  ) : (
                    <><Sparkles size={18} /> Submit Application</>
                  )}
                </button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Nav buttons */}
      <div className="flex justify-between mt-6">
        <button
          onClick={prevStep}
          disabled={currentStep === 0 || loading}
          className="px-6 py-3 rounded-xl font-bold text-gray-600 border border-gray-200 bg-white hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2 transition"
        >
          <ChevronLeft size={18} /> Previous
        </button>

        {currentStep < 8 && (
          <button
            onClick={nextStep}
            disabled={uploading}
            className="px-6 py-3 rounded-xl font-bold text-white bg-gradient-to-r from-[#00A3FF] to-[#0055FF] hover:shadow-lg hover:shadow-blue-500/30 flex items-center gap-2 transition disabled:opacity-60"
          >
            Next Step <ChevronRight size={18} />
          </button>
        )}
      </div>
    </div>
  );
}

/* ---------- Small presentational helpers (also outside component) ---------- */

function StepHeader({ title, subtitle }) {
  return (
    <div className="mb-6">
      <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
      {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
    </div>
  );
}

function ReviewRow({ label, value }) {
  return (
    <div className="bg-gray-50 border border-gray-100 rounded-xl p-3">
      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{label}</p>
      <p className="text-sm font-semibold text-gray-800 mt-0.5 break-words">
        {value || <span className="text-gray-300 font-normal italic">Not provided</span>}
      </p>
    </div>
  );
}