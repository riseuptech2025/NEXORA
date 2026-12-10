import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import { api } from '../../lib/api';

export default function UpcomingEvents() {
  const navigate = useNavigate();
  const token = localStorage.getItem('nexora_token');
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getUpcomingEvents(token)
      .then((result) => setEvents(Array.isArray(result) ? result : []))
      .catch((error) => console.error('events load failed:', error))
      .finally(() => setLoading(false));
  }, [token]);

  return (
    <section className="mb-6">
      <div className="flex items-center justify-between mb-2 px-1">
        <h2 className="text-sm font-bold text-gray-900 flex items-center gap-1.5"><Calendar size={15} className="text-[#00A3FF]" /> Upcoming Events</h2>
        <button onClick={() => navigate('/events')} className="text-[11px] font-bold text-[#00A3FF]">See all →</button>
      </div>
      {loading ? (
        <p className="text-xs text-gray-400 px-1 py-3">Loading events…</p>
      ) : events.length === 0 ? (
        <p className="text-xs text-gray-400 px-1 py-3">No events yet. Companies can publish events from their dashboard.</p>
      ) : (
        <div className="flex gap-3 overflow-x-auto hide-scrollbar py-1">
          {events.map((event) => (
            <button key={event._id} onClick={() => navigate(`/events/${event._id}`)} className="shrink-0 w-60 rounded-2xl bg-white border border-gray-100 overflow-hidden hover:shadow transition text-left">
              {event.bannerUrl ? <img src={event.bannerUrl} alt="" className="w-full h-24 object-cover" /> : <div className="w-full h-24 bg-gradient-to-br from-[#00A3FF] to-[#0055FF]" />}
              <div className="p-2.5"><p className="text-[10px] font-bold text-[#00A3FF] uppercase">{event.eventType}</p><p className="text-sm font-bold text-gray-900 truncate">{event.title}</p><p className="text-[10px] text-gray-500 mt-0.5">{new Date(event.eventStart).toLocaleDateString()} • {event.mode}</p>{event.business?.brandName && <p className="text-[10px] text-gray-400 mt-1 truncate">by {event.business.brandName}</p>}</div>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
