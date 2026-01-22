import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { Zap, BookOpen, Menu, X, Terminal, ArrowRight, User, MousePointer2 } from 'lucide-react';

interface NavbarHomeProps {
  showMarquee?: boolean;
  activePage?: 'home' | 'learn';
}

// --- SUB-COMPONENT: MARQUEE TICKER ---
const Marquee = () => (
  <div className="flex bg-yellow-300 border-b-4 border-black h-8 overflow-hidden relative z-50 font-mono">
    <div className="bg-black text-yellow-300 px-3 flex items-center justify-center font-black text-xs uppercase z-10 shrink-0 border-r-4 border-black">
       System Status
    </div>
    <div className="flex items-center overflow-hidden whitespace-nowrap w-full">
      <motion.div 
        animate={{ x: [0, -1000] }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        className="inline-block text-xs font-bold uppercase tracking-widest font-mono text-black"
      >
        /// BIKIN WEBSITE TANPA KODING /// GRATIS SEUMUR HIDUP /// JANGAN RIBET /// FOKUS JUALAN /// SIAPBELAJAR.IO /// DEPLOY INSTANTLY /// NO HIDDEN FEES ///
        /// BIKIN WEBSITE TANPA KODING /// GRATIS SEUMUR HIDUP /// JANGAN RIBET /// FOKUS JUALAN /// SIAPBELAJAR.IO /// DEPLOY INSTANTLY /// NO HIDDEN FEES ///
      </motion.div>
    </div>
  </div>
);

// --- MAIN COMPONENT ---
const NavbarHome: React.FC<NavbarHomeProps> = ({ showMarquee = true, activePage = 'home' }) => {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // PERBAIKAN DISINI: Menambahkan tipe Variants dan 'as const'
  const menuVariants: Variants = {
    closed: { opacity: 0, y: -20 },
    open: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { 
        delay: i * 0.1, 
        type: "spring" as const, // Memaksa tipe literal "spring"
        stiffness: 300, 
        damping: 24 
      }
    })
  };

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 font-sans transition-all duration-300 ${scrolled ? 'shadow-[0px_10px_20px_rgba(0,0,0,0.1)]' : ''}`}>
        
        {showMarquee && <Marquee />}
        
        <div className="bg-white border-b-4 border-black backdrop-blur-md bg-white/95 relative z-50">
          <div className="max-w-7xl mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
            
            {/* 1. LOGO AREA */}
            <motion.div 
              whileHover={{ scale: 1.02 }} 
              className="flex items-center gap-3 cursor-pointer group select-none" 
              onClick={() => navigate('/')}
            >
              <div className={`w-12 h-12 ${activePage === 'learn' ? 'bg-[#A3E635]' : 'bg-cyan-300'} border-4 border-black flex items-center justify-center text-black shadow-[4px_4px_0px_0px_#000] group-hover:shadow-none group-hover:translate-x-[2px] group-hover:translate-y-[2px] transition-all`}>
                {activePage === 'learn' ? <BookOpen size={24} strokeWidth={3} /> : <Zap size={24} strokeWidth={3} />}
              </div>
              <div className="flex flex-col justify-center">
                  <span className="text-2xl font-black tracking-tighter italic uppercase leading-none">
                    {activePage === 'learn' ? 'SiapBelajar' : 'Siapakai'}
                  </span>
                  <span className="text-[10px] font-mono font-bold bg-black text-white px-1 self-start mt-1">
                    {activePage === 'learn' ? 'ACADEMY_V1' : 'BUILDER_OS'}
                  </span>
              </div>
            </motion.div>

            {/* 2. DESKTOP MENU */}
            <div className="hidden md:flex items-center gap-6">
              
              <motion.button 
                whileHover={{ y: -2 }}
                onClick={() => navigate('/learn')} 
                className={`group flex items-center gap-2 px-4 py-2 font-black uppercase text-sm border-2 border-black transition-all ${activePage === 'learn' ? 'bg-black text-white shadow-[4px_4px_0px_0px_#A3E635]' : 'bg-white hover:bg-yellow-300 shadow-[4px_4px_0px_0px_#000]'}`}
              >
                <BookOpen size={18} strokeWidth={3} className={activePage === 'learn' ? 'text-[#A3E635]' : 'text-black'} />
                <span>Academy</span>
              </motion.button>
              
              <div className="h-8 w-[2px] bg-black/10 rotate-12"></div>

              <button 
                onClick={() => navigate('/auth')} 
                className="font-bold text-sm uppercase tracking-wider hover:underline decoration-4 decoration-[#A3E635] underline-offset-4 transition-all"
              >
                Masuk
              </button>
              
              <motion.button
                onClick={() => navigate('/auth')}
                whileHover={{ scale: 1.05, boxShadow: "6px 6px 0px 0px #A3E635" }}
                whileTap={{ scale: 0.95, x: 2, y: 2, boxShadow: "0px 0px 0px 0px #000" }}
                className="bg-black text-white border-2 border-black px-8 py-3 font-black uppercase tracking-wider shadow-[6px_6px_0px_0px_#000] transition-all flex items-center gap-2 group"
              >
                START ENGINE <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>

            {/* 3. MOBILE TOGGLE */}
            <button 
              className="md:hidden p-2 border-2 border-black shadow-[4px_4px_0px_0px_#000] active:translate-y-1 active:shadow-none bg-[#A3E635] hover:bg-[#84cc16] transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={28} strokeWidth={3} /> : <Menu size={28} strokeWidth={3} />}
            </button>
          </div>
        </div>
      </nav>

      {/* 4. MOBILE MENU OVERLAY */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }}
                onClick={() => setIsMobileMenuOpen(false)}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30"
            />
            
            <motion.div
              initial={{ y: "-100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 left-0 w-full bg-white border-b-4 border-black z-40 pt-32 pb-8 px-6 md:hidden shadow-2xl"
            >
              <div className="flex flex-col gap-4">
                <motion.div custom={0} variants={menuVariants} initial="closed" animate="open" className="flex items-center gap-2 mb-2 opacity-50">
                    <Terminal size={14} />
                    <p className="text-xs font-black uppercase tracking-widest">Navigation Module</p>
                </motion.div>
                
                <motion.button 
                    custom={1} variants={menuVariants} initial="closed" animate="open"
                    onClick={() => navigate('/learn')} 
                    className="flex items-center justify-between w-full p-4 bg-yellow-300 border-2 border-black font-black uppercase shadow-[4px_4px_0px_0px_#000] active:translate-y-1 active:shadow-none transition-all"
                >
                  <span className="flex items-center gap-3"><BookOpen size={24} /> SiapBelajar Academy</span>
                  <ArrowRight size={24} />
                </motion.button>

                <motion.button 
                    custom={2} variants={menuVariants} initial="closed" animate="open"
                    onClick={() => navigate('/auth')} 
                    className="flex items-center justify-between w-full p-4 bg-white border-2 border-black font-black uppercase shadow-[4px_4px_0px_0px_#000] active:translate-y-1 active:shadow-none transition-all hover:bg-gray-50"
                >
                  <span className="flex items-center gap-3"><User size={24} /> Member Login</span>
                  <ArrowRight size={24} />
                </motion.button>

                <motion.div custom={3} variants={menuVariants} initial="closed" animate="open" className="h-px w-full bg-black/10 my-2"></motion.div>

                <motion.button 
                    custom={4} variants={menuVariants} initial="closed" animate="open"
                    onClick={() => navigate('/auth')} 
                    className="flex items-center justify-center gap-3 w-full p-5 bg-black text-white border-2 border-black font-black uppercase text-lg shadow-[6px_6px_0px_0px_#A3E635] active:translate-y-1 active:shadow-none transition-all group"
                >
                  <Zap size={24} className="text-[#A3E635] group-hover:animate-pulse" /> GAS Start Engine
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavbarHome;