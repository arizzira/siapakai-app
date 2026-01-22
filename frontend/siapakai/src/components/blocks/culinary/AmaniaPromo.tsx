import React from 'react';

export const AmanaiaPromoView = ({ data }: any) => (
  <div className="py-24 px-6 bg-[#FFFBF0]">
    <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
        {/* Left Side: Big Visual */}
        <div className="relative group">
            <div className="absolute -inset-4 bg-[#C26335]/20 rounded-xl transform rotate-2 group-hover:rotate-0 transition-all duration-500"></div>
            <img 
                src={data.mainImage || 'https://images.unsplash.com/photo-1504674900247-0877df9cc836'} 
                className="relative w-full h-[500px] object-cover rounded-xl shadow-xl z-10" 
                alt="Promo Main" 
            />
            <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur p-6 rounded-lg shadow-lg z-20 border-l-4 border-[#C26335]">
                <p className="text-[10px] font-bold tracking-[0.2em] text-[#C26335] uppercase mb-2">Highlight of the Month</p>
                <h3 className="text-2xl font-serif text-gray-900 leading-tight">
                    {data.mainCaption || 'Menyajikan Resep Autentik Warisan Nusantara'}
                </h3>
            </div>
        </div>

        {/* Right Side: Promo List */}
        <div>
            <h2 className="text-4xl md:text-5xl font-serif text-[#4A4A4A] mb-6">{data.title || 'Promo Spesial'}</h2>
            <p className="text-gray-600 mb-10 font-light text-lg">{data.desc}</p>
            
            <div className="grid sm:grid-cols-2 gap-5">
                {data.promos?.map((promo: any, idx: number) => (
                    <div key={idx} className="bg-[#FCFAE1] p-6 border border-[#E8E4C9] rounded-lg hover:shadow-md hover:-translate-y-1 transition-all cursor-pointer group">
                        <h4 className="font-serif text-lg text-[#5A5A5A] mb-2 font-bold group-hover:text-[#C26335] transition-colors">{promo.title}</h4>
                        <p className="text-xs text-gray-500 leading-relaxed mb-4 min-h-[40px]">{promo.desc}</p>
                        <span className="text-[#C26335] text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                            Lihat Detail <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                        </span>
                    </div>
                ))}
            </div>
            
            <button className="mt-10 px-10 py-4 bg-[#C26335] text-white text-sm uppercase tracking-widest font-bold hover:bg-[#a85228] transition-colors shadow-lg w-full sm:w-auto rounded-sm">
                Lihat Semua Promo
            </button>
        </div>
    </div>
  </div>
);

export const AmanaiaPromoForm = ({ content, onChange }: any) => {
    const updatePromo = (idx: number, field: string, val: string) => {
        const newPromos = [...(content.promos || [])];
        newPromos[idx] = { ...newPromos[idx], [field]: val };
        onChange({ ...content, promos: newPromos });
    };

    return (
        <div className="space-y-4">
            <div className="bg-[#FFFBF0] border border-orange-200 p-2 text-xs text-orange-800 mb-2">
                Bagian Kiri: Gambar Utama. Bagian Kanan: List Promo.
            </div>

            <input className="input-brutal" value={content.title} onChange={(e) => onChange({...content, title: e.target.value})} placeholder="Judul Section Promo" />
            <textarea className="input-brutal" value={content.desc} onChange={(e) => onChange({...content, desc: e.target.value})} placeholder="Deskripsi Singkat Section" />
            
            <div className="space-y-2 pt-2 border-t border-dashed border-black">
                <label className="text-[10px] font-bold uppercase">Gambar Highlight (Kiri)</label>
                <input className="input-brutal" value={content.mainImage} onChange={(e) => onChange({...content, mainImage: e.target.value})} placeholder="URL Gambar Utama" />
                <input className="input-brutal" value={content.mainCaption} onChange={(e) => onChange({...content, mainCaption: e.target.value})} placeholder="Caption Gambar Utama" />
            </div>
            
            <div className="space-y-2 pt-2 border-t border-dashed border-black">
                <label className="text-[10px] font-bold uppercase">Grid Promo Kecil (Kanan)</label>
                {content.promos?.map((promo: any, i: number) => (
                    <div key={i} className="border border-black p-2 bg-yellow-50 mb-2">
                        <input className="w-full text-xs font-bold mb-1 border-b bg-transparent outline-none" value={promo.title} onChange={(e) => updatePromo(i, 'title', e.target.value)} placeholder="Judul Promo" />
                        <textarea className="w-full text-xs bg-transparent outline-none" value={promo.desc} onChange={(e) => updatePromo(i, 'desc', e.target.value)} placeholder="Syarat / Ketentuan" rows={2} />
                    </div>
                ))}
            </div>
        </div>
    );
};

export const defaultContent = {
    title: 'Promo Spesial Kami', 
    desc: 'Nikmati hidangan spesial dengan penawaran menarik.',
    mainCaption: 'Highlight Menu Bulan Ini',
    mainImage: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8',
    promos: [
        { title: 'Member Diskon', desc: 'Diskon 20% untuk semua hidangan bagi member.' },
        { title: 'Happy Hour', desc: 'Diskon 15% untuk minuman pukul 16.00 - 18.00.' },
        { title: 'Promo Akhir Pekan', desc: 'Diskon menu spesial setiap Sabtu & Minggu.' },
        { title: 'Paket Keluarga', desc: 'Paket hemat untuk 4 orang mulai dari Rp 250.000.' }
    ]
};