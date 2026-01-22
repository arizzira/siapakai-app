import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Code, Terminal, Database, Shield, 
  Cpu, BarChart, CheckCircle, ArrowRight, 
  Zap, BookOpen, Layers, Monitor, 
  DollarSign, GraduationCap, ChevronRight 
} from 'lucide-react';
import { motion } from 'framer-motion';
import NavbarHome from '../components/navigation/NavbarHome';

// --- DEKORASI VISUAL ---
const Bolt = ({ className }: { className: string }) => (
  <div className={`absolute w-3 h-3 border-2 border-black rounded-full bg-gray-300 flex items-center justify-center z-10 ${className}`}>
    <div className="w-full h-[1px] bg-black rotate-45"></div>
  </div>
);

const Marquee = ({ text, direction = 'left' }: { text: string, direction?: 'left' | 'right' }) => (
  <div className="overflow-hidden whitespace-nowrap bg-black text-[#A3E635] border-y-4 border-black py-2">
    <motion.div 
      animate={{ x: direction === 'left' ? [0, -1000] : [-1000, 0] }}
      transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
      className="inline-block text-sm font-black uppercase tracking-widest font-mono"
    >
      {text} {text} {text} {text}
    </motion.div>
  </div>
);

const BrutalCard = ({ title, children, color = "bg-white", rotate = 0 }: any) => (
    <motion.div 
        whileHover={{ scale: 1.02, rotate: 0, boxShadow: "12px 12px 0px 0px #000" }}
        className={`border-4 border-black p-6 shadow-[8px_8px_0px_0px_#000] relative ${color} transform rotate-${rotate} transition-all`}
    >
        <Bolt className="top-2 left-2" />
        <Bolt className="top-2 right-2" />
        <Bolt className="bottom-2 left-2" />
        <Bolt className="bottom-2 right-2" />
        <h3 className="text-2xl font-black uppercase mb-4 bg-black text-white inline-block px-2 transform -skew-x-12">{title}</h3>
        {children}
    </motion.div>
);

const LearnPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f0f0f0] bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:24px_24px] font-sans text-black selection:bg-[#A3E635]">

        <div className="...">
    <NavbarHome activePage="home" /> {/* Ganti "learn" untuk LearnPage */}
    
    {/* ... Sisa konten halaman ... */}
    <header className="pt-32 ..."> 
      {/* Pastikan padding top header cukup besar karena navbar fixed */}
    </header>
  </div>
      {/* 2. HERO SECTION */}
      <header className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="max-w-6xl mx-auto text-center relative z-10">
            <motion.div 
                initial={{ scale: 0, rotate: -10 }} 
                animate={{ scale: 1, rotate: 2 }}
                className="inline-block bg-yellow-300 border-4 border-black px-6 py-2 text-lg font-black uppercase shadow-[6px_6px_0px_0px_#000] mb-8"
            >
                Start From Zero /// Hero to Zero? No. Zero to Hero.
            </motion.div>
            
            <h1 className="text-6xl md:text-9xl font-black uppercase leading-[0.85] mb-8 tracking-tighter">
                BELAJAR <span className="text-white text-stroke-3 text-shadow-sm" style={{ WebkitTextStroke: '3px black' }}>NGODING</span> <br/>
                <span className="bg-[#A3E635] px-4">SAMPAI BISA</span> DIPAKAI.
            </h1>

            <p className="text-xl md:text-2xl font-bold font-mono max-w-3xl mx-auto mb-10 bg-white border-4 border-black p-6 shadow-[8px_8px_0px_0px_#000]">
                Mau bikin website sendiri? Ngerti cara kerja aplikasi? Atau mulai karier tech? <br/>
                <span className="bg-yellow-300 px-1">Bahasanya manusia. Materinya relevan. Belajarnya pelan tapi jalan.</span>
            </p>

            <motion.button 
                whileHover={{ scale: 1.05, x: -4, y: -4, boxShadow: "12px 12px 0px 0px #000" }}
                whileTap={{ scale: 0.95, x: 0, y: 0, boxShadow: "0px 0px 0px 0px #000" }}
                onClick={() => navigate('/auth')}
                className="bg-black text-white px-12 py-6 text-2xl font-black uppercase border-4 border-transparent hover:bg-white hover:text-black hover:border-black shadow-[6px_6px_0px_0px_rgba(163,230,53,1)] transition-all flex items-center gap-3 mx-auto"
            >
                MULAI BELAJAR SEKARANG <ArrowRight size={32} strokeWidth={4} />
            </motion.button>
        </div>
      </header>

      <Marquee text="/// DARI NOL /// BUKAN ASUMSI /// BAHASA MANUSIA /// PRAKTIK /// GAK PAKE RIBET ///" />

      {/* 3. KENAPA SIAPBELAJAR */}
      <section className="py-24 px-6 bg-white border-b-4 border-black">
        <div className="max-w-6xl mx-auto">
            <h2 className="text-5xl font-black uppercase mb-16 text-center">Kenapa <span className="underline decoration-wavy decoration-[#A3E635]">Harus Disini?</span></h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                    { title: "Materi Dari Nol", desc: "Bukan asumsi kamu udah jago. Kita mulai dari 'Hello World'.", icon: <Terminal size={32} /> },
                    { title: "Bahasa Manusia", desc: "Bukan bahasa dosen yang bikin ngantuk. Santai tapi masuk.", icon: <Zap size={32} /> },
                    { title: "Full Praktik", desc: "Teori secukupnya, koding sebanyaknya. Tangan harus kotor.", icon: <Code size={32} /> },
                    { title: "Selalu Update", desc: "Teknologi berubah cepat, materi kami juga.", icon: <Layers size={32} /> }
                ].map((item, i) => (
                    <motion.div 
                        whileHover={{ y: -10 }}
                        key={i} 
                        className="bg-[#f0f0f0] border-4 border-black p-6 shadow-[8px_8px_0px_0px_#000] group hover:bg-[#A3E635] transition-colors"
                    >
                        <div className="mb-4 border-2 border-black bg-white w-16 h-16 flex items-center justify-center shadow-[4px_4px_0px_0px_#000]">
                            {item.icon}
                        </div>
                        <h3 className="text-xl font-black uppercase mb-2">{item.title}</h3>
                        <p className="font-mono text-sm font-bold text-gray-700 group-hover:text-black">{item.desc}</p>
                    </motion.div>
                ))}
            </div>
        </div>
      </section>

      {/* 4. APA YANG DIPELAJARI (CURRICULUM) */}
      <section className="py-24 px-6 bg-cyan-300 border-b-4 border-black">
        <div className="max-w-7xl mx-auto">
            <h2 className="text-5xl font-black uppercase mb-12 text-center bg-black text-white inline-block px-4 py-2 transform -rotate-1 mx-auto display-block">
                KURIKULUM TEMPUR
            </h2>

            <div className="grid md:grid-cols-2 gap-12">
                {/* Basic */}
                <BrutalCard title="1. FONDASI WAJIB" rotate={-1}>
                    <p className="font-bold mb-6">Cocok buat pemula yang baru netas. Jangan skip ini kalau gak mau pusing.</p>
                    <ul className="space-y-3 font-mono text-sm font-bold">
                        <li className="flex items-center gap-3 border-b-2 border-gray-200 pb-2"><CheckCircle size={16} /> HTML (Tulang Punggung)</li>
                        <li className="flex items-center gap-3 border-b-2 border-gray-200 pb-2"><CheckCircle size={16} /> CSS (Make up & Baju)</li>
                        <li className="flex items-center gap-3 border-b-2 border-gray-200 pb-2"><CheckCircle size={16} /> JavaScript (Otak & Logika)</li>
                        <li className="flex items-center gap-3 border-b-2 border-gray-200 pb-2"><CheckCircle size={16} /> Python (Automasi & Data)</li>
                    </ul>
                </BrutalCard>

                {/* Advanced */}
                <BrutalCard title="2. MODERN STACK" color="bg-yellow-300" rotate={1}>
                    <p className="font-bold mb-6">Level serius. Ini senjata yang dipakai startup dan industri zaman now.</p>
                    <div className="grid grid-cols-2 gap-4 font-mono text-sm font-bold">
                        <div className="bg-white border-2 border-black p-2 shadow-[2px_2px_0px_0px_#000]">⚛️ React JS</div>
                        <div className="bg-white border-2 border-black p-2 shadow-[2px_2px_0px_0px_#000]">🚀 Next.js</div>
                        <div className="bg-white border-2 border-black p-2 shadow-[2px_2px_0px_0px_#000]">🟢 Node.js</div>
                        <div className="bg-white border-2 border-black p-2 shadow-[2px_2px_0px_0px_#000]">🚂 Express</div>
                        <div className="bg-white border-2 border-black p-2 shadow-[2px_2px_0px_0px_#000]">🐘 Laravel</div>
                        <div className="bg-white border-2 border-black p-2 shadow-[2px_2px_0px_0px_#000]">🐍 Django</div>
                    </div>
                </BrutalCard>
            </div>
        </div>
      </section>

      {/* 5. LEARNING PATH */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-black uppercase mb-12 text-center">Pilih Jalur Ninja Kamu</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
                {/* WEB DEV */}
                <motion.div whileHover={{ scale: 1.01 }} className="border-4 border-black bg-blue-100 flex flex-col shadow-[8px_8px_0px_0px_#000]">
                    <div className="bg-black text-white p-4 font-black uppercase text-xl flex justify-between items-center">
                        <span>💻 Web Development</span>
                        <Monitor size={24} />
                    </div>
                    <div className="p-6 font-mono font-bold flex-1">
                        <p className="mb-4">Bikin website & aplikasi dari depan (frontend) sampai belakang (backend).</p>
                        <div className="text-xs uppercase tracking-widest text-blue-600 mb-2">Target Output:</div>
                        <ul className="list-disc ml-5 space-y-1">
                            <li>Website Bisnis</li>
                            <li>SaaS / Startup</li>
                            <li>Freelance Project</li>
                        </ul>
                    </div>
                </motion.div>

                {/* MACHINE LEARNING */}
                <motion.div whileHover={{ scale: 1.01 }} className="border-4 border-black bg-purple-100 flex flex-col shadow-[8px_8px_0px_0px_#000]">
                    <div className="bg-black text-white p-4 font-black uppercase text-xl flex justify-between items-center">
                        <span>🤖 Machine Learning</span>
                        <Cpu size={24} />
                    </div>
                    <div className="p-6 font-mono font-bold flex-1">
                        <p className="mb-4">Ajari komputer biar pinter. Bikin sistem cerdas dan prediksi masa depan.</p>
                        <div className="text-xs uppercase tracking-widest text-purple-600 mb-2">Target Output:</div>
                        <ul className="list-disc ml-5 space-y-1">
                            <li>AI Sederhana</li>
                            <li>Sistem Rekomendasi</li>
                            <li>Otomasi Pintar</li>
                        </ul>
                    </div>
                </motion.div>

                {/* DATA SCIENCE */}
                <motion.div whileHover={{ scale: 1.01 }} className="border-4 border-black bg-green-100 flex flex-col shadow-[8px_8px_0px_0px_#000]">
                    <div className="bg-black text-white p-4 font-black uppercase text-xl flex justify-between items-center">
                        <span>📊 Data Science</span>
                        <BarChart size={24} />
                    </div>
                    <div className="p-6 font-mono font-bold flex-1">
                        <p className="mb-4">Ubah data mentah jadi keputusan bisnis mahal.</p>
                        <div className="text-xs uppercase tracking-widest text-green-600 mb-2">Target Output:</div>
                        <ul className="list-disc ml-5 space-y-1">
                            <li>Business Insight</li>
                            <li>Visualisasi Data</li>
                            <li>Analisis Tren</li>
                        </ul>
                    </div>
                </motion.div>

                {/* CYBER SECURITY */}
                <motion.div whileHover={{ scale: 1.01 }} className="border-4 border-black bg-red-100 flex flex-col shadow-[8px_8px_0px_0px_#000]">
                    <div className="bg-black text-white p-4 font-black uppercase text-xl flex justify-between items-center">
                        <span>🔐 Cyber Security</span>
                        <Shield size={24} />
                    </div>
                    <div className="p-6 font-mono font-bold flex-1">
                        <p className="mb-4">Jadi hacker putih. Lindungi sistem dari serangan jahat.</p>
                        <div className="text-xs uppercase tracking-widest text-red-600 mb-2">Target Output:</div>
                        <ul className="list-disc ml-5 space-y-1">
                            <li>Pentesting</li>
                            <li>System Hardening</li>
                            <li>Security Audit</li>
                        </ul>
                    </div>
                </motion.div>
            </div>
        </div>
      </section>

      <Marquee text="/// SKILL MASA DEPAN /// CAREER UPGRADE /// NO MORE GAPTEK ///" direction="right" />

      {/* 6. PROSPEK & CERTIFICATE */}
      <section className="py-24 px-6 bg-white border-b-4 border-black">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
              <div>
                  <h2 className="text-4xl font-black uppercase mb-6">Bukan Cuma Buat <br/> Gaya-gayaan.</h2>
                  <p className="text-lg font-bold font-mono mb-8">Skill ngoding itu fleksibel. Bisa buat kerja fulltime, freelance, atau bangun bisnis sendiri.</p>
                  
                  <div className="flex flex-wrap gap-3">
                      {['Frontend Dev', 'Backend Dev', 'Data Analyst', 'AI Engineer', 'IT Security', 'Tech Founder'].map((job, i) => (
                          <span key={i} className="bg-gray-100 border-2 border-black px-3 py-1 font-black uppercase text-sm shadow-[3px_3px_0px_0px_#000] hover:bg-yellow-200 transition-colors cursor-default">
                              {job}
                          </span>
                      ))}
                  </div>
              </div>

              <motion.div 
                whileHover={{ rotate: 2 }}
                className="border-4 border-black p-8 bg-[#f4f4f4] relative shadow-[16px_16px_0px_0px_#A3E635]"
              >
                  <Bolt className="top-1/2 -left-2" />
                  <Bolt className="top-1/2 -right-2" />
                  
                  <div className="border-4 border-black border-double p-6 text-center bg-white">
                      <GraduationCap size={48} className="mx-auto mb-4" />
                      <h3 className="text-2xl font-black uppercase mb-2">Sertifikat Kompetensi</h3>
                      <p className="font-mono text-sm font-bold text-gray-500 mb-4">Validasi skill untuk Portofolio & LinkedIn kamu.</p>
                      <div className="h-1 w-20 bg-black mx-auto mb-4"></div>
                      <div className="font-script text-3xl opacity-50 rotate-[-5deg]">SiapBelajar</div>
                  </div>
                  <div className="absolute -top-4 -right-4 bg-red-500 text-white font-black px-4 py-1 border-2 border-black transform rotate-12">
                      OFFICIAL
                  </div>
              </motion.div>
          </div>
      </section>

      {/* 7. PRICING (THE TICKET) */}
      <section className="py-28 px-6 bg-[#A3E635]">
          <div className="max-w-xl mx-auto">
              <motion.div 
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                className="bg-white border-4 border-black relative shadow-[20px_20px_0px_0px_rgba(0,0,0,0.2)]"
              >
                  {/* Ticket Holes */}
                  <div className="absolute -left-3 top-1/2 w-6 h-6 bg-[#A3E635] rounded-full border-r-4 border-black"></div>
                  <div className="absolute -right-3 top-1/2 w-6 h-6 bg-[#A3E635] rounded-full border-l-4 border-black"></div>
                  <div className="absolute left-6 right-6 top-1/2 h-0.5 border-t-4 border-dashed border-gray-300"></div>

                  <div className="p-8 pb-12 text-center">
                      <h3 className="text-3xl font-black uppercase mb-2">TIKET MASUK</h3>
                      <p className="font-mono font-bold text-gray-500">Akses Semua Materi Web Development</p>
                  </div>

                  <div className="p-8 pt-12 bg-gray-50 text-center">
                      <div className="flex items-center justify-center gap-2 mb-2">
                          <span className="text-xl font-bold line-through text-gray-400">Rp 150.000</span>
                      </div>
                      <div className="text-6xl font-black text-black mb-2 flex items-start justify-center gap-1">
                          <span className="text-2xl mt-2">Rp</span>10.000
                      </div>
                      <p className="font-black uppercase tracking-widest bg-yellow-300 inline-block px-2 border-2 border-black mb-8">
                          PER 3 BULAN
                      </p>

                      <ul className="text-left font-mono font-bold text-sm space-y-3 mb-8 max-w-xs mx-auto">
                          <li className="flex gap-2"><CheckCircle size={16} /> Akses Materi Lengkap</li>
                          <li className="flex gap-2"><CheckCircle size={16} /> Update Materi Gratis</li>
                          <li className="flex gap-2"><CheckCircle size={16} /> Sertifikat Digital</li>
                          <li className="flex gap-2"><CheckCircle size={16} /> Komunitas Discord</li>
                      </ul>

                      <button 
                        onClick={() => navigate('/auth')}
                        className="w-full bg-black text-white py-4 font-black uppercase text-xl hover:bg-[#A3E635] hover:text-black border-4 border-transparent hover:border-black transition-all"
                      >
                          BELI TIKET SEKARANG
                      </button>
                      <p className="mt-4 text-[10px] font-bold uppercase text-gray-400">
                          *Tanpa biaya tersembunyi. Jujur & Sederhana.
                      </p>
                  </div>
              </motion.div>
          </div>
      </section>

      {/* 8. COCOK BUAT SIAPA & CTA */}
      <section className="py-24 px-6 bg-white border-y-4 border-black">
          <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-black uppercase mb-8">Cocok Buat Siapa?</h2>
              <div className="flex flex-wrap justify-center gap-4 mb-16">
                  {['Pemula Total', 'Mahasiswa / Pelajar', 'Career Switcher', 'Founder Startup', 'Hobbyist'].map((who, i) => (
                      <div key={i} className="bg-cyan-100 border-2 border-black px-4 py-2 font-bold shadow-[4px_4px_0px_0px_#000]">
                          {who}
                      </div>
                  ))}
              </div>

              <div className="bg-black text-white p-12 border-4 border-black shadow-[12px_12px_0px_0px_#A3E635] relative">
                  <Bolt className="top-2 left-2" />
                  <Bolt className="top-2 right-2" />
                  <Bolt className="bottom-2 left-2" />
                  <Bolt className="bottom-2 right-2" />
                  
                  <h2 className="text-4xl md:text-6xl font-black uppercase mb-6 leading-none">
                      Belajar Itu Proses. <br/> <span className="text-[#A3E635]">Mulai Dulu Aja.</span>
                  </h2>
                  <BrutalButton onClick={() => navigate('/auth')}>
                      GABUNG KELAS SEKARANG
                  </BrutalButton>
              </div>
          </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#A3E635] border border-white flex items-center justify-center text-black">
              <BookOpen size={18} strokeWidth={3} />
            </div>
            <span className="text-xl font-black italic">SiapBelajar</span>
          </div>
          <p className="font-mono text-xs font-bold text-gray-400 text-center md:text-right">
            &copy; 2026 SIAPBELAJAR. BAGIAN DARI SIAPAKAI ECOSYSTEM.
          </p>
        </div>
      </footer>

    </div>
  );
};

// Reusable Button Component inside the file to avoid dependency issues
const BrutalButton = ({ children, onClick }: any) => (
    <motion.button
        onClick={onClick}
        whileHover={{ scale: 1.05, boxShadow: "0px 0px 0px 0px #000" }}
        whileTap={{ scale: 0.95 }}
        className="bg-[#A3E635] text-black px-8 py-4 text-lg font-black uppercase border-2 border-white shadow-[6px_6px_0px_0px_#fff] transition-all"
    >
        {children}
    </motion.button>
);

export default LearnPage;