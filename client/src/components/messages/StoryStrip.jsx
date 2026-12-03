// client/src/components/messages/StoryStrip.jsx
export default function StoryStrip({ stories = [], onOpen }) {
  if (!stories.length) return null;

  return (
    <div className="flex gap-4 overflow-x-auto hide-scrollbar py-2 px-1">
      {stories.map((s) => (
        <button
          key={s.authorId}
          onClick={() => onOpen?.(s)}
          className="flex flex-col items-center shrink-0"
        >
          <div
            className={`w-16 h-16 rounded-full p-[2.5px] ${
              s.seen
                ? 'bg-gray-300'
                : 'bg-gradient-to-tr from-[#00A3FF] via-[#0055FF] to-purple-500'
            }`}
          >
            <div className="w-full h-full rounded-full bg-white p-[2px]">
              <img
                src={
                  s.author?.profileImageUrl ||
                  `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(
                    s.author?.name || 'User'
                  )}`
                }
                alt={s.author?.name}
                className="w-full h-full rounded-full object-cover"
              />
            </div>
          </div>
          <span className="text-[10px] font-medium text-gray-600 mt-1 max-w-[64px] truncate">
            {s.author?.name?.split(' ')[0] || 'User'}
          </span>
        </button>
      ))}
    </div>
  );
}