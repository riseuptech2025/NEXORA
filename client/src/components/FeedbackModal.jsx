import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bug, Lightbulb, Star, MessageSquare, X, Upload, Loader2,
  CheckCircle2, ChevronLeft, AlertCircle,
} from 'lucide-react';
import { api } from '../lib/api';

const TYPES = [
  { id: 'bug', label: 'Report a Bug', icon: Bug, color: 'text-red-500', bg: 'bg-red-50', desc: 'Something is broken or not working' },
  { id: 'feature', label: 'Suggest a Feature', icon: Lightbulb, color: 'text-amber-500', bg: 'bg-amber-50', desc: 'An idea to make Nexora better' },
  { id: 'review', label: 'Write a Review', icon: Star, color: 'text-purple-500', bg: 'bg-purple-50', desc: 'Share your experience' },
  { id: 'general', label: 'General Feedback', icon: MessageSquare, color: 'text-blue-500', bg: 'bg-blue-50', desc: 'Anything else you want to say' },
];

const PRIORITIES = [
  { id: 'low',      label: 'Low',      color: 'bg-gray-100 text-gray-700 border-gray-200' },
  { id: 'medium',   label: 'Medium',   color: 'bg-blue-50 text-blue-700 border-blue-200' },
  { id: 'high',     label: 'High',     color: 'bg-orange-50 text-orange-700 border-orange-200' },
  { id: 'critical', label: 'Critical', color: 'bg-red-50 text-red-700 border-red-200' },
];

export default function FeedbackModal({ isOpen, onClose }) {
  const token = localStorage.getItem('nexora_token');
  const [step, setStep] = useState('type'); // 'type' | 'form' | 'success'
  const [feedbackType, setFeedbackType] = useState(null);
  const [form, setForm] = useState({
    title: '', description: '', rating: 0, priority: 'medium',
  });
  const [file, setFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const reset = () => {
    setStep('type');
    setFeedbackType(null);
    setForm({ title: '', description: '', rating: 0, priority: 'medium' });
    setFile(null);
    setError('');
  };

  const handleClose = () => {
    if (submitting) return;
    reset();
    onClose();
  };

  const handleSubmit = async () => {
    if (!form.title.trim()) return setError('Please add a title.');
    if (!form.description.trim()) return setError('Please add a description.');
    if (feedbackType === 'review' && !form.rating) return setError('Please choose a star rating.');

    setSubmitting(true);
    setError('');

    try {
      const fd = new FormData();
      fd.append('type', feedbackType);
      fd.append('title', form.title.trim());
      fd.append('description', form.description.trim());
      fd.append('priority', form.priority);
      if (form.rating) fd.append('rating', String(form.rating));
      if (file) fd.append('attachment', file);

      await api.submitFeedback(fd, token);
      setStep('success');
    } catch (err) {
      setError(err.message || 'Failed to submit feedback');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[200]"
          />
          <div className="fixed inset-0 z-[201] flex items-center justify-center p-3 sm:p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              className="pointer-events-auto bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[92vh] flex flex-col overflow-hidden"
            >
              {/* Header */}
              <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {step === 'form' && (
                    <button onClick={() => setStep('type')} className="p-1 rounded-lg hover:bg-gray-100">
                      <ChevronLeft size={18} />
                    </button>
                  )}
                  <h2 className="text-lg font-bold text-gray-900">
                    {step === 'type' && 'Share your feedback'}
                    {step === 'form' && TYPES.find(t => t.id === feedbackType)?.label}
                    {step === 'success' && 'Thank you!'}
                  </h2>
                </div>
                <button onClick={handleClose} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500">
                  <X size={20} />
                </button>
              </div>

              {/* Body */}
              <div className="p-5 overflow-y-auto flex-1">

                {/* STEP: pick type */}
                {step === 'type' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {TYPES.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => { setFeedbackType(t.id); setStep('form'); }}
                        className="flex items-start gap-3 p-4 rounded-xl border border-gray-100 hover:border-[#00A3FF] hover:bg-blue-50/40 text-left transition"
                      >
                        <div className={`w-10 h-10 rounded-xl ${t.bg} ${t.color} flex items-center justify-center shrink-0`}>
                          <t.icon size={18} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-gray-900">{t.label}</p>
                          <p className="text-[11px] text-gray-500 mt-0.5">{t.desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {/* STEP: form */}
                {step === 'form' && (
                  <div className="space-y-4">
                    {error && (
                      <div className="bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg px-3 py-2 flex items-center gap-2">
                        <AlertCircle size={14} /> {error}
                      </div>
                    )}

                    {/* Star rating for reviews */}
                    {feedbackType === 'review' && (
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">Your rating *</label>
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((n) => (
                            <button
                              key={n}
                              onClick={() => setForm({ ...form, rating: n })}
                              className="p-1"
                            >
                              <Star
                                size={26}
                                className={n <= form.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">Title *</label>
                      <input
                        value={form.title}
                        onChange={(e) => setForm({ ...form, title: e.target.value })}
                        placeholder="Short summary"
                        maxLength={120}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-[#00A3FF]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">Description *</label>
                      <textarea
                        value={form.description}
                        onChange={(e) => setForm({ ...form, description: e.target.value })}
                        placeholder="Tell us more..."
                        rows={4}
                        maxLength={2000}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-[#00A3FF] resize-none"
                      />
                      <p className="text-[10px] text-gray-400 mt-1">{form.description.length}/2000</p>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">Priority</label>
                      <div className="grid grid-cols-4 gap-1.5">
                        {PRIORITIES.map((p) => (
                          <button
                            key={p.id}
                            onClick={() => setForm({ ...form, priority: p.id })}
                            className={`py-2 rounded-lg text-xs font-bold border transition ${
                              form.priority === p.id ? p.color + ' ring-2 ring-[#00A3FF]/30' : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50'
                            }`}
                          >
                            {p.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">Attachment (optional)</label>
                      <label className="flex items-center gap-2 bg-gray-50 border border-dashed border-gray-300 rounded-xl px-3 py-2.5 cursor-pointer hover:bg-gray-100 text-sm">
                        <Upload size={16} className="text-gray-400" />
                        <span className="text-gray-600 truncate">{file ? file.name : 'Upload screenshot (max 5MB)'}</span>
                        <input
                          type="file"
                          className="hidden"
                          accept="image/*"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f && f.size > 5 * 1024 * 1024) return setError('File must be under 5MB.');
                            setFile(f || null);
                          }}
                        />
                      </label>
                    </div>
                  </div>
                )}

                {/* STEP: success */}
                {step === 'success' && (
                  <div className="text-center py-6">
                    <motion.div
                      initial={{ scale: 0 }} animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 240 }}
                      className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4"
                    >
                      <CheckCircle2 size={44} className="text-green-500" />
                    </motion.div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Thank you!</h3>
                    <p className="text-sm text-gray-500 leading-relaxed max-w-xs mx-auto">
                      Your feedback has been submitted successfully. Our team will review it and get back to you if needed.
                    </p>
                  </div>
                )}
              </div>

              {/* Footer */}
              {step === 'form' && (
                <div className="p-4 border-t border-gray-100 flex gap-2">
                  <button
                    onClick={() => setStep('type')}
                    className="flex-1 py-2.5 rounded-xl text-sm font-bold text-gray-600 bg-gray-100 hover:bg-gray-200"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={submitting}
                    className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white bg-[#00A3FF] hover:bg-blue-600 flex items-center justify-center gap-1.5 disabled:opacity-60"
                  >
                    {submitting ? <><Loader2 className="animate-spin" size={16} /> Submitting...</> : 'Submit Feedback'}
                  </button>
                </div>
              )}

              {step === 'success' && (
                <div className="p-4 border-t border-gray-100">
                  <button
                    onClick={handleClose}
                    className="w-full py-2.5 rounded-xl text-sm font-bold text-white bg-[#00A3FF] hover:bg-blue-600"
                  >
                    Done
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}