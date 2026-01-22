import React from 'react';
import { Briefcase, ShieldCheck, Clock, MessageSquare } from 'lucide-react';

const TemplateJasa = ({ data }: { data: any }) => {
  const features = [
    { title: 'Layanan Profesional', icon: <Briefcase size={20} /> },
    { title: 'Terpercaya & Aman', icon: <ShieldCheck size={20} /> },
    { title: 'Respon Cepat', icon: <Clock size={20} /> },
  ];

  return (
    <div className="bg-white min-h-full flex flex-col font-sans text-slate-800">
      <nav className="px-6 py-4 flex justify-between items-center border-b border-slate-100 bg-white sticky top-0 z-20">
        <span className="font-black text-xl tracking-tighter" style={{ color: data.themeColor }}>
          {data.name || 'JasaPro'}
        </span>
        <div className="h-2 w-2 rounded-full" style={{ backgroundColor: data.themeColor }}></div>
      </nav>

      <header className="relative bg-slate-50 overflow-hidden">
        {/* Gambar Latar Belakang Hero */}
        {data.image && (
             <div className="absolute inset-0 z-0 text-center">
                <img src={data.image} alt="Background" className="w-full h-full object-cover opacity-15 inline-block" />
             </div>
        )}

        <div className="relative z-10 px-6 py-12">
            <div className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-4 bg-white border border-slate-200 shadow-sm" style={{ color: data.themeColor }}>
            Solusi Terpercaya
            </div>
            <h1 className="text-3xl font-extrabold leading-tight mb-4 text-slate-900">
            {data.name || 'Nama Perusahaan Jasa'}
            </h1>
            <p className="text-slate-600 text-sm leading-relaxed mb-6 max-w-xs">
            {data.description || 'Kami menyediakan layanan berkualitas tinggi untuk memenuhi kebutuhan bisnis dan personal Anda dengan standar profesional.'}
            </p>
        </div>
      </header>

      <main className="flex-1 px-6 py-10 relative z-10 bg-white rounded-t-3xl -mt-4 shadow-[0_-5px_15px_rgba(0,0,0,0.02)]">
        <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6 text-left">Layanan Kami</h2>
        
        <div className="grid grid-cols-1 gap-4 mb-10">
          {features.map((item, index) => (
            <div key={index} className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="p-2 rounded-lg bg-slate-50" style={{ color: data.themeColor }}>
                {item.icon}
              </div>
              <div className="text-left">
                <h3 className="font-bold text-sm text-slate-900">{item.title}</h3>
                <p className="text-xs text-slate-500 mt-1">Dedikasi penuh untuk hasil terbaik yang memuaskan klien kami.</p>
              </div>
            </div>
          ))}
        </div>

        <section className="rounded-3xl p-6 text-center" style={{ backgroundColor: `${data.themeColor}10` }}>
          <div className="flex justify-center mb-4">
            <div className="p-3 rounded-full bg-white shadow-sm" style={{ color: data.themeColor }}>
              <MessageSquare size={24} />
            </div>
          </div>
          <h3 className="font-bold mb-2">Siap Mulai Proyek?</h3>
          <p className="text-xs text-slate-600 mb-6 px-4">Konsultasikan kebutuhan Anda dengan tim ahli kami sekarang juga.</p>
          
          <a 
            href={`https://wa.me/${data.whatsapp}`} 
            className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl font-bold text-white shadow-lg transition-transform active:scale-95"
            style={{ backgroundColor: data.themeColor }}
          >
            Hubungi via WhatsApp
          </a>
        </section>
      </main>

      <footer className="p-6 text-center bg-white">
        <p className="text-[10px] text-slate-400 font-medium">
          &copy; {new Date().getFullYear()} {data.name}. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default TemplateJasa;