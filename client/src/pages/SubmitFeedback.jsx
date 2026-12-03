import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft, CheckCircle2, Loader2, MessageSquare, Upload, X,
} from 'lucide-react';
import { api } from '../lib/api';

export default function SubmitFeedback() {
  const navigate = useNavigate();
  const token = localStorage.getItem('nexora_token');
  const fileRef = useRef(null);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!preview) return undefined;
    return () => URL.revokeObjectURL(preview);
  }, [preview]);

  const onPickFile = (event) => {
    const selected = event.target.files?.[0];
    if (!selected) return;

    if (!selected.type.startsWith('image/')) {
      setError('Please choose an image file.');
      event.target.value = '';
      return;
    }
    if (selected.size > 5 * 1024 * 1024) {
      setError('Image must be under 5 MB.');
      event.target.value = '';
      return;
    }

    setFile(selected);
    setPreview(URL.createObjectURL(selected));
    setError('');
  };

  const clearFile = () => {
    setFile(null);
    setPreview(null);
    if (fileRef.current) fileRef.current.value = '';
  };

  const submit = async (event) => {
    event.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();
    if (trimmedTitle.length < 5) {
      setError('Title must be at least 5 characters.');
      return;
    }
    if (trimmedDescription.length < 10) {
      setError('Description must be at least 10 characters.');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('title', trimmedTitle);
      formData.append('description', trimmedDescription);
      if (file) formData.append('attachment', file);

      await api.submitFeedback(formData, token);
      setSuccess(true);
    } catch (err) {
      setError(err.message || 'Failed to submit feedback.');
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-[#F4F7FE] flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 max-w-md w-full p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 size={32} className="text-green-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Report submitted!</h2>
          <p className="text-sm text-gray-500 mb-6">
            Thank you for helping improve Nexora. Our team will review your report.
            If it is accepted, you will receive a reward notification.
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => navigate('/home')}
              className="flex-1 bg-gray-100 text-gray-700 py-2.5 rounded-xl font-bold text-sm hover:bg-gray-200"
            >
              Back to Home
            </button>
            <button
              onClick={() => {
                setSuccess(false);
                setTitle('');
                setDescription('');
                clearFile();
              }}
              className="flex-1 bg-[#00A3FF] text-white py-2.5 rounded-xl font-bold text-sm hover:bg-blue-600"
            >
              Submit Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F7FE] pb-20 font-sans">
      <div className="bg-white px-4 py-4 flex items-center gap-4 border-b border-gray-100 sticky top-0 z-50">
        <button
          onClick={() => navigate(-1)}
          className="p-2 bg-gray-50 rounded-full hover:bg-gray-100 transition"
          aria-label="Go back"
        >
          <ArrowLeft size={20} className="text-gray-700" />
        </button>
        <h1 className="text-lg font-bold text-gray-900">Submit Feedback</h1>
      </div>

      <form onSubmit={submit} className="max-w-2xl mx-auto p-4 space-y-4">
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex gap-3">
          <MessageSquare className="text-[#00A3FF] shrink-0" size={20} />
          <p className="text-xs text-gray-700 leading-relaxed">
            Help us improve Nexora. Report a bug, share an idea, or tell us what
            you think. Accepted reports may earn you <strong>5 NXC</strong>.
          </p>
        </div>

        {error && (
          <div role="alert" className="bg-red-50 border border-red-100 text-red-600 p-3 rounded-xl text-sm">
            {error}
          </div>
        )}

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-4">
          <div>
            <label htmlFor="feedback-title" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Title
            </label>
            <input
              id="feedback-title"
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              maxLength={120}
              placeholder="Short summary of the issue"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#00A3FF]"
              required
            />
            <p className="text-[10px] text-gray-400 mt-1">{title.length}/120</p>
          </div>

          <div>
            <label htmlFor="feedback-description" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Description
            </label>
            <textarea
              id="feedback-description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              maxLength={2000}
              rows={6}
              placeholder="Describe the issue in detail..."
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#00A3FF] resize-none"
              required
            />
            <p className="text-[10px] text-gray-400 mt-1">{description.length}/2000</p>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Attachment (optional)
            </label>
            {preview ? (
              <div className="relative inline-block">
                <img
                  src={preview}
                  alt="Selected attachment preview"
                  className="max-h-48 rounded-xl border border-gray-200"
                />
                <button
                  type="button"
                  onClick={clearFile}
                  aria-label="Remove attachment"
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center"
                >
                  <X size={12} />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="w-full border-2 border-dashed border-gray-200 rounded-xl p-6 flex flex-col items-center text-gray-500 hover:border-[#00A3FF] hover:text-[#00A3FF] transition"
              >
                <Upload size={20} className="mb-1" />
                <span className="text-xs font-semibold">Click to upload a screenshot</span>
                <span className="text-[10px] mt-0.5">PNG, JPG — max 5 MB</span>
              </button>
            )}
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={onPickFile}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting || title.trim().length < 5 || description.trim().length < 10}
          className="w-full bg-[#00A3FF] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-600 transition shadow-md disabled:opacity-60"
        >
          {submitting ? (
            <><Loader2 size={18} className="animate-spin" /> Submitting...</>
          ) : (
            'Submit Feedback'
          )}
        </button>
      </form>
    </div>
  );
}
