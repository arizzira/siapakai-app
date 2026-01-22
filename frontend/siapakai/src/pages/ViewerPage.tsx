// FILE: src/pages/ViewerPage.tsx
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api/api';
import SectionRenderer from '../components/SectionRenderer';
import NavbarTemplate from '../components/NavbarTemplate';
import { Loader2, AlertTriangle } from 'lucide-react';

const ViewerPage = () => {
  const { subdomain } = useParams();
  const [siteData, setSiteData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchSite = async () => {
      try {
        const { data } = await api.get(`/sites/subdomain/${subdomain}`);
        setSiteData(data);
        
        if (data.name) {
          document.title = `${data.name}`;
        }
      } catch (err) {
        console.error("Website tidak ditemukan", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    if (subdomain) fetchSite();
  }, [subdomain]);

  // --- LOADING STATE ---
  if (loading) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-white">
        <Loader2 className="w-10 h-10 text-black animate-spin mb-4" />
        <p className="text-xs font-bold uppercase tracking-widest text-gray-500">Memuat Halaman...</p>
      </div>
    );
  }

  // --- ERROR / 404 STATE ---
  if (error || !siteData) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-white px-6 text-center font-mono">
        <div className="bg-red-50 p-6 rounded-full mb-6">
            <AlertTriangle size={48} className="text-red-500" />
        </div>
        <h1 className="text-4xl font-black text-gray-900 mb-2">404 ERROR</h1>
        <p className="text-sm text-gray-500 max-w-xs mx-auto mb-8">
          Website dengan alamat <span className="font-bold text-black">"{subdomain}"</span> tidak ditemukan.
        </p>
        <a href="/" className="px-8 py-3 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-all">
          Kembali ke Beranda
        </a>
      </div>
    );
  }

  // --- PARSING DATA ---
  const projectConfig = siteData.config || {};
  const themeColor = projectConfig.themeColor || '#000000';
  
  // Ambil Halaman Home (Slug '/') atau halaman pertama
  const pages = projectConfig.pages || [];
  const activePage = pages.find((p: any) => p.slug === '/') || pages[0];
  const blocks = activePage?.blocks || [];

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      
      {/* NAVBAR USER */}
      <NavbarTemplate 
        pages={pages} 
        logo={projectConfig.navbar?.logoImage || projectConfig.navbar?.logoText || siteData.name} 
        themeColor={themeColor}
      />

      {/* CONTENT RENDERER */}
      <main className="flex flex-col">
        {blocks.length > 0 ? (
          blocks.map((block: any, index: number) => {
            const key = block.id || index; 
            return (
                <div key={key} id={`section-${key}`}>
                    {/* Disini kita memanggil SectionRenderer dengan props yang benar */}
                    <SectionRenderer section={{ type: block.type, data: block.data }} />
                </div>
            );
          })
        ) : (
          <div className="py-32 text-center bg-gray-50 border-b border-gray-100">
            <p className="text-gray-400 italic text-sm">Halaman ini belum memiliki konten.</p>
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="py-12 bg-white border-t border-gray-100 mt-auto">
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center gap-4">
          <div className="text-xs font-bold text-gray-300 uppercase tracking-[0.3em]">
            Powered by SiapaKai Platform
          </div>
          {siteData.whatsapp && (
             <a 
               href={`https://wa.me/${siteData.whatsapp}`} 
               target="_blank" 
               rel="noreferrer"
               className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 text-white rounded-full text-xs font-bold shadow-lg shadow-green-100 hover:scale-105 transition-all"
             >
               Hubungi via WhatsApp
             </a>
          )}
        </div>
      </footer>
    </div>
  );
};

export default ViewerPage;