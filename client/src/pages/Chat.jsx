import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MessageSquare, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Chat() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F4F7FE] font-sans flex flex-col">
      <div className="bg-white px-4 py-4 flex items-center gap-4 border-b border-gray-100 sticky top-0 z-50">
        <button
          onClick={() => navigate(-1)}
          className="p-2 bg-gray-50 rounded-full hover:bg-gray-100 transition"
        >
          <ArrowLeft size={20} className="text-gray-700" />
        </button>
        <h1 className="text-lg font-bold text-gray-900 flex items-center gap-2">
          <MessageSquare size={20} className="text-[#00A3FF]" /> Messages
        </h1>
      </div>

      <div className="flex-1 flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl p-8 max-w-md w-full text-center shadow-xl border border-gray-100"
        >
          <div className="w-20 h-20 bg-[#E6F0FF] rounded-full flex items-center justify-center mx-auto mb-5">
            <Sparkles size={40} className="text-[#00A3FF]" />
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Chat is Coming Soon!
          </h2>
          <p className="text-gray-500 text-sm mb-6 leading-relaxed">
            We're building a fast, private, and reliable messaging experience for
            you and your companions. Stay tuned!
          </p>

          <button
            onClick={() => navigate(-1)}
            className="w-full bg-gradient-to-r from-[#00A3FF] to-[#0055FF] text-white font-bold py-3 rounded-xl hover:shadow-lg transition"
          >
            Back
          </button>
        </motion.div>
      </div>
    </div>
  );
}