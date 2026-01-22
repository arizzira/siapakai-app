import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Zap, LayoutDashboard, LayoutTemplate, BookOpen, 
  Globe, BarChart3, Terminal, ShieldCheck, X, User 
} from 'lucide-react';

interface SidebarProps {
  isMobileOpen: boolean;
  setIsMobileOpen: (isOpen: boolean) => void;
  userName?: string;
  userPlan?: string;
}

const Bolt = ({ className }: { className: string }) => (
  <div className={`absolute w-3 h-3 border-2 border-black rounded-full bg-gray-300 flex items-center justify-center z-10 ${className}`}>
    <div className="w-full h-[1px] bg-black rotate-45"></div>
  </div>
);

const SidebarDashboard: React.FC<SidebarProps> = ({ isMobileOpen, setIsMobileOpen, userName = 'Commander', userPlan = 'FREE' }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard', color: 'bg-[#A3E635]' },
    { icon: LayoutTemplate, label: 'Build Site', path: '/templates', color: 'bg-yellow-100' },
    { icon: BookOpen, label: 'Siap Belajar', path: '/learn', color: 'bg-orange-300' },
    { icon: Globe, label: 'Domains', path: '/domains', color: 'bg-blue-200' },
    { icon: BarChart3, label: 'Analytics', path: '/analytics', color: 'bg-purple-200' },
  ];

  const NavContent = () => (
    <div className="flex flex-col h-full">
      {/* HEADER LOGO */}
      <motion.div 
        whileHover={{ scale: 1.02, x: 2 }}
        className="flex items-center gap-3 mb-10 px-2 cursor-pointer group" 
        onClick={() => navigate('/')}
      >
        <div className="w-12 h-12 bg-[#A3E635] border-4 border-black flex items-center justify-center text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:shadow-none group-hover:translate-x-[2px] group-hover:translate-y-[2px] transition-all">
          <Zap size={24} strokeWidth={3} />
        </div>
        <div>
            <span className="text-2xl font-black tracking-tighter italic uppercase block leading-none">Siapakai</span>
            <span className="text-[10px] font-mono font-bold bg-black text-white px-1">V.2.0</span>
        </div>
      </motion.div>

      {/* MENU ITEMS */}
      <nav className="space-y-4 flex-1">
        <div className="flex items-center gap-2 px-2 mb-2 opacity-50">
            <Terminal size={12} />
            <p className="text-[10px] font-black uppercase tracking-widest">Main Modules</p>
        </div>
        
        {menuItems.map((item) => {
           const isActive = location.pathname === item.path;
           return (
            <motion.button 
                key={item.path}
                onClick={() => { navigate(item.path); setIsMobileOpen(false); }}
                whileHover={{ x: 5 }}
                className={`w-full flex items-center gap-3 px-4 py-3 border-4 border-black font-black text-sm transition-all 
                  ${isActive 
                    ? `${item.color} shadow-[4px_4px_0px_0px_#000]` 
                    : 'bg-white shadow-[4px_4px_0px_0px_transparent] hover:shadow-[4px_4px_0px_0px_#000] hover:bg-gray-50'
                  }`}
            >
                <item.icon size={18} strokeWidth={3} /> {item.label.toUpperCase()}
            </motion.button>
           );
        })}
      </nav>

      {/* FOOTER BADGE */}
      <div className="mt-auto pt-6">
        <div className="p-4 bg-cyan-200 border-4 border-black shadow-[4px_4px_0px_0px_#000] text-center relative">
          <Bolt className="-top-2 -left-2" />
          <Bolt className="-top-2 -right-2" />
          <Bolt className="-bottom-2 -left-2" />
          <Bolt className="-bottom-2 -right-2" />
          
          <div className="flex justify-center mb-2">
              <ShieldCheck size={28} strokeWidth={2.5} />
          </div>
          <p className="text-xs font-black uppercase mb-3">Terdaftar PSE Kominfo</p>
          <button className="text-xs font-black text-white bg-black border-2 border-black px-4 py-2 w-full hover:bg-white hover:text-black transition-colors uppercase">
            Support
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* DESKTOP SIDEBAR */}
      <aside className="hidden lg:flex w-72 bg-white border-r-4 border-black flex-col sticky top-0 h-screen z-30 p-6 overflow-y-auto">
        <NavContent />
      </aside>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsMobileOpen(false)}
                className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm lg:hidden"
            />
            
            <motion.div 
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="fixed top-0 left-0 h-full w-80 bg-white border-r-4 border-black z-50 p-6 overflow-y-auto lg:hidden"
            >
                <div className="flex justify-between items-center mb-6">
                    <span className="text-xs font-black uppercase bg-black text-white px-2 py-1">NAVIGATION</span>
                    <button 
                        onClick={() => setIsMobileOpen(false)}
                        className="p-2 bg-red-500 text-white border-2 border-black shadow-[2px_2px_0px_0px_#000] active:translate-y-1 active:shadow-none"
                    >
                        <X size={20} strokeWidth={3} />
                    </button>
                </div>

                <NavContent />

                {/* Mobile User Profile */}
                <div className="mt-8 p-4 bg-gray-100 border-4 border-black">
                    <p className="text-xs font-black uppercase mb-2">User Profile</p>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-8 h-8 bg-black flex items-center justify-center text-white border border-black">
                            <User size={16} />
                        </div>
                        <div>
                            <p className="text-sm font-bold uppercase">{userName}</p>
                            <p className="text-[10px] text-gray-500 font-bold uppercase">Plan: {userPlan}</p>
                        </div>
                    </div>
                    <button className="w-full py-2 text-xs font-black uppercase border-2 border-black bg-white hover:bg-black hover:text-white transition-colors">
                        Logout
                    </button>
                </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default SidebarDashboard;