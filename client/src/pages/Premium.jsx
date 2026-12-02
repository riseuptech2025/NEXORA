
import { motion } from 'framer-motion';
import {
  Crown,
  Sparkles,
  Rocket,
  CalendarDays,
  LockKeyhole,
  Star,
  ArrowLeft,
  Bell,
  CheckCircle2,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Premium() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F4F7FE] text-[#031A4A] overflow-hidden relative">

      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-[480px] bg-gradient-to-br from-[#031A4A] via-[#063B91] to-[#0055FF] rounded-b-[3rem]" />

      <div className="absolute top-20 right-0 w-72 h-72 bg-blue-400/20 rounded-full blur-[100px]" />
      <div className="absolute top-40 left-0 w-72 h-72 bg-purple-500/20 rounded-full blur-[100px]" />

      <div className="relative z-10 max-w-5xl mx-auto px-5 py-8">

        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-white/80 hover:text-white transition mb-12"
        >
          <ArrowLeft size={20} />
          <span className="text-sm font-semibold">Go Back</span>
        </button>

        {/* Hero */}
        <div className="text-center text-white pt-5 pb-16">

          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-8"
          >
            <Sparkles size={15} className="text-yellow-300" />
            <span className="text-xs font-bold tracking-[0.2em] uppercase">
              Something Extraordinary Is Coming
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="w-24 h-24 mx-auto rounded-[2rem] bg-gradient-to-br from-yellow-200 via-yellow-400 to-orange-400 flex items-center justify-center shadow-2xl shadow-yellow-500/30 mb-8">
              <Crown size={48} className="text-[#031A4A]" />
            </div>

            <h1 className="text-4xl sm:text-6xl font-black tracking-tight mb-5">
              Nexora <span className="text-yellow-300">Premium</span>
            </h1>

            <p className="text-blue-100 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Unlock more possibilities. Experience more power.
              Take your Nexora journey to the next level.
            </p>
          </motion.div>

          {/* Launch notice */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="max-w-xl mx-auto mt-12 p-6 sm:p-8 rounded-3xl bg-white/10 border border-white/20 backdrop-blur-xl"
          >
            <div className="flex justify-center mb-4">
              <div className="p-4 rounded-2xl bg-yellow-400/20">
                <CalendarDays size={32} className="text-yellow-300" />
              </div>
            </div>

            <p className="text-blue-200 text-xs font-bold uppercase tracking-[0.25em] mb-3">
              Official Nexora Launch
            </p>

            <h2 className="text-3xl sm:text-4xl font-black text-white mb-2">
              18 Falgun 2083
            </h2>

            <p className="text-blue-100 text-sm">
              Nexora Premium plans will be introduced after the official publication.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-yellow-400 text-[#031A4A] font-black text-sm">
              <LockKeyhole size={17} />
              COMING SOON
            </div>
          </motion.div>
        </div>

        {/* Benefits preview */}
        <div className="py-10">
          <div className="text-center mb-10">
            <span className="text-blue-600 font-bold text-xs uppercase tracking-[0.25em]">
              The Future of Nexora
            </span>
            <h2 className="text-3xl font-black mt-3">
              More Power. More Opportunities.
            </h2>
            <p className="text-gray-500 mt-3 text-sm max-w-xl mx-auto">
              Get ready for an enhanced experience with upcoming
              premium features.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

            {[
              {
                icon: Rocket,
                title: 'Advanced Features',
                desc: 'Unlock additional tools and powerful platform capabilities.'
              },
              {
                icon: Star,
                title: 'Exclusive Benefits',
                desc: 'Enjoy special privileges and premium experiences.'
              },
              {
                icon: Sparkles,
                title: 'Enhanced Experience',
                desc: 'Discover more ways to grow, connect and achieve.'
              },
              {
                icon: Crown,
                title: 'Premium Identity',
                desc: 'Stand out with exclusive premium profile benefits.'
              },
              {
                icon: Bell,
                title: 'Priority Opportunities',
                desc: 'Explore upcoming priority access and opportunities.'
              },
              {
                icon: LockKeyhole,
                title: 'More Possibilities',
                desc: 'Access new premium capabilities as they become available.'
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className="bg-white p-6 rounded-2xl border border-blue-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-5">
                  <feature.icon size={24} className="text-blue-600" />
                </div>

                <h3 className="font-extrabold text-lg mb-2">
                  {feature.title}
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed">
                  {feature.desc}
                </p>

                <div className="mt-5 flex items-center gap-2 text-blue-600 text-xs font-bold">
                  <LockKeyhole size={13} />
                  COMING SOON
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 mb-12 bg-gradient-to-br from-[#031A4A] to-[#0055FF] rounded-3xl p-8 sm:p-12 text-center text-white relative overflow-hidden">
          <div className="absolute -right-16 -top-16 w-56 h-56 bg-white/10 rounded-full blur-3xl" />

          <div className="relative z-10">
            <Crown size={38} className="mx-auto text-yellow-300 mb-5" />

            <h2 className="text-2xl sm:text-3xl font-black mb-4">
              Be Ready for What's Next.
            </h2>

            <p className="text-blue-100 text-sm max-w-lg mx-auto mb-8">
              The next chapter of Nexora is coming.
              Join us on this journey and experience the future of digital opportunities.
            </p>

            <button
              onClick={() => navigate('/home')}
              className="inline-flex items-center justify-center gap-2 bg-white text-[#031A4A] px-8 py-3.5 rounded-xl font-extrabold text-sm hover:bg-blue-50 transition active:scale-95"
            >
              <CheckCircle2 size={18} />
              Continue Exploring Nexora
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center pb-8">
          <h3 className="font-black tracking-[0.2em] text-lg">
            NEXORA
          </h3>
          <p className="text-gray-400 text-xs mt-2">
            By Riseup-Tech Software Company
          </p>
          <p className="text-gray-400 text-[10px] mt-3">
            You Grow. We Manage.
          </p>
        </div>

      </div>
    </div>
  );
}
