import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, LayoutDashboard, User } from 'lucide-react';

const NavbarTemplate = () => {
  const navigate = useNavigate();

  return (
    <>
      {/* BAGIAN MARQUEE (Teks Berjalan) */}
      <div className="overflow-hidden whitespace-nowrap bg-black text-[#A3E635] border-b-4 border-black py-2 z-50 relative">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="inline-block text-xs font-black uppercase tracking-widest font-mono"
        >
          /// SELECT TEMPLATE /// INIT SYSTEM /// NO CODE REQUIRED /// DEPLOY INSTANTLY /// READY TO USE /// 
        </motion.div>
      </div>

      {/* BAGIAN NAVBAR */}
      <nav className="h-20 bg-white border-b-4 border-black px-6 md:px-8 flex items-center justify-between sticky top-0 z-40 shadow-[0px_4px_0px_0px_rgba(0,0,0,0.05)]">
        <motion.div 
            whileHover={{ scale: 1.05, rotate: -2 }}
            className="flex items-center gap-2 cursor-pointer group" 
            onClick={() => navigate('/')}
        >
          <div className="w-10 h-10 bg-[#A3E635] border-2 border-black flex items-center justify-center text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] group-hover:shadow-none group-hover:translate-x-[2px] group-hover:translate-y-[2px] transition-all">
            <Zap size={24} strokeWidth={3} />
          </div>
          <span className="text-2xl font-black tracking-tighter italic uppercase hidden md:inline-block">Siapakai</span>
        </motion.div>

        <div className="flex items-center gap-4">
          <motion.button 
            whileHover={{ scale: 1.05, boxShadow: "4px 4px 0px 0px #000" }}
            whileTap={{ scale: 0.95, x: 0, y: 0, boxShadow: "0px 0px 0px 0px #000" }}
            onClick={() => navigate('/dashboard')} 
            className="flex items-center gap-2 px-4 md:px-6 py-2.5 text-xs md:text-sm font-black text-black bg-white border-2 border-black shadow-[2px_2px_0px_0px_#000] transition-all uppercase"
          >
            <LayoutDashboard size={18} strokeWidth={3} />
            <span className="hidden md:inline">Dashboard</span>
          </motion.button>
          
          <div className="w-10 h-10 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] bg-gray-200 flex items-center justify-center overflow-hidden relative group cursor-pointer hover:bg-[#A3E635] transition-colors">
             <User size={20} className="text-black" />
          </div>
        </div>
      </nav>
    </>
  );
};

export default NavbarTemplate;