import React from 'react';
import { X, Plus, MapPin } from 'lucide-react';

// 1. BAGIAN VIEW (Tampilan di Website)
export const AmanaiaOutletsView = ({ data }: any) => (
  <div className="py-20 px-6 bg-white">
    <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-gray-200 pb-6">
            <h2 className="text-3xl md:text-4xl font-serif text-[#4A4A4A] leading-tight">
                {data.title || 'Outlet Kami'}
            </h2>
            <a href="#" className="text-[#C26335] text-xs md:text-sm font-bold uppercase tracking-widest hover:underline mt-4 md:mt-0 flex items-center gap-2">
                Lihat Semua Lokasi &rarr;
            </a>
        </div>
        
        {/* Grid Outlets */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.items?.map((item: any, idx: number) => (
                <div key={idx} className="relative h-80 md:h-96 group cursor-pointer overflow-hidden rounded-lg shadow-lg">
                    <img 
                        src={item.image} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" 
                        alt={item.name} 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-90 group-hover:opacity-80 transition-opacity"></div>
                    
                    <div className="absolute bottom-0 left-0 p-6 text-white w-full transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                        <div className="flex items-center gap-1 text-[#C26335] mb-1">
                            <MapPin size={12} />
                            <p className="text-[10px] font-bold uppercase tracking-widest">{item.location}</p>
                        </div>
                        <h3 className="text-xl font-serif mb-2">{item.name}</h3>
                        <div className="h-0.5 w-0 bg-white group-hover:w-12 transition-all duration-500"></div>
                    </div>
                </div>
            ))}
        </div>
    </div>
  </div>
);

// 2. BAGIAN FORM (Input di Editor)
export const AmanaiaOutletsForm = ({ content, onChange }: any) => {
    // Fungsi update item dalam array
    const updateItem = (idx: number, field: string, val: string) => {
        const newItems = [...(content.items || [])];
        newItems[idx] = { ...newItems[idx], [field]: val };
        onChange({ ...content, items: newItems });
    };

    // Fungsi tambah item baru
    const addItem = () => {
        onChange({ 
            ...content, 
            items: [
                ...(content.items || []), 
                { name: 'Outlet Baru', location: 'Kota', image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5' }
            ] 
        });
    };

    // Fungsi hapus item
    const removeItem = (idx: number) => {
        const newItems = content.items.filter((_:any, i:number) => i !== idx);
        onChange({ ...content, items: newItems });
    };

    return (
        <div className="space-y-4 p-1">
            <div className="bg-[#C26335] text-white p-2 text-[10px] font-bold uppercase mb-2 rounded">
                Style: Outlet Grid
            </div>

            {/* Edit Judul Utama */}
            <div>
                <label className="text-[10px] font-bold uppercase text-gray-500 block mb-1">Judul Section</label>
                <input 
                    className="w-full p-2 border border-gray-300 rounded text-xs focus:border-black focus:outline-none" 
                    value={content.title} 
                    onChange={(e) => onChange({...content, title: e.target.value})} 
                    placeholder="Judul Section" 
                />
            </div>
            
            {/* List Item Outlet */}
            <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1 border-t border-b border-gray-100 py-3">
                <label className="text-[10px] font-bold uppercase text-gray-500 block">Daftar Outlet ({content.items?.length})</label>
                
                {content.items?.map((item: any, i: number) => (
                    <div key={i} className="border border-gray-200 rounded-lg p-3 bg-gray-50 relative group hover:border-gray-400 transition-colors">
                        <button 
                            onClick={() => removeItem(i)} 
                            className="absolute top-2 right-2 text-gray-400 hover:text-red-500 p-1 rounded transition-colors"
                            title="Hapus Outlet"
                        >
                            <X size={14}/>
                        </button>
                        
                        <div className="space-y-2 mt-1">
                            <input 
                                className="w-full text-xs font-bold border-b border-gray-200 bg-transparent focus:border-[#C26335] outline-none py-1 placeholder-gray-400" 
                                value={item.name} 
                                onChange={(e) => updateItem(i, 'name', e.target.value)} 
                                placeholder="Nama Outlet" 
                            />
                            <input 
                                className="w-full text-xs text-gray-500 border-b border-gray-200 bg-transparent focus:border-[#C26335] outline-none py-1 placeholder-gray-400" 
                                value={item.location} 
                                onChange={(e) => updateItem(i, 'location', e.target.value)} 
                                placeholder="Lokasi (mis: Jakarta Pusat)" 
                            />
                            <div className="flex items-center gap-2">
                                <span className="text-[10px] text-gray-400 uppercase">IMG:</span>
                                <input 
                                    className="flex-1 text-[10px] text-blue-600 bg-white border border-gray-200 p-1 rounded focus:outline-none focus:border-blue-400" 
                                    value={item.image} 
                                    onChange={(e) => updateItem(i, 'image', e.target.value)} 
                                    placeholder="URL Gambar" 
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            
            <button 
                onClick={addItem} 
                className="w-full py-2 bg-[#C26335] hover:bg-[#a04e26] transition-colors text-white text-xs font-bold uppercase flex items-center justify-center gap-2 rounded shadow-sm"
            >
                <Plus size={14} /> Tambah Outlet
            </button>
        </div>
    );
};

// 3. DEFAULT CONTENT
export const defaultContent = {
    title: 'Lokasi Kami', 
    items: [
        { name: 'Satrio Tower', location: 'Jakarta Selatan', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4' },
        { name: 'Menteng Huis', location: 'Jakarta Pusat', image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b' },
        { name: 'Tunjungan Plaza', location: 'Surabaya', image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de' },
    ]
};