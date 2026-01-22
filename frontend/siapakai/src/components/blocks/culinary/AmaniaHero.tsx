import React from 'react';

// 1. BAGIAN VIEW (Tampilan di Website)
// Menerima props 'data' sesuai standar SectionRenderer
export const AmanaiaHeroView = ({ data }: any) => (
  <div className="relative min-h-[600px] flex items-center justify-center text-center px-6 overflow-hidden">
    {/* Background Image */}
    <div className="absolute inset-0 z-0">
        <img 
          src={data.bgImage || "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974"} 
          className="w-full h-full object-cover" 
          alt="Hero" 
        />
        <div className="absolute inset-0 bg-black/40"></div>
    </div>

    {/* Content */}
    <div className="relative z-10 max-w-4xl mx-auto text-white space-y-6">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-medium leading-tight tracking-wide drop-shadow-lg">
            {data.title}
        </h1>
        <p className="text-lg md:text-xl font-light tracking-wider opacity-90 max-w-2xl mx-auto drop-shadow-md">
            {data.subtitle}
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center pt-8">
            <button className="px-8 py-3 bg-[#C26335] hover:bg-[#a5522a] transition-colors text-white text-sm uppercase tracking-widest font-bold shadow-lg">
                {data.btnPrimary}
            </button>
        </div>
    </div>
  </div>
);

// 2. BAGIAN FORM (Input di Editor)
// Menerima props 'content' sesuai standar EditorPage
export const AmanaiaHeroForm = ({ content, onChange }: any) => (
  <div className="space-y-4 p-1">
     <div className="bg-[#C26335] text-white p-2 text-[10px] font-bold uppercase mb-2 rounded">
        Style: Amanaia Hero
     </div>
     
     {/* Edit Background */}
     <div>
        <label className="text-[10px] font-bold uppercase text-gray-500 block mb-1">Background Image URL</label>
        <input 
            className="w-full p-2 border border-gray-300 rounded text-xs focus:border-black focus:outline-none" 
            value={content.bgImage} 
            onChange={(e) => onChange({...content, bgImage: e.target.value})} 
            placeholder="https://..."
        />
     </div>
     
     {/* Edit Judul */}
     <div>
        <label className="text-[10px] font-bold uppercase text-gray-500 block mb-1">Judul Utama</label>
        <textarea 
            className="w-full p-2 border border-gray-300 rounded text-xs focus:border-black focus:outline-none h-20" 
            value={content.title} 
            onChange={(e) => onChange({...content, title: e.target.value})} 
        />
     </div>

     {/* Edit Subtitle (YANG TADINYA HILANG SAYA TAMBAHKAN DISINI) */}
     <div>
        <label className="text-[10px] font-bold uppercase text-gray-500 block mb-1">Subtitle / Deskripsi</label>
        <textarea 
            className="w-full p-2 border border-gray-300 rounded text-xs focus:border-black focus:outline-none h-16" 
            value={content.subtitle} 
            onChange={(e) => onChange({...content, subtitle: e.target.value})} 
        />
     </div>
     
     {/* Edit Tombol */}
     <div>
        <label className="text-[10px] font-bold uppercase text-gray-500 block mb-1">Teks Tombol</label>
        <input 
            className="w-full p-2 border border-gray-300 rounded text-xs focus:border-black focus:outline-none" 
            value={content.btnPrimary} 
            onChange={(e) => onChange({...content, btnPrimary: e.target.value})} 
        />
     </div>
  </div>
);

// 3. DEFAULT CONTENT
export const defaultContent = {
    title: 'Cita Rasa Nusantara',
    subtitle: 'Menghadirkan warisan kuliner terbaik dengan sentuhan modern.',
    btnPrimary: 'Reservasi Sekarang',
    bgImage: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974'
};