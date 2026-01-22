import React from 'react';

export const HeroBlock = ({ data, color }: { data: any, color: string }) => (
  <section className="py-16 px-6 text-center bg-white">
    <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
      {data.title || "Judul Utama"}
    </h1>
    <p className="text-lg text-slate-600 mb-8 max-w-md mx-auto">
      {data.subtitle || "Tambahkan sub-judul yang menarik di sini."}
    </p>
    <button 
      className="px-6 py-3 rounded-full font-bold text-white shadow-lg transition-transform active:scale-95"
      style={{ backgroundColor: color }}
    >
      Hubungi Kami
    </button>
  </section>
);