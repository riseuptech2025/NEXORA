import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import DobSelect from '../components/DobSelect';

const NEPALI_MOBILE_RE = /^(\+977|977)?9[678]\d{8}$/;

export default function CompleteProfile() {
  const navigate = useNavigate();
  const { user, token, updateUser } = useAuth();
  const [form, setForm] = useState({ dob: '', mobile: '', address: '' });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!form.dob || !form.mobile.trim() || !form.address.trim()) {
      setError('Please complete all fields.');
      return;
    }
    if (!NEPALI_MOBILE_RE.test(form.mobile.trim())) {
      setError('Please enter a valid Nepali mobile number.');
      return;
    }

    setIsSubmitting(true);
    try {
      const { user: updatedUser } = await api.updateProfile({
        ...form,
        mobile: form.mobile.trim(),
        address: form.address.trim(),
      }, token);
      updateUser({
        ...user,
        ...updatedUser,
        id: String(updatedUser._id || user.id),
        needsProfileCompletion: false,
      });
      navigate('/home', { replace: true });
    } catch (err) {
      setError(err.message || 'Could not update your profile.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#F4F7FE] p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-4 rounded-2xl bg-white p-6 shadow-xl"
      >
        <h1 className="text-xl font-bold text-gray-900">Complete your profile</h1>
        <p className="text-sm text-gray-500">
          Add your date of birth, mobile number, and address to continue.
        </p>

        {error && (
          <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        )}

        <label className="block text-xs font-bold text-gray-600">
          Date of birth *
          <div className="mt-1">
            <DobSelect
              value={form.dob}
              onChange={(dob) => setForm((current) => ({ ...current, dob }))}
            />
          </div>
        </label>

        <label className="block text-xs font-bold text-gray-600">
          Mobile number *
          <input
            type="tel"
            name="mobile"
            required
            autoComplete="tel"
            placeholder="98XXXXXXXX"
            value={form.mobile}
            onChange={handleChange}
            className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm font-normal"
          />
        </label>

        <label className="block text-xs font-bold text-gray-600">
          Address *
          <input
            type="text"
            name="address"
            required
            autoComplete="street-address"
            placeholder="City, District"
            value={form.address}
            onChange={handleChange}
            className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm font-normal"
          />
        </label>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-xl bg-[#00A3FF] py-3 text-sm font-bold text-white disabled:opacity-60"
        >
          {isSubmitting ? 'Saving...' : 'Continue'}
        </button>
      </form>
    </main>
  );
}
