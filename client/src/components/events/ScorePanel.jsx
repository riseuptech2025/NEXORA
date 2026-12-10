import { useEffect, useState } from 'react';
import { api } from '../../lib/api';

export default function ScorePanel({ eventId, token, registrations, judges }) {
  const me = JSON.parse(localStorage.getItem('nexora_user') || '{}');
  const myJudge = (judges || []).find((judge) => String(judge.user?._id || judge.user) === String(me.id || me._id) && judge.status === 'Accepted');
  const [scores, setScores] = useState({});
  const [existing, setExisting] = useState([]);

  const load = async () => {
    try { setExisting(await api.getEventScores(eventId, token)); } catch (err) { console.error(err); }
  };
  useEffect(() => { load(); }, [eventId, token]);

  const submit = async (registration) => {
    const row = scores[registration._id] || {};
    try {
      await api.submitScore(eventId, {
        participantId: registration.user._id,
        registrationId: registration._id,
        criteria: [{ name: 'Overall', maxScore: 100, score: Number(row.score) || 0 }],
        comment: row.comment || '',
      }, token);
      await load();
    } catch (err) { alert(err.message); }
  };

  if (!myJudge) {
    return (
      <div className="bg-white rounded-2xl p-5 border border-gray-100">
        <h3 className="text-sm font-bold mb-3">Live Marks</h3>
        {existing.length ? existing.map((score, index) => <div key={index} className="flex justify-between py-2 border-b border-gray-50"><span className="text-xs text-gray-600">{score.judge?.name || 'Judge'}</span><b className="text-[#00A3FF]">{score.total}</b></div>) : <p className="text-xs text-gray-400">No marks yet.</p>}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-100 space-y-3">
      <h3 className="text-sm font-bold">Live Scoring</h3>
      {(registrations || []).filter((item) => item.status === 'Approved').map((registration) => (
        <div key={registration._id} className="p-3 rounded-xl bg-gray-50">
          <p className="text-sm font-semibold mb-2">{registration.user?.name}</p>
          <div className="flex gap-2">
            <input type="number" min="0" max="100" placeholder="Score /100" value={scores[registration._id]?.score || ''} onChange={(e) => setScores((prev) => ({ ...prev, [registration._id]: { ...prev[registration._id], score: e.target.value } }))} className="w-24 border border-gray-200 rounded-lg px-2 py-1.5 text-sm" />
            <input placeholder="Comment" value={scores[registration._id]?.comment || ''} onChange={(e) => setScores((prev) => ({ ...prev, [registration._id]: { ...prev[registration._id], comment: e.target.value } }))} className="flex-1 border border-gray-200 rounded-lg px-2 py-1.5 text-sm" />
            <button onClick={() => submit(registration)} className="px-3 rounded-lg text-xs font-bold text-white bg-[#00A3FF]">Save</button>
          </div>
        </div>
      ))}
    </div>
  );
}
