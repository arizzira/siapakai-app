import React from 'react';

const TemplateKedai = ({ data }: { data: any }) => {
  return (
    <div className="bg-white min-h-full shadow-2xl overflow-hidden" style={{ fontFamily: 'sans-serif' }}>
      
      <div className="h-64 bg-cover bg-center flex items-center justify-center text-white p-6 text-center relative" 
           style={{ backgroundColor: data.themeColor || '#10b981' }}>
        
        {/* Gambar Latar Belakang Kedai */}
        {data.image && (
          <div className="absolute inset-0 z-0 text-center">
            <img src={data.image} alt="Hero" className="w-full h-full object-cover opacity-60 inline-block" />
            <div className="absolute inset-0 bg-black opacity-30"></div>
          </div>
        )}

        <div className="relative z-10 text-center">
          <h1 className="text-4xl font-extrabold mb-2 drop-shadow-md inline-block">{data.name || 'Nama Toko Anda'}</h1>
          <p className="opacity-95 drop-shadow-sm">{data.description || 'Slogan atau deskripsi singkat bisnis Anda.'}</p>
        </div>
      </div>
      
      <div className="p-8 text-left">
        <h2 className="text-xl font-bold mb-4 text-left">Tentang Kami</h2>
        <p className="text-gray-600 mb-8 leading-relaxed">
          Kami hadir untuk memberikan kualitas terbaik bagi pelanggan kami. Silakan hubungi kami melalui tombol di bawah.
        </p>
        
        <a href={`https://wa.me/${data.whatsapp}`} 
           className="block w-full text-center py-4 rounded-xl font-bold text-white transition-transform active:scale-95 shadow-lg"
           style={{ backgroundColor: data.themeColor || '#10b981' }}>
          Pesan via WhatsApp
        </a>
      </div>
    </div>
  );
};

export default TemplateKedai;