// client/src/components/ShareSheet.jsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Copy, Check, Mail, Share2, Link as LinkIcon } from 'lucide-react';
import { api } from '../lib/api';

export default function ShareSheet({ post, token, onClose, onShared }) {
  const [copied, setCopied] = useState(false);

  if (!post) return null;

  const postUrl =
    post.url ||
    `${window.location.origin}/post/${post._id}`; // adjust to your route if different
  const text = `Check out this post on Nexora: ${
    (post.content || '').slice(0, 100) || 'a new post'
  }...`;

  const encodedUrl = encodeURIComponent(postUrl);
  const encodedText = encodeURIComponent(`${text} ${postUrl}`);

  const targets = [
    {
      label: 'WhatsApp',
      color: 'bg-green-500',
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
          <path d="M20.52 3.48A11.9 11.9 0 0 0 12.02 0C5.4 0 .02 5.38.02 12c0 2.11.55 4.17 1.6 5.99L0 24l6.18-1.62A11.94 11.94 0 0 0 12.02 24c6.62 0 12-5.38 12-12 0-3.2-1.25-6.21-3.5-8.52z"/>
        </svg>
      ),
      href: `https://wa.me/?text=${encodedText}`,
    },
    {
      label: 'Messenger',
      color: 'bg-blue-600',
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
          <path d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.19 5.44 3.14 7.17.16.14.26.35.27.57l.05 1.78c.02.57.6.94 1.12.71l1.99-.88c.17-.07.36-.09.53-.04 1.02.28 2.1.43 3.22.43 5.64 0 10-4.13 10-9.7S17.64 2 12 2z"/>
        </svg>
      ),
      // Messenger needs a FB App ID; fallback to copy if not configured
      href: `https://www.facebook.com/dialog/send?link=${encodedUrl}&app_id=${import.meta.env.VITE_FB_APP_ID || ''}&redirect_uri=${encodedUrl}`,
      fallbackCopy: true,
    },
    {
      label: 'Telegram',
      color: 'bg-sky-500',
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
          <path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z"/>
        </svg>
      ),
      href: `https://t.me/share/url?url=${encodedUrl}&text=${encodeURIComponent(text)}`,
    },
    {
      label: 'Email',
      color: 'bg-gray-700',
      icon: <Mail size={20} />,
      href: `mailto:?subject=${encodeURIComponent('Shared from Nexora')}&body=${encodedText}`,
    },
    {
      label: 'X',
      color: 'bg-black',
      icon: (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      ),
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodedUrl}`,
    },
  ];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(postUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      const el = document.createElement('textarea');
      el.value = postUrl;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  const handleNative = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Nexora post', text, url: postUrl });
        await api.sharePost(post._id, token, (post.shares || 0) + 1).catch(() => {});
        onShared?.();
        onClose();
      } catch {}
    } else {
      handleCopy();
    }
  };

  const handleTarget = async (t) => {
    // bump backend share counter
    try {
      await api.sharePost(post._id, token, (post.shares || 0) + 1);
      onShared?.();
    } catch (e) {
      console.error('Share count failed:', e);
    }
    if (t.fallbackCopy && !import.meta.env.VITE_FB_APP_ID) {
      handleCopy();
    } else {
      window.open(t.href, '_blank', 'noopener,noreferrer');
    }
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 z-[300] flex items-end sm:items-center justify-center"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'tween', duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl p-5"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-bold text-gray-900">Share post</h3>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-gray-100">
            <X size={18} className="text-gray-500" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-4">
          {targets.map((t) => (
            <button
              key={t.label}
              onClick={() => handleTarget(t)}
              className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-gray-50 transition"
            >
              <div className={`w-12 h-12 rounded-full ${t.color} text-white flex items-center justify-center`}>
                {t.icon}
              </div>
              <span className="text-[11px] font-semibold text-gray-700">{t.label}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl p-2">
          <LinkIcon size={16} className="text-gray-400 shrink-0 ml-1" />
          <input
            readOnly
            value={postUrl}
            className="flex-1 bg-transparent text-xs text-gray-700 outline-none truncate"
          />
          <button
            onClick={handleCopy}
            className="shrink-0 px-3 py-1.5 rounded-lg bg-[#00A3FF] text-white text-xs font-bold flex items-center gap-1"
          >
            {copied ? <><Check size={12} /> Copied</> : <><Copy size={12} /> Copy</>}
          </button>
        </div>

        {typeof navigator !== 'undefined' && navigator.share && (
          <button
            onClick={handleNative}
            className="w-full mt-3 py-2.5 rounded-xl bg-[#031A4A] text-white text-sm font-bold flex items-center justify-center gap-2"
          >
            <Share2 size={16} /> More options
          </button>
        )}
      </motion.div>
    </motion.div>
  );
}