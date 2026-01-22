import React from 'react';

const HeroAmanaia = ({ content }: { content: any }) => {
  return (
    // Container Full Width dengan Background Image
    <section className="relative w-full h-[600px] md:h-[700px] flex items-center justify-center text-center overflow-hidden">
      
      {/* 1. Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${content.bgImage || 'https://images.unsplash.com/photo-1544025162-d76690b6d012'})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* 2. Dark Overlay (Supaya teks terbaca seperti di Amanaia) */}
      <div className="absolute inset-0 bg-black/60 z-10" />

      {/* 3. Content */}
      <div className="relative z-20 max-w-4xl px-6 flex flex-col items-center">
        {/* Logo Kecil di atas (Opsional jika ada di data) */}
        <span className="mb-6 text-xs md:text-sm tracking-[0.3em] uppercase text-gray-300 font-sans">
          Citarasa Tradisional Indonesia
        </span>

        {/* Headline Utama - Font Serif Elegant */}
        <h1 className="text-4xl md:text-6xl font-serif text-white leading-tight mb-6 drop-shadow-lg">
          {content.title || "Nikmati Keberagaman Cita Rasa yang Memikat"}
        </h1>

        {/* Subtitle - Font Sans Clean */}
        <p className="text-gray-200 text-base md:text-lg max-w-2xl mb-10 font-light leading-relaxed">
          {content.subtitle || "Menghadirkan pengalaman kuliner yang kaya akan budaya."}
        </p>

        {/* Buttons Group */}
        <div className="flex flex-col md:flex-row gap-4">
          {/* Tombol Primary (Orange/Terracotta) */}
          <button className="bg-[#D97706] hover:bg-[#b45309] text-white px-8 py-3 rounded-sm font-medium transition-colors duration-300 uppercase text-sm tracking-wide">
            {content.ctaPrimary || "Reservasi"}
          </button>

          {/* Tombol Secondary (Transparent/Outline) */}
          <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/30 text-white px-8 py-3 rounded-sm font-medium transition-colors duration-300 uppercase text-sm tracking-wide">
            {content.ctaSecondary || "Lihat Menu"}
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroAmanaia;