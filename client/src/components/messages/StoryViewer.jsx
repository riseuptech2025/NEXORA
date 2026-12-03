import { useEffect, useRef, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { api } from '../../lib/api';

const STORY_DURATION = 5000;

export default function StoryViewer({ userId, token, onClose }) {
  const [stories, setStories] = useState([]);
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [author, setAuthor] = useState(null);
  const timerRef = useRef(null);
  const startRef = useRef(0);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    let cancelled = false;

    api.getStoriesByUser(userId, token)
      .then((list) => {
        if (cancelled) return;
        const availableStories = Array.isArray(list) ? list : [];
        setStories(availableStories);
        setAuthor(availableStories[0]?.author || null);
      })
      .catch((error) => {
        if (!cancelled) console.error('Failed to load stories:', error);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
      cancelAnimationFrame(timerRef.current);
    };
  }, [userId, token]);

  useEffect(() => {
    const story = stories[index];
    if (!story) return undefined;

    api.markStorySeen(story._id, token).catch((error) => {
      console.error('Failed to mark story as seen:', error);
    });

    if (story.mediaType === 'video') return undefined;

    startRef.current = Date.now();
    const tick = () => {
      const elapsed = Date.now() - startRef.current;
      const nextProgress = Math.min(elapsed / STORY_DURATION, 1);
      setProgress(nextProgress);
      if (nextProgress >= 1) {
        if (index < stories.length - 1) {
          setProgress(0);
          setIndex((current) => current + 1);
        }
        else onCloseRef.current();
      } else {
        timerRef.current = requestAnimationFrame(tick);
      }
    };
    timerRef.current = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(timerRef.current);
  }, [index, stories, token]);

  const advance = () => {
    cancelAnimationFrame(timerRef.current);
    setProgress(0);
    if (index < stories.length - 1) setIndex((current) => current + 1);
    else onCloseRef.current();
  };

  const back = () => {
    cancelAnimationFrame(timerRef.current);
    setProgress(0);
    if (index > 0) setIndex((current) => current - 1);
    else onCloseRef.current();
  };

  const current = stories[index];

  return (
    <div className="fixed inset-0 bg-black/95 z-[400] flex flex-col">
      <div className="flex items-center justify-between p-4 text-white relative z-20">
        <div className="flex items-center gap-2 min-w-0">
          {author && (
            <>
              <img
                src={
                  author.profileImageUrl ||
                  `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(author.name)}`
                }
                alt={author.name}
                className="w-9 h-9 rounded-full border border-white/30"
              />
              <div className="min-w-0">
                <p className="text-sm font-bold truncate">{author.name}</p>
                <p className="text-[10px] text-white/60">
                  {current ? new Date(current.createdAt).toLocaleString() : ''}
                </p>
              </div>
            </>
          )}
        </div>
        <button
          onClick={onClose}
          className="p-2 rounded-full hover:bg-white/10"
          aria-label="Close story viewer"
        >
          <X size={22} className="text-white" />
        </button>
      </div>

      <div className="flex gap-1 px-4">
        {stories.map((story, storyIndex) => (
          <div
            key={story._id}
            className="flex-1 h-[3px] bg-white/30 rounded-full overflow-hidden"
          >
            <div
              className="h-full bg-white transition-none"
              style={{
                width:
                  storyIndex < index
                    ? '100%'
                    : storyIndex === index
                      ? `${progress * 100}%`
                      : '0%',
              }}
            />
          </div>
        ))}
      </div>

      <div className="flex-1 relative flex items-center justify-center">
        {loading ? (
          <p className="text-white text-sm">Loading…</p>
        ) : !current ? (
          <p className="text-white text-sm">Story not available.</p>
        ) : current.mediaType === 'video' ? (
          <video
            src={current.mediaUrl}
            className="max-h-full max-w-full"
            autoPlay
            controls
            playsInline
            onEnded={advance}
          />
        ) : (
          <img
            src={current.mediaUrl}
            alt="Story"
            className="max-h-full max-w-full object-contain select-none"
          />
        )}

        {current?.mediaType !== 'video' && (
          <div className="absolute inset-0 flex">
            <button
              onClick={back}
              className="w-1/3 h-full flex items-center justify-start pl-4 text-white/40 hover:text-white/80 transition"
              aria-label="Previous story"
            >
              <ChevronLeft size={32} />
            </button>
            <div className="w-1/3 h-full" />
            <button
              onClick={advance}
              className="w-1/3 h-full flex items-center justify-end pr-4 text-white/40 hover:text-white/80 transition"
              aria-label="Next story"
            >
              <ChevronRight size={32} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
