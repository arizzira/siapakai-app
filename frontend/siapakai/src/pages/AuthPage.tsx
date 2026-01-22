import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, Mail, Lock, User, Chrome, Facebook, 
  Zap, AlertCircle, Asterisk 
} from 'lucide-react';

// --- KOMPONEN PENDUKUNG ---

// 1. Marquee Background (Teks Berjalan)
const BackgroundMarquee = () => (
  <div className="absolute inset-0 pointer-events-none opacity-5 flex flex-col justify-between py-10 z-0 overflow-hidden">
    {[0, 1, 2, 3].map((i) => (
      <motion.div 
        key={i}
        className="whitespace-nowrap text-9xl font-black uppercase text-black"
        animate={{ x: i % 2 === 0 ? [0, -1000] : [-1000, 0] }}
        transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
      >
        SECURE ACCESS /// MEMBER AREA /// NO TRESPASSING /// AUTHORIZED ONLY ///
      </motion.div>
    ))}
  </div>
);

// 2. Dekorasi Baut (Industrial Look)
const Bolt = ({ className }: { className: string }) => (
  <div className={`absolute w-3 h-3 border-2 border-black rounded-full bg-gray-300 flex items-center justify-center ${className}`}>
    <div className="w-full h-[1px] bg-black rotate-45"></div>
  </div>
);

// 3. Input Field Brutal (Dengan Animasi Focus)
const BrutalInput = ({ icon: Icon, type, placeholder, onChange, required }: any) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="relative group">
      <label className="text-[10px] font-black uppercase mb-1 block tracking-widest pl-1">
        {placeholder} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative flex items-stretch">
        <div className={`w-12 border-2 border-r-0 border-black flex items-center justify-center transition-colors duration-300 ${isFocused ? 'bg-black text-[#A3E635]' : 'bg-gray-100 text-black'}`}>
          <Icon size={20} strokeWidth={2.5} />
        </div>
        <input 
          type={type} 
          required={required}
          placeholder={placeholder}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onChange={onChange}
          className="w-full px-4 py-3 border-2 border-black bg-white outline-none font-bold placeholder:text-gray-300 focus:bg-yellow-50 focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
        />
      </div>
    </div>
  );
};

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ email: '', password: '', name: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const url = isLogin ? '/api/auth/login' : '/api/auth/register';
    
    // Simulasi loading agar animasi terlihat (Hapus setTimeout di production)
    await new Promise(r => setTimeout(r, 1000));

    try {
      const { data } = await axios.post(`http://localhost:5000${url}`, formData);
      if (isLogin) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('userId', data.userId);
        navigate('/templates');
      } else {
        alert("Pendaftaran berhasil, silakan login.");
        setIsLogin(true);
      }
    } catch (err: any) {
      alert(err.response?.data?.error || "Terjadi kesalahan sistem.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#A3E635] flex flex-col items-center justify-center font-sans p-4 relative overflow-hidden">
      
      {/* Background Pattern & Marquee */}
      <div className="absolute inset-0 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px] opacity-20 pointer-events-none"></div>
      <BackgroundMarquee />

      {/* Tombol Kembali */}
      <motion.button 
        whileHover={{ scale: 1.05, x: -4, y: -4, boxShadow: "6px 6px 0px 0px #000" }}
        whileTap={{ scale: 0.95, x: 0, y: 0, boxShadow: "0px 0px 0px 0px #000" }}
        onClick={() => navigate('/')}
        className="absolute top-6 left-6 flex items-center gap-2 text-sm font-black text-black bg-white border-4 border-black px-6 py-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all z-50 uppercase"
      >
        <ArrowLeft size={20} strokeWidth={4} /> KEMBALI
      </motion.button>

      {/* Sticker Dekorasi Acak */}
      <motion.div 
        animate={{ rotate: [0, 10, 0] }} 
        transition={{ repeat: Infinity, duration: 5 }}
        className="absolute top-20 right-10 hidden md:block"
      >
        <Asterisk size={120} className="text-black opacity-10" />
      </motion.div>

      {/* Container Utama */}
      <motion.div 
        layout
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, type: "spring" }}
        className="w-full max-w-md relative z-10"
      >
        
        {/* Header Floating Badge */}
        <div className="flex justify-center mb-6 relative z-20">
             <motion.div 
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="bg-black text-white px-6 py-2 border-2 border-white shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)] transform -rotate-2"
             >
                <div className="flex items-center gap-2 font-black uppercase text-sm tracking-widest">
                    <Zap size={16} className="text-[#A3E635]" fill="#A3E635" />
                    {isLogin ? 'Secure Login' : 'Join The Club'}
                </div>
             </motion.div>
        </div>

        {/* MAIN CARD */}
        <div className="bg-white p-8 border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] relative">
          
          {/* Baut Dekorasi (Pojok Card) */}
          <Bolt className="top-2 left-2" />
          <Bolt className="top-2 right-2" />
          <Bolt className="bottom-2 left-2" />
          <Bolt className="bottom-2 right-2" />

          {/* Judul */}
          <div className="text-center mb-8 mt-2">
            <h1 className="text-4xl font-black italic uppercase tracking-tighter mb-2">Siapakai</h1>
            <p className="text-xs font-bold font-mono bg-yellow-300 inline-block px-2 border border-black">
                {isLogin ? '/// WELCOME BACK ///' : '/// NEW RECRUIT ///'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <AnimatePresence mode="popLayout">
              {!isLogin && (
                <motion.div 
                  initial={{ opacity: 0, height: 0, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, height: "auto", filter: 'blur(0px)' }}
                  exit={{ opacity: 0, height: 0, filter: 'blur(10px)' }}
                  className="overflow-hidden"
                >
                  <BrutalInput 
                    icon={User} 
                    type="text" 
                    placeholder="Nama Lengkap" 
                    required={!isLogin}
                    onChange={(e: any) => setFormData({...formData, name: e.target.value})} 
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <BrutalInput 
                icon={Mail} 
                type="email" 
                placeholder="Alamat Email" 
                required={true}
                onChange={(e: any) => setFormData({...formData, email: e.target.value})} 
            />

            <BrutalInput 
                icon={Lock} 
                type="password" 
                placeholder="Kata Sandi" 
                required={true}
                onChange={(e: any) => setFormData({...formData, password: e.target.value})} 
            />

            <motion.button 
              whileHover={{ scale: 1.02, boxShadow: "6px 6px 0px 0px #000" }}
              whileTap={{ scale: 0.98, x: 2, y: 2, boxShadow: "0px 0px 0px 0px #000" }}
              disabled={loading}
              className="w-full bg-black text-white border-2 border-black py-4 mt-4 font-black text-xl uppercase shadow-[4px_4px_0px_0px_rgba(163,230,53,1)] hover:bg-[#A3E635] hover:text-black transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
            >
              {loading && <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin group-hover:border-black"></div>}
              {loading ? 'PROCESSING...' : isLogin ? 'MASUK SISTEM' : 'DAFTAR SEKARANG'}
            </motion.button>
          </form>

          {/* Social Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t-2 border-dashed border-black"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-black font-black border-2 border-black transform -rotate-2">
                ATAU LOGIN PAKAI
              </span>
            </div>
          </div>

          {/* Social Buttons */}
          <div className="grid grid-cols-2 gap-4">
            <motion.button 
              whileHover={{ y: -3, boxShadow: "4px 4px 0px 0px #000" }}
              whileTap={{ y: 0, boxShadow: "0px 0px 0px 0px #000" }}
              className="flex items-center justify-center gap-2 py-3 border-2 border-black bg-white hover:bg-red-50 transition-all text-xs font-black text-black shadow-[2px_2px_0px_0px_#000]"
            >
              <Chrome size={18} /> GOOGLE
            </motion.button>
            <motion.button 
              whileHover={{ y: -3, boxShadow: "4px 4px 0px 0px #000" }}
              whileTap={{ y: 0, boxShadow: "0px 0px 0px 0px #000" }}
              className="flex items-center justify-center gap-2 py-3 border-2 border-black bg-white hover:bg-blue-50 transition-all text-xs font-black text-black shadow-[2px_2px_0px_0px_#000]"
            >
              <Facebook size={18} /> FACEBOOK
            </motion.button>
          </div>

          {/* Footer Switch */}
          <motion.div 
            layout
            className="mt-8 pt-6 border-t-4 border-black text-center bg-gray-50 -mx-8 -mb-8 px-8 pb-8"
          >
            <p className="text-black text-xs font-bold font-mono mb-3">
              {isLogin ? 'USER BARU?' : 'SUDAH PUNYA AKSES?'}
            </p>
            <button 
              className="text-sm font-black uppercase underline decoration-4 decoration-[#A3E635] hover:bg-black hover:text-[#A3E635] px-2 py-1 transition-all"
              onClick={() => setIsLogin(!isLogin)}
            >
              {isLogin ? 'BUAT AKUN BARU DI SINI' : 'LOGIN KE AKUN LAMA'}
            </button>
          </motion.div>

        </div>
      </motion.div>
    </div>
  );
};

export default AuthPage;