import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Loader2, Terminal, MousePointer2, 
  Utensils // Import icon baru untuk kuliner
} from 'lucide-react';
import { motion, Variants } from 'framer-motion';
import api from '../services/api/api'; 
import NavbarTemplate from '../components/navigation/NavbarTemplate';

// --- DEKORASI VISUAL ---
const Bolt = ({ className }: { className: string }) => (
  <div className={`absolute w-3 h-3 border-2 border-black rounded-full bg-gray-300 flex items-center justify-center z-10 ${className}`}>
    <div className="w-full h-[1px] bg-black rotate-45"></div>
  </div>
);

// --- TIPE DATA ---
interface TemplateData {
  id: string;
  name: string;
  category: string;
  color: string;
  description: string;
  icon: React.ReactNode;
  image: string;
  initialConfig: any[];
}

// --- DATA TEMPLATE (HANYA KULINER) ---
const TEMPLATES: TemplateData[] = [
  {
    id: 'amanaia-luxury',
    name: 'Amanaia Resto',
    category: 'Fine Dining',
    color: '#a16207', // Warna coklat/emas elegan
    description: 'Template restoran mewah dengan nuansa nusantara yang elegan.',
    icon: <Utensils className="text-white" size={24} />,
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800',
    initialConfig: [
      { 
        type: 'hero-amanaia', // TIPE BARU KHUSUS AMANAIA
        content: { 
          title: 'Nikmati Keberagaman Cita Rasa yang Memikat dari Indonesia!', 
          subtitle: 'Lebih dari sekadar makanan, kami menghadirkan pengalaman kuliner yang kaya akan budaya dan tradisi Indonesia.',
          bgImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1920', // Gambar background gelap makanan
          ctaPrimary: 'Reservasi',
          ctaSecondary: 'Promo Terkini'
        } 
      },
      // ... section lainnya
    ]
  }
];

// --- VARIAN ANIMASI ---
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 100 }
  }
};

const TemplatesPage = () => {
  const navigate = useNavigate();
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const handleSelectTemplate = async (template: TemplateData) => {
    setLoadingId(template.id);
    const userId = localStorage.getItem('userId');

    try {
      // Simulasi delay sedikit agar animasi terlihat keren
      await new Promise(r => setTimeout(r, 800));

      const response = await api.post('/sites', {
        name: template.name,
        subdomain: `resto-${Date.now()}`, // Sedikit modifikasi default subdomain agar relevan
        description: template.description,
        themeColor: template.color,
        templateId: template.id,
        userId: userId,
        config: template.initialConfig
      });

      const newSiteId = response.data.id || response.data._id;
      navigate(`/editor/${newSiteId}`);

    } catch (error) {
      console.error("Gagal membuat site:", error);
      alert("Error: Backend connection failed.");
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f0f0] bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px] font-sans text-black selection:bg-[#A3E635]">
      
      {/* 1. NAVBAR (Sudah termasuk Marquee di dalamnya) */}
      <NavbarTemplate />

      {/* 2. HEADER SECTION */}
      <header className="py-20 px-6 text-center max-w-5xl mx-auto relative">
        <motion.div 
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="inline-block"
        >
            <div className="inline-flex items-center gap-2 bg-black text-[#A3E635] px-4 py-1 text-sm font-bold border-2 border-black transform -rotate-2 mb-6 shadow-[4px_4px_0px_0px_#A3E635]">
                <Terminal size={16} /> SYSTEM CHECK: OK
            </div>
            <div className="inline-flex items-center gap-2 bg-white text-black px-4 py-1 text-sm font-bold border-2 border-black transform rotate-1 mb-6 ml-4 shadow-[4px_4px_0px_0px_#000]">
                STEP 1 / 2
            </div>
        </motion.div>

        <motion.h1 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-5xl md:text-8xl font-black text-black leading-[0.85] mb-8 uppercase tracking-tighter"
        >
          PILIH <span className="text-transparent bg-clip-text bg-gradient-to-b from-black to-gray-600">BASIS</span> <br/>
          <span className="bg-[#A3E635] px-4 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-black inline-block transform rotate-1 mt-2">WEBSITE ANDA</span>
        </motion.h1>
        
        <p className="text-xl text-black font-bold font-mono max-w-2xl mx-auto bg-white border-2 border-black p-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] relative z-10">
          <span className="bg-yellow-300 px-1 border border-black mr-1">TIPS:</span>
          Pilih template, ganti teks, pasang harga. Website jadi dalam hitungan detik. Gak pake drama.
        </p>
      </header>

      {/* 3. TEMPLATE GRID */}
      <main className="max-w-7xl mx-auto px-6 pb-32">
        <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            // Mengubah grid agar center jika item sedikit
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 justify-center"
        >
          {TEMPLATES.map((template) => (
            <motion.div 
                key={template.id} 
                variants={itemVariants}
                className="group bg-white border-4 border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] hover:shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-2 transition-all duration-300 relative flex flex-col"
            >
              {/* Decorative Bolts */}
              <Bolt className="-top-2 -left-2" />
              <Bolt className="-top-2 -right-2" />
              <Bolt className="top-1/2 -left-2" />
              <Bolt className="top-1/2 -right-2" />

              {/* Image Container */}
              <div className="h-60 relative border-b-4 border-black overflow-hidden bg-gray-200 group-hover:bg-[#A3E635] transition-colors">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-20 z-10 pointer-events-none"></div>
                <img 
                    src={template.image} 
                    alt={template.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500 mix-blend-multiply" 
                />
                <div className="absolute top-4 left-4 z-20">
                   <span className="px-3 py-1 bg-yellow-300 border-2 border-black text-xs font-black uppercase tracking-widest text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                     {template.category}
                   </span>
                </div>
              </div>

              {/* Content Container */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-black text-black uppercase leading-none mb-3">{template.name}</h3>
                    <p className="text-xs text-gray-500 font-bold font-mono leading-tight bg-gray-100 p-2 border border-black">
                        {template.description}
                    </p>
                  </div>
                  {/* Icon Box */}
                  <div className="w-12 h-12 flex-shrink-0 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center transition-colors" style={{ backgroundColor: template.color }}>
                    {template.icon}
                  </div>
                </div>

                {/* Tech Specs Decoration */}
                <div className="mb-6 flex gap-2 overflow-hidden opacity-50">
                    {[1,2,3,4,5].map(i => (
                        <div key={i} className="h-1 w-full bg-black/20 skew-x-12"></div>
                    ))}
                </div>

                {/* Action Button */}
                <div className="mt-auto">
                    <button 
                      onClick={() => handleSelectTemplate(template)}
                      disabled={loadingId !== null}
                      className="w-full py-4 font-black text-sm uppercase flex items-center justify-center gap-2 transition-all bg-black text-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(163,230,53,1)] hover:bg-[#A3E635] hover:text-black hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:opacity-80 disabled:cursor-wait group-hover/btn:animate-pulse"
                    >
                      {loadingId === template.id ? (
                        <>
                            <Loader2 className="animate-spin" /> SYSTEM PROCESSING...
                        </>
                      ) : (
                        <>
                            <MousePointer2 size={20} strokeWidth={3} />
                            INSTALL TEMPLATE
                        </>
                      )}
                    </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </main>

      {/* 4. FOOTER */}
      <footer className="py-8 bg-black border-t-4 border-[#A3E635] text-center">
          <p className="text-[#A3E635] font-mono text-xs uppercase tracking-[0.3em]">
              /// END OF TEMPLATE SELECTION /// SIAPAKAI ENGINE V2.0 ///
          </p>
      </footer>
    </div>
  );
};

export default TemplatesPage;