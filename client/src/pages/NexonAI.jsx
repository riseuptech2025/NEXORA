
import { useEffect, useRef, useState } from 'react';
import { Bot, ExternalLink, Loader2 } from 'lucide-react';

const RISE_AI_URL = import.meta.env.VITE_RISE_AI_URL;

export default function NexonAI() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const iframeRef = useRef(null);

  useEffect(() => {
    setLoading(true);
    setError(false);
  }, []);

  if (!RISE_AI_URL) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 max-w-md text-center">
          <Bot size={40} className="text-[#00A3FF] mx-auto mb-3" />

          <h2 className="text-lg font-bold text-gray-900 mb-1">
            Nexon AI is not configured
          </h2>

          <p className="text-sm text-gray-500">
            Set{' '}
            <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">
              VITE_RISE_AI_URL
            </code>{' '}
            in your environment.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col h-[calc(100dvh-64px)] lg:h-[100dvh] bg-white">

      {/* Iframe container */}
      <div className="relative flex-1 min-h-0">

        {/* Loading screen */}
        {loading && !error && (
          <div className="absolute inset-0 flex items-center justify-center bg-white z-10">
            <div className="flex flex-col items-center gap-3">
              <Loader2
                size={28}
                className="animate-spin text-[#00A3FF]"
              />
              <p className="text-sm text-gray-500">
                Loading Nexon AI…
              </p>
            </div>
          </div>
        )}

        {/* Error screen */}
        {error && (
          <div className="absolute inset-0 flex items-center justify-center bg-white z-10 p-6 text-center">
            <div>
              <p className="text-sm font-bold text-gray-800 mb-1">
                Could not load Nexon AI
              </p>

              <p className="text-xs text-gray-500 mb-3">
                Check your connection or try opening it in a new tab.
              </p>

              <a
                href={RISE_AI_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-bold text-[#00A3FF] hover:underline"
              >
                Open in new tab <ExternalLink size={14} />
              </a>
            </div>
          </div>
        )}

        {/* Nexon AI iframe */}
        <iframe
          ref={iframeRef}
          src={RISE_AI_URL}
          title="Nexon AI"
          className="w-full h-full border-0"
          allow="clipboard-read; clipboard-write"
          sandbox="
            allow-same-origin
            allow-scripts
            allow-forms
            allow-popups
            allow-popups-to-escape-sandbox
          "
          onLoad={() => {
            setLoading(false);
            setError(false);
          }}
          onError={() => {
            setLoading(false);
            setError(true);
          }}
        />

      </div>
    </div>
  );
}
