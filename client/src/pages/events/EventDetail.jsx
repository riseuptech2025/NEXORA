import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Calendar, MapPin, Users, Globe, ArrowLeft } from 'lucide-react';
import { api } from '../../lib/api';

export default function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem('nexora_token');
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.getEvent(id, token).then(setEvent).catch((err) => setError(err.message)).finally(() => setLoading(false));
  }, [id, token]);

  const register = async () => {
    try {
      await api.registerForEvent(id, {}, token);
      alert('Registration submitted');
    } catch (err) { alert(err.message); }
  };
  const respondInvite = async (accept) => {
    try { await api.respondToJudgeInvite(id, accept, token); alert(accept ? 'Invite accepted' : 'Invite declined'); }
    catch (err) { alert(err.message); }
  };

  if (loading) return <div className="p-12 text-center text-sm text-gray-400">Loading...</div>;
  if (error || !event) return <div className="p-12 text-center text-sm text-red-500">{error || 'Event not found'}</div>;

  const me = JSON.parse(localStorage.getItem('nexora_user') || '{}');
  const invite = (event.judges || []).find((judge) => String(judge.user?._id || judge.user) === String(me.id || me._id));

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <button onClick={() => navigate(-1)} className="mb-4 p-2 rounded-full bg-white shadow"><ArrowLeft size={18} /></button>
      <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden">
        <div className="h-56 sm:h-72 bg-gradient-to-br from-[#031A4A] to-[#00A3FF]">{event.bannerUrl && <img src={event.bannerUrl} alt="" className="w-full h-full object-cover" />}</div>
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold text-[#00A3FF] uppercase">{event.eventType} • {event.mode}</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1">{event.title}</h1>
          {event.business && <p className="text-sm text-gray-500 mt-2">Hosted by {event.business.brandName || event.business.legalName}</p>}
          {invite?.status === 'Invited' && <div className="mt-4 p-3 rounded-xl bg-blue-50 flex gap-2 items-center"><span className="flex-1 text-sm font-semibold">You were invited to judge this event.</span><button onClick={() => respondInvite(true)} className="px-3 py-1.5 rounded-lg bg-green-600 text-white text-xs font-bold">Accept</button><button onClick={() => respondInvite(false)} className="px-3 py-1.5 rounded-lg bg-gray-600 text-white text-xs font-bold">Decline</button></div>}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-6">
            <div className="p-3 rounded-xl bg-gray-50 text-sm flex gap-2"><Calendar size={17} className="text-[#00A3FF]" /><div><b>Starts</b><p className="text-xs text-gray-500">{new Date(event.eventStart).toLocaleString()}</p></div></div>
            <div className="p-3 rounded-xl bg-gray-50 text-sm flex gap-2"><Users size={17} className="text-[#00A3FF]" /><div><b>Participation</b><p className="text-xs text-gray-500">{event.participationType} • {event.registrationMode}</p></div></div>
            {event.fullAddress && <div className="p-3 rounded-xl bg-gray-50 text-sm flex gap-2"><MapPin size={17} className="text-[#00A3FF]" /><div><b>Venue</b><p className="text-xs text-gray-500">{event.fullAddress}</p></div></div>}
            {event.meetingLink && <div className="p-3 rounded-xl bg-gray-50 text-sm flex gap-2"><Globe size={17} className="text-[#00A3FF]" /><div><b>Meeting</b><a href={event.meetingLink} target="_blank" rel="noreferrer" className="text-xs text-blue-600 underline">Join meeting</a></div></div>}
          </div>
          <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">{event.description}</p>
          {event.eligibilityCriteria && <div className="mt-5"><h3 className="font-bold">Eligibility</h3><p className="text-sm text-gray-600 mt-1">{event.eligibilityCriteria}</p></div>}
          {event.termsAndConditions && <div className="mt-5"><h3 className="font-bold">Terms & Conditions</h3><p className="text-sm text-gray-600 mt-1 whitespace-pre-wrap">{event.termsAndConditions}</p></div>}
          {token && event.status !== 'Completed' && <button onClick={register} className="mt-6 w-full py-3 rounded-xl text-sm font-bold text-white bg-[#00A3FF]">Register for this event</button>}
        </div>
      </div>
    </div>
  );
}
