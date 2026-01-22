import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api/api';
import { 
  CheckCircle, ChevronRight, Zap, AlertTriangle, 
  ShieldCheck, HelpCircle, ArrowDown, MousePointerClick, 
  Terminal, Database, BookOpen 
} from 'lucide-react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import NavbarHome from '../components/navigation/NavbarHome';

// --- KOMPONEN PENDUKUNG ---

const Marquee = ({ children }: { children: React.ReactNode }) => (
  <div className="overflow-hidden whitespace-nowrap bg-yellow-300 border-b-4 border-black py-1">
    <motion.div 
      animate={{ x: [0, -1000] }}
      transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
      className="inline-block text-xs font-black uppercase tracking-widest"
    >
      {children} {children} {children} {children}
    </motion.div>
  </div>
);

const BrutalButton = ({ children, onClick, variant = 'lime', className = '', disabled = false }: any) => {
    const bgColors = {
        lime: 'bg-[#A3E635] hover:bg-[#bef264]',
        black: 'bg-black text-white hover:bg-gray-900',
        cyan: 'bg-[#22D3EE] hover:bg-[#67e8f9]',
        orange: 'bg-orange-400 hover:bg-orange-300'
    };
    return (
        <motion.button
            disabled={disabled}
            onClick={onClick}
            whileHover={{ scale: 1.02, x: -4, y: -4, boxShadow: "8px 8px 0px 0px #000" }}
            whileTap={{ scale: 0.98, x: 0, y: 0, boxShadow: "0px 0px 0px 0px #000" }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            className={`relative border-4 border-black px-6 py-3 font-black uppercase tracking-wider shadow-[4px_4px_0px_0px_#000] transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${bgColors[variant as keyof typeof bgColors]} ${className}`}
        >
            {children}
        </motion.button>
    );
};

// --- MAIN COMPONENT ---
const LandingPage = () => {
  const navigate = useNavigate();
  const [subdomain, setSubdomain] = useState('');
  const [isAvailable, setIsAvailable] = useState<boolean | null>(null);
  const [loadingCheck, setLoadingCheck] = useState(false);

  // Parallax effect
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, 150]);
  const heroRotate = useTransform(scrollY, [0, 500], [0, -2]);

  const checkSubdomain = async (name: string) => {
    const formattedName = name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    setSubdomain(formattedName);
    
    if (formattedName.length < 3) {
      setIsAvailable(null);
      return;
    }
    setLoadingCheck(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      const res = await api.get(`/check-subdomain/${formattedName}`);
      setIsAvailable(res.data.available);
    } catch (err) {
      setIsAvailable(false);
    } finally {
        setLoadingCheck(false);
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#f4f4f0] text-black selection:bg-[#A3E635] selection:text-black overflow-x-hidden"
         style={{ backgroundImage: 'linear-gradient(#000000 1.2px, transparent 1.2px), linear-gradient(90deg, #000000 1.2px, transparent 1.2px)', backgroundSize: '40px 40px', backgroundPosition: '-1px -1px' }}>
      
        <div className="...">
    <NavbarHome activePage="home" /> {/* Ganti "learn" untuk LearnPage */}
    
    {/* ... Sisa konten halaman ... */}
    <header className="pt-32 ..."> 
      {/* Pastikan padding top header cukup besar karena navbar fixed */}
    </header>
  </div>
      {/* 2. HERO SECTION */}
      <section className="pt-40 pb-24 px-4 relative overflow-hidden">
        <div className="absolute top-32 right-0 w-64 h-64 bg-cyan-300 border-4 border-black rounded-full mix-blend-multiply filter blur-xl opacity-50 animate-pulse"></div>
        <div className="absolute bottom-0 left-10 w-48 h-48 bg-[#A3E635] border-4 border-black mix-blend-multiply filter blur-xl opacity-50 animate-blob"></div>

        <motion.div 
            style={{ y: heroY, rotate: heroRotate }}
            className="max-w-5xl mx-auto text-center relative z-10"
        >
          <motion.div 
            initial={{ scale: 0, rotate: 10 }} animate={{ scale: 1, rotate: -2 }} transition={{ type: "spring", bounce: 0.5 }}
            className="inline-flex items-center gap-2 bg-yellow-300 px-6 py-2 text-sm font-black border-4 border-black shadow-[6px_6px_0px_0px_#000] mb-8 uppercase tracking-widest"
          >
            <Terminal size={18} /> PROTOKOL: TANPA RIBET.
          </motion.div>

          <h1 className="text-6xl md:text-9xl font-black tracking-tighter text-black mb-6 leading-[0.85] uppercase">
            BIKIN WEBSITE <span className="text-transparent bg-clip-text bg-gradient-to-r from-black to-gray-700 stroke-black stroke-2" style={{ WebkitTextStroke: '3px black' }}>BISNIS</span> <br />
            <span className="relative inline-block mt-2">
                <span className="absolute inset-0 bg-[#A3E635] border-4 border-black transform translate-x-2 translate-y-2"></span>
                <span className="relative bg-white border-4 border-black px-4 z-10 inline-block">LANGSUNG JADI.</span>
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl font-bold text-black bg-white border-4 border-black p-4 inline-block mb-12 max-w-3xl mx-auto leading-relaxed font-mono shadow-[6px_6px_0px_0px_#000] transform rotate-1">
            <span className="bg-yellow-300 px-1">Punya usaha tapi gaptek?</span> Di sini, bikin website semudah ngisi formulir sensus. Tanpa coding. Tanpa drama.
          </p>

          {/* Subdomain Checker */}
          <div className="max-w-3xl mx-auto bg-white p-6 border-4 border-black shadow-[16px_16px_0px_0px_#000] mb-10 relative">
            <div className="absolute top-2 left-2 w-3 h-3 border-2 border-black rounded-full bg-gray-300"></div>
            <div className="absolute top-2 right-2 w-3 h-3 border-2 border-black rounded-full bg-gray-300"></div>
            <div className="absolute bottom-2 left-2 w-3 h-3 border-2 border-black rounded-full bg-gray-300"></div>
            <div className="absolute bottom-2 right-2 w-3 h-3 border-2 border-black rounded-full bg-gray-300"></div>

            <label className="block text-left font-black uppercase mb-2 text-sm bg-yellow-300 inline-block px-2 border-2 border-black">/// INPUT NAMA USAHA ///</label>
            <div className="flex flex-col md:flex-row items-stretch gap-4">
              <div className="flex-1 relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="font-black text-gray-400">Isi &gt;</span>
                </div>
                <input
                  type="text"
                  placeholder="warung-gue"
                  value={subdomain}
                  className="w-full py-4 pl-20 pr-4 outline-none text-2xl font-black font-mono text-black placeholder:text-gray-300 border-4 border-black bg-gray-50 focus:bg-cyan-50 focus:shadow-[4px_4px_0px_0px_#000] transition-all uppercase"
                  onChange={(e) => checkSubdomain(e.target.value)}
                />
                <div className="hidden md:flex absolute right-0 top-0 h-full items-center bg-black text-white px-4 font-black font-mono border-l-4 border-black">
                    .SIAPAKAI.COM
                </div>
              </div>
              <BrutalButton 
                disabled={!isAvailable || loadingCheck}
                onClick={() => navigate('/auth')}
                className="h-auto flex items-center justify-center gap-2 text-lg"
              >
                 {loadingCheck ? 'MEMPROSES...' : 'CLAIM NAMA INI'} <MousePointerClick size={24} strokeWidth={3} />
              </BrutalButton>
            </div>
            
            <AnimatePresence mode="wait">
                {subdomain.length >= 3 && (
                <motion.div 
                    initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                    className="mt-4 text-left font-mono font-bold flex items-center"
                >
                    {loadingCheck && <span className="bg-yellow-300 border-2 border-black px-2 flex items-center gap-2"><div className="animate-spin w-4 h-4 border-2 border-black border-t-transparent rounded-full"></div> CHECKING DATABASE...</span>}
                    {!loadingCheck && isAvailable === true && <span className="bg-[#A3E635] border-2 border-black px-2 text-black">✅ STATUS: TERSEDIA. AMANKAN SEKARANG!</span>}
                    {!loadingCheck && isAvailable === false && <span className="bg-red-500 border-2 border-black px-2 text-white">❌ ERROR: SUDAH DIGUNAKAN. COBA LAIN.</span>}
                </motion.div>
                )}
            </AnimatePresence>
          </div>

          <motion.button 
            onClick={() => scrollToSection('masalah')}
            whileHover={{ y: 5 }}
            className="flex flex-col items-center mx-auto font-black uppercase tracking-widest text-sm group"
          >
            <span className="bg-white px-2 border-2 border-black group-hover:bg-yellow-300 transition-colors">Scroll Untuk Data Lebih Lanjut</span>
            <ArrowDown size={24} strokeWidth={3} className="mt-2 animate-bounce" />
          </motion.button>
        </motion.div>
      </section>

      {/* 3. MASALAH */}
      <section id="masalah" className="py-24 bg-red-600 border-t-4 border-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')]"></div>
        
        <div className="max-w-6xl mx-auto px-6 relative z-10">
            <div className="text-center mb-16">
                <div className="inline-block bg-black text-white border-4 border-white px-4 py-1 font-black uppercase text-xl mb-4 rotate-2">Warning: Realita Pahit</div>
                <h2 className="text-5xl md:text-7xl font-black uppercase text-white leading-[0.9] text-shadow-[4px_4px_0px_#000]">
                    Kenapa Bikin Website <br/> Itu Sering <span className="bg-black px-2 text-red-500 underline decoration-white decoration-4">Gagal?</span>
                </h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
                {[
                    { title: "BINGUNG START", desc: "Gak tau mulai dari mana, kebanyakan tutorial bikin pusing." },
                    { title: "TAKUT JELEK", desc: "Takut desainnya norak dan malah bikin malu usaha." },
                    { title: "MABOK TEKNIS", desc: "Hosting, Domain, SSL, DNS... apaan tuh??" },
                    { title: "WAKTU HABIS", desc: "Keburu sibuk ngurusin pesanan, gak sempet ngoding." },
                    { title: "UJUNGLA WA DOANG", desc: "Akhirnya balik lagi cuma ngandelin status WhatsApp." }
                ].map((item, idx) => (
                    <motion.div 
                        key={idx}
                        whileHover={{ scale: 1.05, rotate: idx % 2 === 0 ? 2 : -2 }}
                        className="bg-white border-4 border-black p-6 shadow-[8px_8px_0px_0px_#000] flex flex-col gap-4 relative overflow-hidden group"
                    >
                        <div className="absolute -right-4 -top-4 text-red-100 opacity-50 group-hover:text-red-500 transition-colors font-black text-8xl z-0">
                            {idx + 1}
                        </div>
                        <AlertTriangle className="text-red-600 min-w-[32px] z-10 relative" size={32} strokeWidth={3} />
                        <div className="z-10 relative">
                            <h3 className="font-black text-2xl uppercase mb-2 bg-red-600 text-white inline-block px-1">{item.title}</h3>
                            <p className="font-mono font-bold text-sm leading-tight">{item.desc}</p>
                        </div>
                    </motion.div>
                ))}
                <div className="bg-black text-white border-4 border-white p-8 shadow-[8px_8px_0px_0px_rgba(255,255,255,1)] flex flex-col justify-center text-center rotate-1">
                    <span className="font-black text-2xl uppercase text-[#A3E635]">AKIBATNYA:</span>
                    <span className="font-mono font-bold">Usaha kamu kelihatan kurang serius di mata pelanggan zaman now.</span>
                </div>
            </div>
        </div>
      </section>

      {/* 4. SOLUSI KAMI */}
      <section className="py-28 bg-white border-t-4 border-black relative">
        <div className="absolute inset-0 flex justify-around pointer-events-none opacity-20">
            <div className="w-0.5 bg-black h-full"></div>
            <div className="w-0.5 bg-black h-full"></div>
            <div className="w-0.5 bg-black h-full"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16 relative z-10">
           <div className="flex-1">
               <div className="inline-flex items-center gap-2 bg-cyan-300 border-2 border-black px-3 py-1 text-sm font-black mb-6 shadow-[4px_4px_0px_0px_#000]">
                    <Database size={18} /> SOLUSI KAMI
               </div>
               <h2 className="text-5xl md:text-6xl font-black mb-8 leading-[0.9] uppercase">
                   Website Itu <span className="bg-black text-white px-2">Data</span>,<br/> Bukan Sekadar Desain.
               </h2>
               <p className="text-xl font-bold text-black mb-8 font-mono bg-gray-100 p-4 border-l-4 border-black">
                   Kamu nggak perlu jadi desainer. Cukup input data usaha kamu, biar sistem kami yang merakitnya jadi website profesional.
               </p>
               <div className="space-y-4 font-mono">
                   {[
                       "Input Nama, Deskripsi, Kontak",
                       "Upload Logo/Foto Produk",
                       "Pilih Kategori (Template Otomatis)",
                       "Klik Publish. Selesai."
                   ].map((item, i) => (
                       <motion.div 
                        whileHover={{ x: 10 }}
                        key={i} className="flex items-center gap-4 font-bold border-2 border-black p-3 bg-white shadow-[4px_4px_0px_0px_#000] group hover:bg-cyan-50 transition-colors">
                           <div className="w-8 h-8 bg-black border-2 border-black flex items-center justify-center text-[#A3E635] font-black group-hover:bg-[#A3E635] group-hover:text-black transition-colors">OK</div>
                           {item}
                       </motion.div>
                   ))}
               </div>
           </div>
           
           <motion.div 
                whileHover={{ rotate: 0, scale: 1.02 }}
                className="flex-1 w-full bg-cyan-300 border-4 border-black p-10 shadow-[16px_16px_0px_0px_#000] rotate-2 transition-all relative"
            >
               <div className="absolute top-2 left-2 right-2 flex gap-2">
                   <div className="w-3 h-3 rounded-full bg-red-500 border border-black"></div>
                   <div className="w-3 h-3 rounded-full bg-yellow-500 border border-black"></div>
                   <div className="w-3 h-3 rounded-full bg-green-500 border border-black"></div>
               </div>
               <div className="mt-6 border-4 border-black bg-white p-6 font-mono text-center">
                   <Terminal size={48} className="mx-auto mb-4" />
                   <h3 className="text-3xl font-black mb-2 uppercase">KESIMPULAN LOGIS:</h3>
                   <p className="font-bold">Kalau kamu bisa ngisi formulir KTP, berarti kamu bisa bikin website di Siapakai.</p>
               </div>
               <div className="mt-4 text-center font-black uppercase tracking-widest">/// END OF TRANSMISSION ///</div>
           </motion.div>
        </div>
      </section>

      {/* 5. CARA KERJA */}
      <section id="cara-kerja" className="py-28 bg-yellow-300 border-t-4 border-black overflow-hidden relative">
        <div className="absolute top-1/2 left-0 w-full h-12 bg-black -translate-y-1/2 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/diagmonds.png')]"></div>
        
        <div className="max-w-6xl mx-auto px-6 relative z-10">
            <h2 className="text-6xl font-black text-center mb-20 uppercase leading-none">
                Cuma 3 Langkah. <br/> <span className="bg-black text-yellow-300 px-4">Gak Pake Ribet.</span>
            </h2>
            
            <div className="grid md:grid-cols-3 gap-12 relative">
                <div className="hidden md:block absolute top-1/2 left-1/3 w-1/3 h-4 bg-black -translate-y-1/2 z-0"></div>
                <div className="hidden md:block absolute top-1/2 right-0 w-1/3 h-4 bg-black -translate-y-1/2 z-0"></div>

                <motion.div whileHover={{ y: -10 }} className="bg-white border-4 border-black p-8 relative shadow-[12px_12px_0px_0px_#000] z-10 group">
                    <div className="absolute -top-8 -left-4 w-16 h-16 bg-black text-white flex items-center justify-center font-black text-3xl border-4 border-white shadow-lg group-hover:bg-[#A3E635] group-hover:text-black transition-colors">1</div>
                    <h3 className="text-3xl font-black mb-4 mt-4 uppercase">Daftar & Pilih</h3>
                    <p className="font-mono font-bold text-sm">Pilih kategori bisnis. Template langsung menyesuaikan. Gak perlu mikir desain dari nol.</p>
                </motion.div>

                <motion.div whileHover={{ y: -10 }} className="bg-white border-4 border-black p-8 relative shadow-[12px_12px_0px_0px_#000] z-10 md:-rotate-2 group">
                    <div className="absolute -top-8 -left-4 w-16 h-16 bg-black text-white flex items-center justify-center font-black text-3xl border-4 border-white shadow-lg group-hover:bg-cyan-300 group-hover:text-black transition-colors">2</div>
                    <h3 className="text-3xl font-black mb-4 mt-4 uppercase">Isi Data Pokok</h3>
                    <p className="font-mono font-bold text-sm">Input Nama, Deskripsi, Kontak. Semudah update status di sosmed. Kami yang susun jadi web.</p>
                </motion.div>

                <motion.div whileHover={{ y: -10 }} className="bg-[#A3E635] border-4 border-black p-8 relative shadow-[12px_12px_0px_0px_#000] z-10 md:rotate-2 group">
                    <div className="absolute -top-8 -left-4 w-16 h-16 bg-black text-white flex items-center justify-center font-black text-3xl border-4 border-white shadow-lg group-hover:bg-white group-hover:text-black transition-colors">3</div>
                    <h3 className="text-3xl font-black mb-4 mt-4 uppercase">Langsung Online!</h3>
                    <p className="font-mono font-bold text-sm">Website dapat URL sendiri, siap disebar ke pelanggan. Tanpa nunggu, tanpa install.</p>
                </motion.div>
            </div>
        </div>
      </section>

      {/* 6. TARGET & PRICING */}
      <section className="py-28 bg-white border-t-4 border-black">
         <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16">
             <div className="space-y-8">
                 <div className="inline-block border-4 border-black p-2 bg-purple-300 shadow-[4px_4px_0px_0px_#000]">
                    <h3 className="text-3xl font-black uppercase">Target User_ID:</h3>
                 </div>
                 <div className="grid grid-cols-1 gap-4 font-mono">
                    {[
                        "UMKM / Pemilik Usaha Kecil",
                        "Penjual Makanan / Produk Rumahan",
                        "Freelancer / Jasa Professional",
                        "Siapapun yang mau kelihatan pro tapi gaptek"
                    ].map((item, i) => (
                        <motion.div whileHover={{ x: 10, backgroundColor: '#d8b4fe' }} key={i} className="flex items-center gap-4 p-4 border-2 border-black shadow-[4px_4px_0px_0px_#000] bg-purple-50 transition-colors cursor-default">
                            <div className="w-4 h-4 bg-black"></div>
                            <span className="font-bold uppercase text-sm">{item}</span>
                        </motion.div>
                    ))}
                 </div>
             </div>

             <div className="bg-black text-white p-10 border-4 border-black shadow-[16px_16px_0px_0px_#A3E635] relative overflow-hidden">
                 <div className="absolute -right-12 top-8 bg-[#A3E635] text-black font-black text-xl px-12 py-2 rotate-45 border-y-4 border-black">GRATIS!</div>
                 
                 <h3 className="text-4xl font-black uppercase mb-6 text-[#A3E635]">Kenapa Gratis? Ada Udang Dibalik Batu?</h3>
                 <p className="font-bold text-lg mb-8 font-mono leading-relaxed">Nggak ada. Konsep kami simpel: Pakai dulu, bayar kalau usahamu sudah butuh fitur lebih.</p>
                 <div className="space-y-4 font-mono text-sm">
                     <div className="border-2 border-[#A3E635] p-4 bg-gray-900 flex items-start gap-3">
                        <CheckCircle className="text-[#A3E635] flex-shrink-0" />
                        <span>Website dasar (subdomain) GRATIS SELAMANYA.</span>
                     </div>
                     <div className="border-2 border-white p-4 bg-gray-900 flex items-start gap-3 opacity-70">
                        <CheckCircle className="text-white flex-shrink-0" />
                        <span>Tidak ada biaya siluman / tersembunyi.</span>
                     </div>
                     <div className="border-2 border-white p-4 bg-gray-900 flex items-start gap-3 opacity-70">
                        <CheckCircle className="text-white flex-shrink-0" />
                        <span>Tidak ada paksaan upgrade. Bebas.</span>
                     </div>
                 </div>
                 <p className="mt-8 font-black uppercase text-[#A3E635]">// KAMI PERCAYA UMKM HARUS BISA GO DIGITAL TANPA MODAL GEDE.</p>
             </div>
         </div>
      </section>

      {/* 7. TRUST BANNER */}
      <section className="py-16 bg-cyan-300 border-y-4 border-black">
          <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
              <div className="bg-black p-4 border-4 border-white shadow-[8px_8px_0px_0px_#000] rotate-3">
                <ShieldCheck size={64} className="text-cyan-300" strokeWidth={2} />
              </div>
              <div>
                <h2 className="text-3xl font-black uppercase mb-2">Aman & Terpercaya. Titik.</h2>
                <p className="font-bold font-mono text-lg max-w-2xl">
                    Data usaha 100% milik kamu. Platform kami mengikuti standar keamanan digital. Kamu fokus jualan, urusan teknis yang bikin pusing biar kami yang handle.
                </p>
              </div>
          </div>
      </section>

      {/* --- NEW SECTION: INFO SIAP BELAJAR (PROMO) ADDED HERE --- */}
      <section className="py-24 bg-orange-300 border-b-4 border-black relative overflow-hidden">
         {/* Background Pattern */}
         <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')]"></div>
         
         <div className="max-w-6xl mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-12">
             <div className="flex-1 text-center md:text-left">
                 <div className="inline-block bg-black text-white px-4 py-1 font-black text-sm uppercase mb-4 transform -rotate-2">
                    ACADEMY /// SIAPBELAJAR.IO
                 </div>
                 <h2 className="text-5xl md:text-7xl font-black uppercase mb-6 leading-none tracking-tighter">
                     Pengen Bisa <br/> <span className="text-white text-stroke-black">Ngoding Sendiri?</span>
                 </h2>
                 <p className="text-xl font-bold font-mono mb-8 border-l-8 border-black pl-6 bg-white/50 p-4">
                     Gak puas pakai template? Mau bikin yang lebih custom? Belajar coding dari nol di akademi kami. 
                     Gratis, materi bahasa manusia, langsung praktik.
                 </p>
                 <BrutalButton variant="black" onClick={() => navigate('/learn')} className="text-xl px-10 py-5">
                     <span className="flex items-center gap-3">
                        LIHAT MATERI BELAJAR <BookOpen />
                     </span>
                 </BrutalButton>
             </div>

             <motion.div 
                whileHover={{ rotate: 0, scale: 1.05 }}
                className="flex-1 w-full bg-white border-4 border-black p-8 shadow-[12px_12px_0px_0px_#000] rotate-3 transition-all"
             >
                 <div className="flex items-center gap-4 mb-6 border-b-4 border-black pb-4">
                     <div className="w-16 h-16 bg-orange-400 border-4 border-black flex items-center justify-center">
                        <BookOpen size={32} strokeWidth={3} />
                     </div>
                     <div>
                         <h3 className="font-black text-2xl uppercase leading-none">Kurikulum <br/> Pemula</h3>
                         <p className="font-mono text-xs font-bold text-gray-500">ZERO TO HERO PATH</p>
                     </div>
                 </div>
                 <ul className="space-y-3 font-mono font-bold text-sm">
                     {[
                         "HTML & CSS Dasar (Struktur Web)",
                         "JavaScript untuk Interaksi",
                         "React JS (Framework Modern)",
                         "Studi Kasus: Bikin Web Portofolio"
                     ].map((item, i) => (
                         <li key={i} className="flex items-center gap-3">
                             <div className="w-5 h-5 bg-black text-[#A3E635] flex items-center justify-center text-xs">✓</div>
                             {item}
                         </li>
                     ))}
                 </ul>
             </motion.div>
         </div>
      </section>

      {/* 8. FAQ */}
      <section className="py-28 bg-white">
          <div className="max-w-5xl mx-auto px-6">
              <h2 className="text-5xl font-black text-center mb-16 uppercase bg-black text-white inline-block px-4 py-2 border-4 border-black shadow-[8px_8px_0px_0px_#A3E635] mx-auto display-block relative left-1/2 -translate-x-1/2">
                  DATABASE PERTANYAAN (FAQ)
              </h2>
              <div className="grid md:grid-cols-2 gap-8 font-mono">
                  {[
                      { q: "Q: Beneran gratis nih?", a: "A: IYA. Versi dasar gratis tis tis." },
                      { q: "Q: Harus bisa ngoding/IT?", a: "A: NGGAK SAMA SEKALI. Kalau bisa main FB, bisa pakai ini." },
                      { q: "Q: Datanya bisa diubah?", a: "A: BISA. Kapan aja lewat dashboard admin." },
                      { q: "Q: Tampilan di HP bagus?", a: "A: OTOMATIS BAGUS (Responsif). Gak perlu diatur lagi." },
                      { q: "Q: Website saya aman?", a: "A: AMAN. Kami pakai infrastruktur modern." }
                  ].map((item, i) => (
                      <motion.div whileHover={{ y: -5 }} key={i} className="border-4 border-black p-6 shadow-[6px_6px_0px_0px_#000] bg-gray-50 hover:bg-yellow-50 transition-colors group relative overflow-hidden">
                          <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(transparent_50%,_rgba(0,0,0,0.05)_50%)] bg-[length:100%_4px]"></div>
                          <h4 className="font-black text-lg mb-3 flex items-start gap-3 uppercase group-hover:text-red-600 transition-colors">
                              <HelpCircle size={20} className="mt-0.5 flex-shrink-0" strokeWidth={3} /> {item.q}
                          </h4>
                          <div className="text-sm font-bold border-l-4 border-black pl-4 ml-2 bg-white p-2">
                              {item.a}
                          </div>
                      </motion.div>
                  ))}
              </div>
          </div>
      </section>

      {/* 9. PENUTUP / CTA */}
      <section className="py-32 px-6 bg-[#A3E635] border-t-4 border-black text-center relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none select-none overflow-hidden">
            <div className="text-9xl font-black uppercase tracking-tighter leading-none text-black whitespace-nowrap rotate-12">
                GAS SEKARANG JANGAN DITUNDA GAS SEKARANG JANGAN DITUNDA
            </div>
        </div>

        <motion.div 
            initial={{ scale: 0.9, rotate: -2 }}
            whileInView={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", bounce: 0.5 }}
            className="max-w-3xl mx-auto bg-white border-4 border-black p-12 shadow-[20px_20px_0px_0px_#000] relative z-10"
        >
            <h2 className="text-4xl md:text-6xl font-black mb-6 uppercase leading-[0.9]">
                Website Pertamamu <br/> <span className="bg-black text-white px-2">Nggak Harus</span> Sempurna.
            </h2>
            <p className="text-2xl font-bold font-mono mb-10 bg-yellow-300 inline-block border-2 border-black px-4 py-2 shadow-[4px_4px_0px_0px_#000] rotate-1">
                Yang penting, mulai dulu aja. Titik.
            </p>
            
            <div>
                <BrutalButton 
                    onClick={() => navigate('/auth')}
                    variant="black"
                    className="text-xl py-6 px-12 w-full md:w-auto"
                >
                    MULAI BUAT WEBSITE SEKARANG <ChevronRight className="inline-block ml-2 mb-1" size={24} strokeWidth={4} />
                </BrutalButton>
            </div>
        </motion.div>
      </section>

      {/* 10. FOOTER */}
      <footer className="bg-black text-white py-16 border-t-8 border-[#A3E635] font-mono">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-[#A3E635] border-4 border-white flex items-center justify-center text-black shadow-[4px_4px_0px_0px_#fff]">
                <Zap size={28} strokeWidth={3} />
                </div>
                <span className="text-3xl font-black italic tracking-tighter">SIAPAKAI<span className="text-[#A3E635]">.</span>OS</span>
            </div>
            <p className="font-bold text-sm max-w-xs">
                Platform No-Code paling barbar untuk UMKM yang mau Go Digital tanpa ribet.
            </p>
          </div>
          
          <div className="flex flex-col md:items-end gap-4">
            <div className="flex gap-4 font-black uppercase text-sm">
                <a href="#" className="hover:text-[#A3E635] hover:underline decoration-4">Terms</a>
                <a href="#" className="hover:text-[#A3E635] hover:underline decoration-4">Privacy</a>
                <a href="#" className="hover:text-[#A3E635] hover:underline decoration-4">Contact</a>
            </div>
            <p className="font-bold text-xs text-gray-400 text-center md:text-right border-t-2 border-gray-800 pt-4 mt-2">
                &copy; 2026 SIAPAKAI INC. SYSTEM STATUS: ALL SYSTEMS GO.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;