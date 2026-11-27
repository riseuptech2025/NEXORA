import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Welcome() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();

  // ---- Auto redirect after 3s ----
  useEffect(() => {
    if (loading) return; // wait for auth check to finish
    const timer = setTimeout(() => {
      navigate(user ? '/home' : '/login', { replace: true });
    }, 3000);
    return () => clearTimeout(timer);
  }, [loading, user, navigate]);

  // ---- Button handlers ----
  const handleGetStarted = () => {
    navigate(user ? '/home' : '/login');
  };

  const handleExplore = () => {
    // Placeholder: scroll to a features section or open a modal
    console.log('Explore Features clicked');
  };

  // Animation Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const fadeIn = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.8 } },
  };

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, type: 'spring', bounce: 0.4 },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const slideInRight = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <div className="h-[100dvh] min-h-[600px] bg-[#020B2D] relative overflow-hidden font-sans text-white flex flex-col justify-between">
      {/* --- Global Background Effects --- */}
      <div className="absolute top-0 left-0 w-full h-[50vh] md:h-[60vh] bg-gradient-to-b from-[#061B50] to-transparent pointer-events-none z-0"></div>
      <div className="absolute top-[15%] right-0 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-[#003B99]/30 rounded-full blur-[100px] md:blur-[150px] pointer-events-none z-0"></div>

      {/* Bottom Blue Wave */}
      <div className="absolute bottom-0 left-0 w-full h-[120px] overflow-hidden pointer-events-none z-0">
        <div className="absolute -bottom-10 -left-10 w-[120%] h-[150px] bg-[#003B99] rounded-t-[100%] transform rotate-2"></div>
        <div className="absolute -bottom-16 left-0 w-[110%] h-[120px] bg-gradient-to-t from-[#00A3FF]/20 to-transparent rounded-t-[50%] scale-x-110"></div>
      </div>

      {/* --- Main Content --- */}
      <main className="relative z-10 flex-grow w-full flex flex-col md:flex-row md:items-center max-w-7xl mx-auto px-4 md:px-8">
        {/* ========================================= */}
        {/* MOBILE VIEW (md:hidden) */}
        {/* ========================================= */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="flex md:hidden flex-col items-center w-full h-full py-6"
        >
          {/* Top Section: Logo & Titles */}
          <div className="flex flex-col items-center w-full mt-2">
            {/* 1. Large Hero Logo */}
            <motion.div
              variants={scaleIn}
              className="relative w-[220px] h-[220px] rounded-full border-[3px] border-[#00A3FF] shadow-[0_0_40px_rgba(0,163,255,0.4)] flex items-center justify-center bg-[#0A1C4F] z-20 overflow-hidden"
            >
              <img
                src="/logo.png"
                alt="Nexora Logo"
                className="w-[95%] h-[95%] object-contain drop-shadow-[0_0_25px_rgba(0,163,255,0.8)]"
              />
              <motion.div
                animate={{ rotate: [20, 25, 20] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute w-[280px] h-[130px] border-[1.5px] border-[#00A3FF]/40 rounded-[100%] pointer-events-none"
              ></motion.div>
              <motion.div
                animate={{ rotate: [20, 15, 20] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute w-[320px] h-[160px] border border-[#00A3FF]/20 rounded-[100%] pointer-events-none"
              ></motion.div>
            </motion.div>

            {/* 2. Main Titles */}
            <motion.div variants={fadeInUp} className="flex flex-col items-center z-20 mt-6">
              <h1 className="text-[42px] font-extrabold tracking-[0.15em] text-transparent bg-clip-text bg-gradient-to-b from-white via-blue-100 to-[#00A3FF] drop-shadow-[0_0_15px_rgba(0,163,255,0.5)]">
                NEXORA
              </h1>
              <div className="flex items-center gap-3 mt-2 mb-3">
                <div className="h-[1px] w-8 bg-gradient-to-r from-transparent to-[#00A3FF]/50"></div>
                <span className="text-[#00A3FF] text-[10px] tracking-[0.3em] font-semibold uppercase">
                  by Riseup-Tech
                </span>
                <div className="h-[1px] w-8 bg-gradient-to-l from-transparent to-[#00A3FF]/50"></div>
              </div>
              <h2 className="text-[13px] font-medium text-gray-300 tracking-wide">
                One Platform. Endless{' '}
                <span className="text-[#00A3FF] font-semibold">Opportunities.</span>
              </h2>
            </motion.div>
          </div>

          {/* Middle Section: Welcome Text */}
          <motion.div
            variants={fadeIn}
            className="relative w-full flex flex-col items-center my-auto py-6"
          >
            <div className="absolute top-0 w-[150%] -left-[25%] h-[200px] bg-gradient-to-t from-[#020B2D] via-[#061B50]/90 to-transparent z-10"></div>

            <div className="z-20 text-center">
              <p className="text-white/80 text-sm mb-1 tracking-[0.2em] uppercase font-light">
                Welcome to
              </p>
              <h3 className="text-[42px] font-bold mb-2 tracking-wide drop-shadow-md">
                Nexora
              </h3>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: 60 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="h-[3px] bg-gradient-to-r from-transparent via-[#00A3FF] to-transparent mx-auto rounded-full mb-4 shadow-[0_0_10px_rgba(0,163,255,0.8)]"
              ></motion.div>
            </div>
          </motion.div>

          {/* Bottom Section: Icons & Button */}
          <motion.div
            variants={staggerContainer}
            className="w-full flex flex-col items-center mt-auto"
          >
            {/* 4. Icon Bar */}
            <motion.div
              variants={fadeInUp}
              className="z-20 w-full bg-[#061B50]/90 backdrop-blur-xl border border-[#00A3FF]/20 rounded-2xl p-4 flex justify-between items-center mb-6 shadow-2xl"
            >
              <div className="flex flex-col items-center flex-1 hover:scale-110 transition-transform cursor-pointer">
                <span className="text-xl mb-1 text-[#00A3FF]">🎓</span>
                <span className="text-[10px] text-center font-medium leading-[1.2] text-gray-200">
                  Learn
                  <br />
                  & Grow
                </span>
              </div>
              <div className="w-[1px] h-10 bg-white/10"></div>
              <div className="flex flex-col items-center flex-1 hover:scale-110 transition-transform cursor-pointer">
                <span className="text-xl mb-1 text-[#00A3FF]">💼</span>
                <span className="text-[10px] text-center font-medium leading-[1.2] text-gray-200">
                  Find
                  <br />
                  Opportunities
                </span>
              </div>
              <div className="w-[1px] h-10 bg-white/10"></div>
              <div className="flex flex-col items-center flex-1 hover:scale-110 transition-transform cursor-pointer">
                <span className="text-xl mb-1 text-[#00A3FF]">🚀</span>
                <span className="text-[10px] text-center font-medium leading-[1.2] text-gray-200">
                  Boost
                  <br />
                  Productivity
                </span>
              </div>
              <div className="w-[1px] h-10 bg-white/10"></div>
              <div className="flex flex-col items-center flex-1 hover:scale-110 transition-transform cursor-pointer">
                <span className="text-xl mb-1 text-[#00A3FF]">👥</span>
                <span className="text-[10px] text-center font-medium leading-[1.2] text-gray-200">
                  Connect
                  <br />
                  & Thrive
                </span>
              </div>
            </motion.div>


            {/* 6. Footer Text */}
            <motion.p
              variants={fadeInUp}
              className="z-20 text-[10px] text-gray-400 tracking-[0.2em] mb-2"
            >
              Explore • Learn • Grow
            </motion.p>
          </motion.div>
        </motion.div>

        {/* ========================================= */}
        {/* DESKTOP VIEW (hidden md:flex) */}
        {/* ========================================= */}
        <div className="hidden md:flex w-full items-center h-full py-12">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="w-1/2 flex flex-col items-start z-20 pr-8"
          >
            <motion.h1
              variants={fadeInUp}
              className="text-6xl lg:text-7xl font-extrabold tracking-[0.1em] text-transparent bg-clip-text bg-gradient-to-b from-white via-blue-100 to-[#00A3FF] drop-shadow-[0_0_20px_rgba(0,163,255,0.4)] mb-2"
            >
              NEXORA
            </motion.h1>
            <motion.div variants={fadeInUp} className="flex items-center gap-3 mb-6">
              <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#00A3FF]/50"></div>
              <span className="text-[#00A3FF] text-sm tracking-[0.3em] font-semibold uppercase">
                by Riseup-Tech
              </span>
              <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#00A3FF]/50"></div>
            </motion.div>
            <motion.h2
              variants={fadeInUp}
              className="text-3xl lg:text-4xl font-semibold mb-4 leading-tight"
            >
              One Platform. Endless <br />
              <span className="text-[#00A3FF]">Opportunities.</span>
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-gray-400 text-base mb-8 max-w-md leading-relaxed"
            >
              Connect, Learn, Grow and Achieve more with Nexora — Your Smart Digital
              Companion for a Better Tomorrow.
            </motion.p>
            <motion.div
              variants={fadeInUp}
              className="flex flex-row items-center gap-4 mb-12"
            >
              {/* <motion.button
                onClick={handleGetStarted}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-blue-600 to-[#00A3FF] transition font-medium text-sm shadow-[0_0_20px_rgba(0,163,255,0.4)]"
              >
                Get Started <span>➔</span>
              </motion.button> */}
              {/* <motion.button
                onClick={handleExplore}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-8 py-3 rounded-full border border-white/20 hover:bg-white/5 transition font-medium text-sm"
              >
                ▶ Explore Features
              </motion.button> */}
            </motion.div>

            <motion.div
              variants={staggerContainer}
              className="grid grid-cols-2 gap-4 w-full"
            >
              <motion.div
                variants={fadeInUp}
                whileHover={{ y: -5 }}
                className="bg-[#061B50]/60 border border-[#003B99] p-4 rounded-xl backdrop-blur-sm cursor-pointer transition-colors hover:border-[#00A3FF]/50"
              >
                <span className="text-xl block mb-2">🎓</span>
                <h3 className="text-sm font-semibold mb-1">Learn & Grow</h3>
                <p className="text-[11px] text-gray-400">
                  Enhance your skills with modern learning resources.
                </p>
              </motion.div>
              <motion.div
                variants={fadeInUp}
                whileHover={{ y: -5 }}
                className="bg-[#061B50]/60 border border-[#003B99] p-4 rounded-xl backdrop-blur-sm cursor-pointer transition-colors hover:border-[#00A3FF]/50"
              >
                <span className="text-xl block mb-2">💼</span>
                <h3 className="text-sm font-semibold mb-1">Find Opportunities</h3>
                <p className="text-[11px] text-gray-400">
                  Discover jobs and new opportunities.
                </p>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={slideInRight}
            className="w-1/2 relative h-[500px] justify-center items-center flex"
          >
            <div className="relative w-[350px] h-[350px] rounded-full border-[3px] border-[#00A3FF] shadow-[0_0_60px_rgba(0,163,255,0.5)] flex items-center justify-center bg-[#0A1C4F] z-20 overflow-hidden">
              <img
                src="/logo.png"
                alt="Nexora Logo"
                className="w-[95%] h-[95%] object-contain drop-shadow-[0_0_30px_rgba(0,163,255,0.8)]"
              />
              <motion.div
                animate={{ rotate: [15, 25, 15] }}
                transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute w-[450px] h-[200px] border-2 border-[#00A3FF]/40 rounded-[100%] pointer-events-none"
              ></motion.div>
              <motion.div
                animate={{ rotate: [15, 5, 15] }}
                transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute w-[500px] h-[250px] border border-[#00A3FF]/20 rounded-[100%] pointer-events-none"
              ></motion.div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Desktop Footer Only */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="hidden md:block relative z-10 text-center pb-6 border-t border-white/10 pt-6 w-full"
      >
        <p className="text-gray-400 text-sm mb-1">
          Powered by{' '}
          <span className="text-white font-semibold">
            Riseup-Tech Software Company
          </span>
        </p>
        <h4 className="text-[#00A3FF] tracking-widest text-md font-medium">
          You Grow . We Manage
        </h4>
      </motion.footer>
    </div>
  );
}

export default Welcome;