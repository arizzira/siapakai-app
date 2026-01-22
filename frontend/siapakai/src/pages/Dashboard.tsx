import React, { useEffect, useState } from 'react';
import api from '../services/api/api';
import { 
  Plus, Globe, Trash2, ExternalLink, 
  Server, Database, Loader2, Menu, Activity, LayoutTemplate 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
// IMPORT SIDEBAR BARU
import SidebarDashboard from '../components/navigation/SidebarDashboard';

// --- DEKORASI VISUAL ---
const Bolt = ({ className }: { className: string }) => (
  <div className={`absolute w-3 h-3 border-2 border-black rounded-full bg-gray-300 flex items-center justify-center z-10 ${className}`}>
    <div className="w-full h-[1px] bg-black rotate-45"></div>
  </div>
);

// --- KOMPONEN LOADING ---
const DashboardSkeleton = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 animate-pulse">
    {[1, 2, 3].map((i) => (
      <div key={i} className="h-64 bg-gray-200 border-4 border-black shadow-[8px_8px_0px_0px_#000] relative">
         <div className="absolute inset-0 flex items-center justify-center">
            <Loader2 className="animate-spin text-gray-400" size={40} />
         </div>
         <div className="absolute bottom-4 left-4 right-4 h-8 bg-gray-300 border-2 border-black"></div>
      </div>
    ))}
  </div>
);

// --- KOMPONEN TICKER ---
const SystemTicker = () => (
    <div className="bg-black text-[#A3E635] border-y-4 border-black py-1 overflow-hidden flex items-center gap-4">
        <div className="px-4 font-black bg-[#A3E635] text-black text-xs uppercase shrink-0">SYSTEM STATUS</div>
        <motion.div 
            animate={{ x: [0, -1000] }}
            transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
            className="whitespace-nowrap font-mono text-xs font-bold tracking-widest"
        >
            /// SERVER: ONLINE /// LATENCY: LOW /// DATABASE: CONNECTED /// USER SESSION: ACTIVE /// SECURE CONNECTION ESTABLISHED /// ALL SYSTEMS GO ///
        </motion.div>
    </div>
);

const Dashboard = () => {
  const [sites, setSites] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  
  const userId = localStorage.getItem('userId');
  const userName = localStorage.getItem('userName') || 'Commander';
  const userPlan = localStorage.getItem('userPlan') || 'FREE';

  useEffect(() => {
    const fetchSites = async () => {
      if (!userId) return;
      try {
        const { data } = await api.get(`/sites/user/${userId}`);
        setSites(data);
      } catch (err) {
        console.error("Gagal mengambil data situs asli.");
      } finally {
        setLoading(false);
      }
    };
    fetchSites();
  }, [userId]);

  const handleDelete = async (id: string) => {
    if (window.confirm("CONFIRM DELETION? Tindakan ini permanen.")) {
      try {
        await api.delete(`/sites/${id}`);
        setSites(sites.filter((site) => site.id !== id));
      } catch (err) {
        alert("Gagal menghapus situs.");
      }
    }
  };

  const maxSites = userPlan === 'FREE' ? 3 : 10;
  const usagePercent = Math.min((sites.length / maxSites) * 100, 100);

  return (
    <div className="min-h-screen bg-[#f0f0f0] bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px] flex font-sans text-black selection:bg-[#A3E635]">
      
      {/* 1. INTEGRASI SIDEBAR DASHBOARD */}
      <SidebarDashboard 
        isMobileOpen={isMobileMenuOpen} 
        setIsMobileOpen={setIsMobileMenuOpen}
        userName={userName}
        userPlan={userPlan}
      />

      {/* 2. MAIN CONTENT */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        
        {/* Top Header */}
        <header className="px-4 md:px-8 py-4 md:py-5 flex justify-between items-center bg-white border-b-4 border-black z-20 sticky top-0">
          <div className="flex items-center gap-4">
             {/* Tombol Menu Mobile */}
             <button 
                onClick={() => setIsMobileMenuOpen(true)}
                className="lg:hidden p-2 bg-[#A3E635] border-2 border-black shadow-[2px_2px_0px_0px_#000] active:translate-y-1 active:shadow-none transition-all"
             >
                 <Menu size={24} strokeWidth={3} />
             </button>

             <h2 className="text-lg md:text-xl font-black text-black uppercase tracking-tight flex items-center gap-2">
               <Activity className="animate-pulse text-[#A3E635] hidden md:block" />
               <span className="bg-yellow-300 px-2 border-2 border-black shadow-[2px_2px_0px_0px_#000] text-sm md:text-base">CONTROL CENTER</span>
             </h2>
          </div>
          
          <div className="flex items-center gap-4">
            {/* User Badge Desktop */}
            <motion.div 
                whileHover={{ y: 2 }}
                className="hidden md:flex items-center gap-3 bg-white pl-2 pr-4 py-1.5 border-2 border-black shadow-[4px_4px_0px_0px_#000] cursor-default"
            >
              <div className="w-8 h-8 bg-black flex items-center justify-center text-white border border-black font-black">
                 {userName.charAt(0)}
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-black leading-none uppercase">{userName}</p>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">PLAN: {userPlan}</p>
              </div>
            </motion.div>
          </div>
        </header>

        {/* System Ticker */}
        <SystemTicker />

        <div className="p-4 md:p-8 overflow-y-auto scrollbar-hide pb-24">
          
          {/* Greeting & Action */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6"
          >
            <div>
              <div className="text-xs font-bold font-mono text-gray-500 mb-1 bg-white inline-block px-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,0.2)]">
                  USER_ID: {userId?.substring(0,8)}...
              </div>
              <h1 className="text-3xl md:text-5xl font-black text-black uppercase leading-[0.9] mt-2">
                Manage Your <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-black to-gray-500">Digital Assets</span>
              </h1>
            </div>
            
            <motion.button 
              onClick={() => navigate('/templates')}
              whileHover={{ scale: 1.05, rotate: 2 }}
              whileTap={{ scale: 0.95 }}
              className="w-full md:w-auto flex items-center justify-center gap-2 bg-black text-white border-4 border-black px-8 py-4 font-black text-sm uppercase shadow-[6px_6px_0px_0px_#A3E635] hover:bg-[#A3E635] hover:text-black hover:shadow-[6px_6px_0px_0px_#000] transition-all"
            >
              <Plus size={24} strokeWidth={4} /> Initialize New Site
            </motion.button>
          </motion.div>

          {/* DASHBOARD WIDGETS */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
            
            {/* Widget 1 - Plan */}
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="md:col-span-1 bg-purple-500 p-6 border-4 border-black shadow-[8px_8px_0px_0px_#000] relative overflow-hidden group"
            >
               <Bolt className="top-2 right-2" />
               <Bolt className="bottom-2 left-2" />
               <div className="relative z-10 text-white">
                  <p className="text-xs font-black uppercase tracking-widest border-b-2 border-white/50 pb-2 mb-4 inline-block">Subscription</p>
                  <h2 className="text-5xl font-black mb-2 tracking-tighter">{userPlan}</h2>
                  <p className="text-xs font-mono bg-black/20 p-2 border border-white/30">
                     {userPlan === 'FREE' ? 'LIMITED ACCESS' : 'UNLIMITED POWER'}
                  </p>
               </div>
            </motion.div>

            {/* Widget 2 - Active Sites */}
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="md:col-span-1 bg-white p-6 border-4 border-black shadow-[8px_8px_0px_0px_#000] relative"
            >
               <Bolt className="top-2 left-2" />
               <div className="flex justify-between items-start">
                   <p className="text-xs font-black text-black uppercase tracking-widest bg-yellow-300 px-1 border-2 border-black">Active Units</p>
                   <Server size={24} />
               </div>
               <div className="mt-6 flex items-baseline gap-2">
                   <h2 className="text-6xl font-black text-black leading-none">{sites.length}</h2>
                   <span className="text-xs font-bold text-gray-500">SITES</span>
               </div>
            </motion.div>

            {/* Widget 3 - Usage */}
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="md:col-span-2 bg-yellow-300 p-6 border-4 border-black shadow-[8px_8px_0px_0px_#000] flex flex-col justify-center relative"
            >
               <div className="absolute top-0 right-0 bg-black text-white px-3 py-1 text-xs font-bold border-l-4 border-b-4 border-black">
                  RESOURCE USAGE
               </div>
               <div className="flex justify-between items-end mb-2 mt-4">
                  <div className="flex flex-col">
                      <span className="text-xs font-black uppercase">Quota Usage</span>
                      <span className="text-3xl font-black font-mono">{usagePercent.toFixed(0)}%</span>
                  </div>
                  <span className="text-xs font-bold font-mono border-2 border-black bg-white px-2 py-1">
                      {sites.length} / {userPlan === 'FREE' ? '3' : '∞'} UNITS
                  </span>
               </div>
               <div className="h-8 w-full border-4 border-black bg-white relative p-1">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${usagePercent}%` }}
                    transition={{ duration: 1, ease: "circOut" }}
                    className={`h-full border-2 border-black ${usagePercent > 90 ? 'bg-red-500' : 'bg-black'}`}
                  >
                      <div className="w-full h-full opacity-30 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')]"></div>
                  </motion.div>
               </div>
            </motion.div>
          </div>

          {/* SITE LIST SECTION */}
          <div className="space-y-8">
            <div className="flex items-center gap-4">
               <div className="bg-black text-white px-4 py-2 text-lg font-black uppercase border-4 border-black shadow-[4px_4px_0px_0px_rgba(163,230,53,1)] transform -rotate-1">
                   DEPLOYED SITES
               </div>
               <div className="h-1 flex-1 bg-black opacity-20 border-t-2 border-black border-dashed"></div>
            </div>
            
            {loading ? (
                <DashboardSkeleton />
            ) : (
                <motion.div 
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
                    initial="hidden"
                    animate="visible"
                    variants={{
                        hidden: { opacity: 0 },
                        visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
                    }}
                >
                  {sites.length > 0 ? sites.map((site: any) => (
                    <motion.div 
                        key={site.id} 
                        variants={{
                            hidden: { y: 20, opacity: 0 },
                            visible: { y: 0, opacity: 1 }
                        }}
                        whileHover={{ y: -8, boxShadow: "12px 12px 0px 0px #000" }}
                        className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_#000] transition-all duration-300 flex flex-col relative group"
                    >
                      <Bolt className="-top-2 -left-2" />
                      <Bolt className="-top-2 -right-2" />

                      <div className="p-6 border-b-4 border-black bg-gray-100 group-hover:bg-[#A3E635] transition-colors relative overflow-hidden">
                         <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20">
                             <Database size={64} />
                         </div>
                         <div className="flex justify-between items-start mb-4 relative z-10">
                            <div className="w-10 h-10 bg-white border-2 border-black flex items-center justify-center shadow-[3px_3px_0px_0px_#000]">
                                <Globe size={20} />
                            </div>
                            <span className={`text-[10px] font-black px-2 py-1 border-2 border-black uppercase shadow-[2px_2px_0px_0px_#000] ${site.status === 'ACTIVE' ? 'bg-white text-black' : 'bg-red-500 text-white'}`}>
                                {site.status || 'ACTIVE'}
                            </span>
                         </div>
                         <h3 className="text-2xl font-black text-black mb-1 uppercase leading-none truncate relative z-10">
                            {site.name}
                         </h3>
                         <p className="text-xs font-bold font-mono text-gray-600 truncate bg-white/50 inline-block px-1 border border-black/10 relative z-10">
                            {site.subdomain}.siapakai.com
                         </p>
                      </div>

                      <div className="p-4 bg-white flex items-center justify-between gap-2">
                          <motion.button 
                            whileHover={{ scale: 1.1, rotate: -5 }}
                            onClick={() => window.open(`/v/${site.subdomain}`, '_blank')}
                            className="p-3 border-2 border-black hover:bg-blue-300 shadow-[2px_2px_0px_0px_#000]"
                            title="Visit Site"
                          >
                            <ExternalLink size={18} strokeWidth={2.5} />
                          </motion.button>
                          
                          <div className="flex gap-2 w-full">
                            <motion.button 
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => navigate(`/editor/${site.id}`)}
                              className="flex-1 px-2 py-2 bg-black text-white text-xs font-black uppercase border-2 border-black hover:bg-white hover:text-black hover:shadow-[3px_3px_0px_0px_#000] transition-all"
                            >
                              EDIT SITE
                            </motion.button>
                            
                            <motion.button 
                               whileHover={{ scale: 1.1, rotate: 5, backgroundColor: "#ef4444", color: "#fff" }}
                               onClick={() => handleDelete(site.id)}
                               className="p-3 border-2 border-black text-black shadow-[2px_2px_0px_0px_#000]"
                               title="Destroy"
                            >
                              <Trash2 size={18} strokeWidth={2.5} />
                            </motion.button>
                          </div>
                      </div>
                    </motion.div>
                  )) : (
                      <div className="col-span-full py-24 bg-white border-4 border-dashed border-black flex flex-col items-center justify-center text-center px-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.05)] relative overflow-hidden">
                        <div className="bg-gray-100 p-6 rounded-full border-4 border-black mb-6 relative z-10">
                            <LayoutTemplate size={48} className="text-gray-400" />
                        </div>
                        <h3 className="text-3xl font-black uppercase mb-2 relative z-10">DATABASE KOSONG</h3>
                        <p className="text-black font-medium text-lg mb-8 max-w-md relative z-10">
                            Anda belum memiliki aset digital yang aktif. Mulai konstruksi sekarang.
                        </p>
                        <motion.button 
                          whileHover={{ scale: 1.05, boxShadow: "8px 8px 0px 0px #000" }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => navigate('/templates')}
                          className="relative z-10 bg-[#A3E635] text-black border-4 border-black px-10 py-4 font-black text-sm uppercase shadow-[4px_4px_0px_0px_#000] transition-all"
                        >
                          <span className="flex items-center gap-2"><Plus size={20} strokeWidth={4} /> INITIALIZE PROJECT</span>
                        </motion.button>
                        
                        <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] pointer-events-none"></div>
                      </div>
                  )}
                </motion.div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;