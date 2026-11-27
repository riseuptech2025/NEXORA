import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Mail,
  Sparkles,
  Eye,
  EyeOff,
} from 'lucide-react';
import TermsAndConditions from '../components/TermsAndConditions';

// --- Animations ---
const fadeInUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4 } } };
const slideVariants = {
  enter: (direction) => ({ x: direction > 0 ? 50 : -50, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction) => ({ x: direction < 0 ? 50 : -50, opacity: 0 }),
};
const staggerContainer = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };

function AnimatedLogo({ size = 'md' }) {
  const dims = size === 'md' ? 'w-[120px] h-[120px]' : 'w-[200px] h-[200px]';
  return (
    <motion.div variants={fadeInUp} className={`relative ${dims} mx-auto`}>
      <div className="absolute inset-0 rounded-full bg-[#00A3FF]/20 blur-2xl scale-150" />
      <div className={`relative ${dims} rounded-full border-2 border-[#00A3FF] shadow-[0_0_30px_rgba(0,163,255,0.4)] flex items-center justify-center bg-[#0A1C4F] z-20 overflow-hidden`}>
        <img src="/logo.png" alt="Logo" className="w-[92%] h-[92%] object-contain" />
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: 'linear' }} className="absolute w-[130%] h-[60%] border border-[#00A3FF]/40 rounded-[100%]" />
        <motion.div animate={{ rotate: -360 }} transition={{ duration: 15, repeat: Infinity, ease: 'linear' }} className="absolute w-[150%] h-[80%] border border-[#00A3FF]/20 rounded-[100%]" />
      </div>
    </motion.div>
  );
}

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();

  // State
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [showTerms, setShowTerms] = useState(false);

  // Form Data
  const [formData, setFormData] = useState({
    name: '', email: '', password: '',
    gender: '', dob: '', address: 'Launiya, Tilathi-Koiladi, Saptari, Madhesh Province, Nepal',
    education: '', occupation: '', skills: '', company: '', website: '',
    otp: '',
    referralCode: ''
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  // Navigation
  const nextStep = () => { setError(''); setSuccessMsg(''); setDirection(1); setStep((s) => Math.min(s + 1, 5)); };
  const prevStep = () => { setError(''); setSuccessMsg(''); setDirection(-1); setStep((s) => Math.max(s - 1, 1)); };

  // Validations
  const validateStep1 = () => {
    if (!formData.name || !formData.email || !formData.password) {
      setError('Please fill all basic fields.');
      return false;
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return false;
    }
    if (!acceptedTerms) {
      setError('Please accept the Terms & Conditions to continue.');
      return false;
    }
    return true;
  };

  const handleNextClick = () => {
    if (step === 1 && !validateStep1()) return;
    if (step === 4 && !formData.otp) {
      setError('Please enter the OTP sent to your email.');
      return;
    }
    nextStep();
  };

  // Step 4: Send OTP
  const handleSendOtp = async () => {
    if (!formData.email) {
      setError('Email is missing. Go back to step 1.');
      return;
    }
    setIsSendingOtp(true);
    setError('');
    setSuccessMsg('');
    try {
      await api.requestOTP(formData.email);
      setSuccessMsg(`OTP sent successfully to ${formData.email}. Check your inbox!`);
    } catch (err) {
      setError(err.message || 'Failed to send OTP');
    } finally {
      setIsSendingOtp(false);
    }
  };

  // Step 5: Final Submit
  const handleSubmit = async () => {
    setIsSubmitting(true);
    setError('');
    try {
      const formattedData = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        gender: formData.gender || undefined,
        dob: formData.dob || undefined,
        address: formData.address || undefined,
        education: formData.education || undefined,
        occupation: formData.occupation || undefined,
        company: formData.company || undefined,
        website: formData.website || undefined,
        referralCode: formData.referralCode || undefined,
        skills: formData.skills ? formData.skills.split(',').map(s => s.trim()).filter(Boolean) : []
      };

      await signup(formattedData);
      navigate('/home', { replace: true });
    } catch (err) {
      console.error("Signup Error Details:", err);
      setError(err.message || 'Signup failed. Please check the fields.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[100dvh] bg-[#020B2D] text-white relative overflow-hidden flex items-center justify-center px-4 py-8 md:py-12">
      {/* Background FX */}
      <div className="absolute top-0 left-0 w-full h-[55vh] bg-gradient-to-b from-[#061B50] to-transparent pointer-events-none z-0" />
      <div className="absolute top-[10%] -left-20 w-[400px] h-[400px] bg-[#003B99]/30 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-[10%] -right-20 w-[350px] h-[350px] bg-[#00A3FF]/10 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Main Split Card */}
      <motion.div
        initial="hidden" animate="visible" variants={fadeInUp}
        className="relative z-10 w-full max-w-5xl bg-[#061B50]/70 backdrop-blur-2xl border border-[#00A3FF]/20 rounded-3xl shadow-[0_20px_80px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col md:flex-row"
      >
        {/* ================= LEFT PANEL (Desktop Branding) ================= */}
        <div className="hidden md:flex w-[40%] bg-[#031A4A] p-10 flex-col justify-center relative overflow-hidden border-r border-[#00A3FF]/20">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#0A1C4F]/50 to-transparent pointer-events-none" />

          <div className="relative z-10 text-center space-y-6">
            <AnimatedLogo size="lg" />

            <div className="space-y-2">
              <h2 className="text-3xl font-extrabold tracking-[0.15em] text-transparent bg-clip-text bg-gradient-to-b from-white via-blue-100 to-[#00A3FF] drop-shadow-[0_0_15px_rgba(0,163,255,0.5)]">
                NEXORA
              </h2>
              <div className="flex items-center justify-center gap-3">
                <div className="h-[1px] w-8 bg-gradient-to-r from-transparent to-[#00A3FF]/60" />
                <span className="text-[#00A3FF] text-[10px] tracking-[0.3em] font-semibold uppercase">by Riseup-Tech</span>
                <div className="h-[1px] w-8 bg-gradient-to-l from-transparent to-[#00A3FF]/60" />
              </div>
            </div>

            <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto">
              Join the fastest growing platform. Create your account to unlock endless opportunities.
            </p>
          </div>
        </div>

        {/* ================= RIGHT PANEL (Form) ================= */}
        <div className="w-full md:w-[60%] flex flex-col relative">

          {/* Progress Bar */}
          <div className="w-full h-1.5 bg-[#0A1C4F] flex">
            {[1, 2, 3, 4, 5].map((s) => (
              <div key={s} className={`flex-1 transition-all duration-500 ${step >= s ? 'bg-gradient-to-r from-blue-500 to-[#00A3FF]' : 'bg-transparent'}`} />
            ))}
          </div>

          <div className="p-8 md:p-10 flex-1 flex flex-col justify-between">

            {/* Mobile Logo */}
            <div className="md:hidden mb-6">
              <AnimatedLogo size="md" />
            </div>

            <div className="mb-6">
              <h1 className="text-2xl md:text-3xl font-bold">Create Account</h1>
              <p className="text-gray-400 text-sm mt-1">Step {step} of 5</p>
            </div>

            {/* Error/Success Messages */}
            {error && (
              <div className="mb-4 text-xs bg-red-500/10 border border-red-500/40 text-red-300 rounded-lg px-3 py-2 text-center">
                {error}
              </div>
            )}
            {successMsg && (
              <div className="mb-4 text-xs bg-green-500/10 border border-green-500/40 text-green-300 rounded-lg px-3 py-2 text-center flex items-center justify-center gap-2">
                <CheckCircle2 size={14} /> {successMsg}
              </div>
            )}

            {/* Form Steps Container */}
            <div className="relative min-h-[280px]">
              <AnimatePresence custom={direction} mode="wait">
                <motion.div
                  key={step} custom={direction} variants={slideVariants}
                  initial="enter" animate="center" exit="exit"
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="w-full flex flex-col gap-4"
                >
                  {/* ================= STEP 1 ================= */}
                  {step === 1 && (
                    <>
                      <input name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} className="w-full bg-[#0A1C4F] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#00A3FF] transition" />
                      <input name="email" type="email" placeholder="Email Address" value={formData.email} onChange={handleChange} className="w-full bg-[#0A1C4F] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#00A3FF] transition" />

                      {/* Password with show/hide toggle */}
                      <div className="relative">
                        <input
                          name="password"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Password (min 6 chars)"
                          value={formData.password}
                          onChange={handleChange}
                          className="w-full bg-[#0A1C4F] border border-white/10 rounded-xl px-4 py-3 pr-12 outline-none focus:border-[#00A3FF] transition"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((v) => !v)}
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                          aria-pressed={showPassword}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#00A3FF] transition-colors focus:outline-none"
                        >
                          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                      </div>

                      {/* Terms & Conditions Checkbox */}
                      <label className="flex items-start gap-3 text-xs text-gray-300 cursor-pointer select-none mt-1">
                        <input
                          type="checkbox"
                          checked={acceptedTerms}
                          onChange={(e) => setAcceptedTerms(e.target.checked)}
                          className="mt-0.5 w-4 h-4 rounded border-white/20 bg-[#0A1C4F] accent-[#00A3FF] cursor-pointer"
                        />
                        <span className="leading-relaxed">
                          I agree to the{' '}
                          <button
                            type="button"
                            onClick={() => setShowTerms(true)}
                            className="text-[#00A3FF] font-semibold hover:underline"
                          >
                            Terms &amp; Conditions
                          </button>{' '}
                          and Privacy Policy.
                        </span>
                      </label>
                    </>
                  )}

                  {/* ================= STEP 2 ================= */}
                  {step === 2 && (
                    <>
                      <select name="gender" value={formData.gender} onChange={handleChange} className="w-full bg-[#0A1C4F] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#00A3FF] text-white appearance-none">
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                      <input name="dob" type="date" value={formData.dob} onChange={handleChange} className="w-full bg-[#0A1C4F] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#00A3FF] text-gray-300" />

                      {/* Fixed Nepal Address */}
                      <div className="bg-[#0A1C4F] border border-white/10 rounded-xl p-4">
                        <label className="text-[10px] text-gray-400 uppercase tracking-wider mb-2 block">Address (Defaulted)</label>
                        <p className="text-sm font-medium leading-relaxed">
                          Launiya, Tilathi-Koiladi<br />
                          Saptari, Madhesh Province<br />
                          Nepal
                        </p>
                      </div>
                    </>
                  )}

                  {/* ================= STEP 3 ================= */}
                  {step === 3 && (
                    <>
                      <div className="flex items-center gap-2 mb-2">
                        <Sparkles size={16} className="text-[#00A3FF]" />
                        <p className="text-xs text-[#00A3FF] font-semibold uppercase tracking-wider">All fields are optional</p>
                      </div>
                      <input name="education" placeholder="Education (e.g., B.Tech)" value={formData.education} onChange={handleChange} className="w-full bg-[#0A1C4F] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#00A3FF] transition" />
                      <input name="occupation" placeholder="Occupation" value={formData.occupation} onChange={handleChange} className="w-full bg-[#0A1C4F] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#00A3FF] transition" />
                      <input name="skills" placeholder="Skills (comma separated)" value={formData.skills} onChange={handleChange} className="w-full bg-[#0A1C4F] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#00A3FF] transition" />
                      <input name="company" placeholder="Company Name" value={formData.company} onChange={handleChange} className="w-full bg-[#0A1C4F] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#00A3FF] transition" />
                      <input name="website" placeholder="Portfolio / Website" value={formData.website} onChange={handleChange} className="w-full bg-[#0A1C4F] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#00A3FF] transition" />
                    </>
                  )}

                  {/* ================= STEP 4 ================= */}
                  {step === 4 && (
                    <div className="flex flex-col items-center text-center space-y-4">
                      <div className="w-16 h-16 bg-[#00A3FF]/10 rounded-full flex items-center justify-center mb-2 shadow-[0_0_20px_rgba(0,163,255,0.2)]">
                        <Mail size={32} className="text-[#00A3FF]" />
                      </div>
                      <h3 className="font-semibold text-lg">Verify your Email</h3>
                      <p className="text-xs text-gray-400">We will send a 6-digit code to <br /> <strong className="text-white">{formData.email}</strong></p>

                      <button type="button" onClick={handleSendOtp} disabled={isSendingOtp} className="text-xs font-semibold text-[#00A3FF] hover:text-white transition underline underline-offset-4 py-2">
                        {isSendingOtp ? 'Sending...' : 'Click to Send OTP Code'}
                      </button>

                      <input name="otp" maxLength="6" placeholder="Enter 6-digit OTP" value={formData.otp} onChange={handleChange} className="w-full bg-[#0A1C4F] border border-white/10 rounded-xl px-4 py-3 text-center tracking-[0.5em] font-bold text-lg outline-none focus:border-[#00A3FF] mt-2" />
                    </div>
                  )}

                  {/* ================= STEP 5 ================= */}
                  {step === 5 && (
                    <div className="flex flex-col items-center text-center space-y-4 pt-6">
                      <ShieldCheck size={48} className="text-green-400" />
                      <h3 className="font-semibold text-xl">Almost there!</h3>
                      <p className="text-xs text-gray-400 mb-4">Do you have a referral code?</p>

                      <input name="referralCode" placeholder="Referral Code (Optional)" value={formData.referralCode} onChange={handleChange} className="w-full bg-[#0A1C4F] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#00A3FF] text-center uppercase tracking-wider" />
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation Buttons */}
            <div className="flex gap-4 mt-8 pt-4 border-t border-white/10">
              {step > 1 && (
                <button onClick={prevStep} className="w-1/3 py-3 rounded-xl border border-white/20 text-white font-semibold hover:bg-white/5 transition flex items-center justify-center gap-2">
                  <ArrowLeft size={16} /> Back
                </button>
              )}

              {step < 5 ? (
                <button onClick={handleNextClick} className="flex-1 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-[#00A3FF] text-white font-bold shadow-lg hover:opacity-90 transition flex items-center justify-center gap-2">
                  Next Step <ArrowRight size={16} />
                </button>
              ) : (
                <button onClick={handleSubmit} disabled={isSubmitting} className="flex-1 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-400 text-white font-bold shadow-lg hover:opacity-90 transition disabled:opacity-50 flex items-center justify-center gap-2">
                  {isSubmitting ? 'Creating...' : 'Complete Signup'} <CheckCircle2 size={16} />
                </button>
              )}
            </div>

            {/* Login Link */}
            <div className="text-center mt-6">
              <p className="text-xs text-gray-400">
                Already have an account? <Link to="/login" className="text-[#00A3FF] font-semibold hover:underline">Sign in</Link>
              </p>
            </div>

          </div>
        </div>
      </motion.div>

      {/* Terms & Conditions Modal */}
      <TermsAndConditions
        isOpen={showTerms}
        onClose={() => setShowTerms(false)}
        onAccept={() => setAcceptedTerms(true)}
      />
    </div>
  );
}