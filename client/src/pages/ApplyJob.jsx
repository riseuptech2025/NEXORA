import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, ArrowRight, CheckCircle2, Upload, Loader2, 
  User, MapPin, GraduationCap, Briefcase, FileText 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';

const steps = ["Basic", "Address", "Education", "Professional", "Specifics", "Documents"];

// --- MOVE THESE OUTSIDE THE COMPONENT TO FIX CURSOR JUMPING ---
const Input = ({ label, name, type = 'text', required = false, value, onChange, placeholder }) => (
  <div className="mb-4">
    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">{label} {required && '*'}</label>
    <input 
      type={type} 
      name={name} 
      value={value || ''} 
      onChange={onChange} 
      required={required} 
      placeholder={placeholder}
      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#00A3FF] outline-none transition" 
    />
  </div>
);

const Select = ({ label, name, options, required = false, value, onChange }) => (
  <div className="mb-4">
    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">{label} {required && '*'}</label>
    <select 
      name={name} 
      value={value || ''} 
      onChange={onChange} 
      required={required} 
      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#00A3FF] outline-none transition"
    >
      <option value="">Select...</option>
      {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
    </select>
  </div>
);

const TextArea = ({ label, name, value, onChange, placeholder, rows = 3, required = false }) => (
  <div className="mb-4">
    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">{label} {required && '*'}</label>
    <textarea 
      name={name} 
      value={value || ''} 
      onChange={onChange} 
      placeholder={placeholder}
      rows={rows} 
      required={required}
      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#00A3FF] outline-none resize-none transition"
    ></textarea>
  </div>
);

// --- MAIN COMPONENT ---
export default function ApplyJob() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const token = localStorage.getItem('nexora_token');

  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [offlineFiles, setOfflineFiles] = useState({});

  const [formData, setFormData] = useState({
    // Step 1
    fullName: user?.name || '', profilePictureUrl: '', dob: '', gender: '', email: user?.email || '', mobile: '', altMobile: '',
    // Step 2
    country: 'Nepal', province: '', district: '', municipality: '', wardNumber: '', currentAddress: '', permanentAddress: '',
    // Step 3
    educationLevel: '', institutionName: '', faculty: '', course: '', startYear: '', completionYear: '', currentEducationStatus: '', gpa: '', gradCertUrl: '', transcriptUrl: '',
    // Step 4
    experienceLevel: 'Fresher', currentStatus: '', totalExperience: '', currentCompany: '', previousPosition: '', previousResponsibilities: '', keySkills: '', techSkills: '', softSkills: '', certifications: '', portfolioUrl: '', linkedinUrl: '', githubUrl: '',
    // Step 5
    whyJoin: '', whyInterest: '', suitableForRole: '', expectedSalary: '', expectedStipend: '', availableDate: '', preferredWorkMode: 'On-site', preferredLocation: '', noticePeriod: '', additionalMessage: '',
    // Step 6
    resumeUrl: '', passportPhotoUrl: '', citizenshipUrl: '', academicDocsUrl: '', experienceLetterUrl: ''
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleFileUpload = async (e, fieldName) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      if (navigator.onLine) {
        const res = await api.uploadBusinessDoc(file, token);
        setFormData(prev => ({ ...prev, [fieldName]: res.url }));
      } else {
        setOfflineFiles(prev => ({ ...prev, [fieldName]: file }));
        setFormData(prev => ({ ...prev, [fieldName]: `offline:${fieldName}` }));
      }
    } catch (err) { 
      alert('Upload failed'); 
    } finally { 
      setUploading(false); 
    }
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 0));

  const handleSubmit = async () => {
    if (!formData.resumeUrl) return setError('Resume is required.');
    setIsSubmitting(true);
    setError('');
    try {
      const clientId = `application-${crypto.randomUUID()}`;
      const offlineApplication = {
        _id: `offline-${clientId}`,
        clientId,
        job: id,
        status: 'Pending',
      };
      await api.submitApplication(id, formData, token, offlineApplication, offlineFiles);
      alert('Application submitted successfully!');
      navigate('/work');
    } catch (err) {
      setError(err.message || 'Submission failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Moved inside so it can access `uploading` state
  const FileUpload = ({ label, name, required = false }) => (
    <div className="mb-4">
      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">{label} {required && '*'}</label>
      <div className="flex items-center gap-4">
        {formData[name] && <span className="text-xs text-green-600 font-bold flex items-center gap-1"><CheckCircle2 size={14} /> Uploaded</span>}
        <label className="cursor-pointer bg-gray-50 border border-gray-200 px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-gray-100 transition">
          {uploading ? <Loader2 className="animate-spin" size={16} /> : <Upload size={16} />} Upload
          <input type="file" className="hidden" onChange={(e) => handleFileUpload(e, name)} accept=".pdf,.jpg,.jpeg,.png" />
        </label>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F4F7FE] font-sans pb-24">
      {/* Header */}
      <div className="bg-white px-4 py-4 flex items-center gap-4 border-b border-gray-100 sticky top-0 z-50">
        <button onClick={() => navigate(-1)} className="p-2 bg-gray-50 rounded-full hover:bg-gray-100 transition">
          <ArrowLeft size={20} className="text-gray-700" />
        </button>
        <h1 className="text-lg font-bold text-gray-900">Apply for Job</h1>
      </div>

      <div className="max-w-3xl mx-auto p-4 mt-6">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-[10px] font-bold text-gray-500 mb-2 uppercase tracking-wide">
            <span>Step {currentStep + 1} of {steps.length}</span>
            <span>{steps[currentStep]}</span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-[#00A3FF]" 
              initial={{ width: 0 }} 
              animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }} 
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {error && <div className="mb-4 bg-red-50 text-red-600 p-3 rounded-xl text-sm font-bold border border-red-100">{error}</div>}

        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100 min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div 
              key={currentStep} 
              initial={{ opacity: 0, x: 20 }} 
              animate={{ opacity: 1, x: 0 }} 
              exit={{ opacity: 0, x: -20 }} 
              transition={{ duration: 0.3 }}
            >
              
              {/* STEP 1: Basic Details */}
              {currentStep === 0 && (
                <div>
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-2"><User size={20} className="text-[#00A3FF]" /> Basic Details</h2>
                  <Input label="Full Name" name="fullName" required value={formData.fullName} onChange={handleChange} />
                  <FileUpload label="Profile Picture" name="profilePictureUrl" />
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="Date of Birth" name="dob" type="date" required value={formData.dob} onChange={handleChange} />
                    <Select label="Gender" name="gender" options={['Male', 'Female', 'Other']} value={formData.gender} onChange={handleChange} />
                  </div>
                  <Input label="Email Address" name="email" type="email" required value={formData.email} onChange={handleChange} />
                  <Input label="Mobile Number" name="mobile" required value={formData.mobile} onChange={handleChange} />
                  <Input label="Alternative Contact (Optional)" name="altMobile" value={formData.altMobile} onChange={handleChange} />
                </div>
              )}

              {/* STEP 2: Address */}
              {currentStep === 1 && (
                <div>
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-2"><MapPin size={20} className="text-[#00A3FF]" /> Address Details</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="Country" name="country" required value={formData.country} onChange={handleChange} />
                    <Input label="Province" name="province" required value={formData.province} onChange={handleChange} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="District" name="district" required value={formData.district} onChange={handleChange} />
                    <Input label="Municipality" name="municipality" required value={formData.municipality} onChange={handleChange} />
                  </div>
                  <Input label="Ward Number" name="wardNumber" required value={formData.wardNumber} onChange={handleChange} />
                  <Input label="Current Address" name="currentAddress" required value={formData.currentAddress} onChange={handleChange} />
                  <Input label="Permanent Address" name="permanentAddress" value={formData.permanentAddress} onChange={handleChange} />
                </div>
              )}

              {/* STEP 3: Education */}
              {currentStep === 2 && (
                <div>
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-2"><GraduationCap size={20} className="text-[#00A3FF]" /> Educational Qualification</h2>
                  <Select label="Education Level" name="educationLevel" required options={['SEE', '+2', 'Bachelor', 'Master', 'PhD']} value={formData.educationLevel} onChange={handleChange} />
                  <Input label="Institution Name" name="institutionName" required value={formData.institutionName} onChange={handleChange} />
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="Faculty / Stream" name="faculty" value={formData.faculty} onChange={handleChange} />
                    <Input label="Course / Degree" name="course" value={formData.course} onChange={handleChange} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="Start Year" name="startYear" value={formData.startYear} onChange={handleChange} />
                    <Input label="Completion Year" name="completionYear" value={formData.completionYear} onChange={handleChange} />
                  </div>
                  <Select label="Current Status" name="currentEducationStatus" options={['Studying', 'Completed', 'Awaiting Results', 'Dropout']} value={formData.currentEducationStatus} onChange={handleChange} />
                  <Input label="GPA / Percentage" name="gpa" value={formData.gpa} onChange={handleChange} />
                  <div className="grid grid-cols-2 gap-4">
                    <FileUpload label="Graduation Certificate" name="gradCertUrl" />
                    <FileUpload label="Academic Transcript" name="transcriptUrl" />
                  </div>
                </div>
              )}

              {/* STEP 4: Professional Info */}
              {currentStep === 3 && (
                <div>
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-2"><Briefcase size={20} className="text-[#00A3FF]" /> Professional Information</h2>
                  <Select label="Experience Level" name="experienceLevel" options={['Fresher', 'Less than 1 Year', '1-2 Years', '2-5 Years', '5-10 Years', '10+ Years']} value={formData.experienceLevel} onChange={handleChange} />
                  <Input label="Current Employment Status" name="currentStatus" placeholder="e.g. Student, Unemployed" value={formData.currentStatus} onChange={handleChange} />
                  
                  {formData.experienceLevel !== 'Fresher' && (
                    <>
                      <Input label="Total Work Experience" name="totalExperience" value={formData.totalExperience} onChange={handleChange} />
                      <Input label="Current / Previous Company" name="currentCompany" value={formData.currentCompany} onChange={handleChange} />
                      <Input label="Previous Job Position" name="previousPosition" value={formData.previousPosition} onChange={handleChange} />
                      <TextArea label="Previous Responsibilities" name="previousResponsibilities" value={formData.previousResponsibilities} onChange={handleChange} />
                    </>
                  )}
                  
                  <Input label="Key Skills" name="keySkills" value={formData.keySkills} onChange={handleChange} />
                  <Input label="Technical Skills" name="techSkills" value={formData.techSkills} onChange={handleChange} />
                  <Input label="Soft Skills" name="softSkills" value={formData.softSkills} onChange={handleChange} />
                  <Input label="Certifications" name="certifications" value={formData.certifications} onChange={handleChange} />
                  <Input label="Portfolio URL" name="portfolioUrl" value={formData.portfolioUrl} onChange={handleChange} />
                  <Input label="LinkedIn Profile" name="linkedinUrl" value={formData.linkedinUrl} onChange={handleChange} />
                  <Input label="GitHub Profile" name="githubUrl" value={formData.githubUrl} onChange={handleChange} />
                </div>
              )}

              {/* STEP 5: Application Specifics */}
              {currentStep === 4 && (
                <div>
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-2"><FileText size={20} className="text-[#00A3FF]" /> Application Details</h2>
                  <TextArea label="Why do you want to join our company?" name="whyJoin" value={formData.whyJoin} onChange={handleChange} rows={2} />
                  <TextArea label="Why are you interested in this position?" name="whyInterest" value={formData.whyInterest} onChange={handleChange} rows={2} />
                  <TextArea label="What makes you suitable for this role?" name="suitableForRole" value={formData.suitableForRole} onChange={handleChange} rows={2} />
                  
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="Expected Salary (Job)" name="expectedSalary" value={formData.expectedSalary} onChange={handleChange} />
                    <Input label="Expected Stipend (Intern)" name="expectedStipend" value={formData.expectedStipend} onChange={handleChange} />
                  </div>
                  <Input label="Available Joining Date" name="availableDate" type="date" value={formData.availableDate} onChange={handleChange} />
                  
                  <div className="grid grid-cols-2 gap-4">
                    <Select label="Preferred Work Mode" name="preferredWorkMode" options={['On-site', 'Remote', 'Hybrid']} value={formData.preferredWorkMode} onChange={handleChange} />
                    <Input label="Preferred Location" name="preferredLocation" value={formData.preferredLocation} onChange={handleChange} />
                  </div>
                  <Input label="Notice Period" name="noticePeriod" value={formData.noticePeriod} onChange={handleChange} />
                  <TextArea label="Additional Message to Employer" name="additionalMessage" value={formData.additionalMessage} onChange={handleChange} rows={2} />
                </div>
              )}

              {/* STEP 6: Documents */}
              {currentStep === 5 && (
                <div>
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-2"><Upload size={20} className="text-[#00A3FF]" /> Upload Documents</h2>
                  <div className="space-y-4">
                    <FileUpload label="Updated CV / Resume" name="resumeUrl" required />
                    <FileUpload label="Passport-size Photo" name="passportPhotoUrl" />
                    <FileUpload label="Citizenship Certificate" name="citizenshipUrl" />
                    <FileUpload label="Academic Documents" name="academicDocsUrl" />
                    <FileUpload label="Work Experience Letter" name="experienceLetterUrl" />
                  </div>
                </div>
              )}

            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-6">
          <button 
            onClick={prevStep} 
            disabled={currentStep === 0 || isSubmitting} 
            className="px-6 py-3 rounded-xl font-bold text-gray-600 border border-gray-200 hover:bg-gray-50 disabled:opacity-50 flex items-center gap-2 transition"
          >
            <ArrowLeft size={18} /> Previous
          </button>
          
          {currentStep < steps.length - 1 ? (
            <button 
              onClick={nextStep} 
              className="px-6 py-3 rounded-xl font-bold text-white bg-[#00A3FF] hover:bg-blue-600 flex items-center gap-2 shadow-md transition"
            >
              Next Step <ArrowRight size={18} />
            </button>
          ) : (
            <button 
              onClick={handleSubmit} 
              disabled={isSubmitting} 
              className="px-6 py-3 rounded-xl font-bold text-white bg-green-500 hover:bg-green-600 flex items-center gap-2 shadow-md disabled:opacity-50 transition"
            >
              {isSubmitting ? <><Loader2 className="animate-spin" size={18} /> Submitting...</> : 'Submit Application'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}