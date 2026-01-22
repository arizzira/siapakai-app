import React from 'react';

export const AmanaiaStoryView = ({ data }: any) => (
  <div className="bg-[#FFFCF8] py-20 px-6">
    <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1 space-y-6">
            <h2 className="text-4xl md:text-5xl font-serif text-[#4A4A4A] leading-tight">
                {data.title}
            </h2>
            <div className="w-20 h-1 bg-[#C26335]"></div>
            <p className="text-gray-600 font-light leading-relaxed text-lg">
                {data.desc}
            </p>
            <button className="px-8 py-3 border-2 border-[#C26335] text-[#C26335] text-sm uppercase tracking-widest font-bold hover:bg-[#C26335] hover:text-white transition-colors">
                {data.btnText || 'Tentang Kami'}
            </button>
        </div>
        <div className="order-1 md:order-2 relative group">
            <div className="overflow-hidden rounded-tr-[80px] rounded-bl-[80px] shadow-2xl border-4 border-white">
                <img 
                    src={data.image || 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38'} 
                    className="w-full h-[400px] object-cover transform group-hover:scale-110 transition-transform duration-700" 
                    alt="Story" 
                />
            </div>
            {data.caption && (
                <div className="absolute bottom-6 left-6 bg-white/90 text-[#C26335] px-6 py-3 text-sm italic font-serif shadow-lg backdrop-blur-sm border-l-4 border-[#C26335]">
                    {data.caption}
                </div>
            )}
        </div>
    </div>
  </div>
);

export const AmanaiaStoryForm = ({ content, onChange }: any) => (
  <div className="space-y-4">
     <div className="bg-gray-800 text-white p-2 text-[10px] font-bold uppercase mb-2">Style: Story Split</div>
     
     <input className="input-brutal" placeholder="Judul Section" value={content.title} onChange={(e) => onChange({...content, title: e.target.value})} />
     <textarea className="input-brutal h-32" placeholder="Deskripsi Cerita" value={content.desc} onChange={(e) => onChange({...content, desc: e.target.value})} />
     <input className="input-brutal" placeholder="URL Gambar Samping" value={content.image} onChange={(e) => onChange({...content, image: e.target.value})} />
     <input className="input-brutal" placeholder="Caption Gambar (Opsional)" value={content.caption} onChange={(e) => onChange({...content, caption: e.target.value})} />
     <input className="input-brutal" placeholder="Teks Tombol" value={content.btnText} onChange={(e) => onChange({...content, btnText: e.target.value})} />
  </div>
);

export const defaultContent = {
    title: 'Warisan Kuliner Penuh Cerita', 
    desc: 'Kami menyajikan cita rasa tradisional Indonesia dengan sentuhan modern. Dibuat dari bahan terbaik dan resep autentik yang diwariskan dari generasi ke generasi untuk menjaga keaslian rasa.',
    image: 'https://images.unsplash.com/photo-1596450532240-a36c5357327d?q=80&w=1000',
    caption: 'Nasi Liwet Khas Solo',
    btnText: 'Baca Selengkapnya'
};