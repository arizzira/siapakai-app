import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

interface NavbarTemplateProps {
  pages: any[];       
  logo: string;       
  themeColor: string;
  links?: { label: string; href: string }[]; 
}

const NavbarTemplate: React.FC<NavbarTemplateProps> = ({ pages, logo, themeColor, links }) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Cek apakah logo berupa URL Gambar
  const isLogoImage = logo?.includes('/') || logo?.includes('data:image');
  
  // Prioritas link: props custom > halaman project
  const navItems = links && links.length > 0 
    ? links 
    : pages.map(p => ({ label: p.title, href: '#' })); 

  return (
    <>
      {/* --- NAVBAR UTAMA (Desktop & Mobile Header) --- */}
      <nav className="flex justify-between items-center px-6 md:px-12 py-5 bg-white/80 backdrop-blur-lg border-b border-gray-100 sticky top-0 z-50 transition-all w-full">
        
        {/* 1. LOGO SECTION */}
        <div className="flex-shrink-0 z-50">
          {isLogoImage ? (
             <img src={logo} alt="Logo" className="h-8 md:h-12 object-contain" />
          ) : (
             // Logo Teks Mewah (Serif)
             <span className="font-serif font-black text-2xl md:text-3xl tracking-tighter" style={{ color: themeColor }}>
                {logo || 'BRAND'}
                <span className="text-black">.</span>
             </span>
          )}
        </div>

        {/* 2. DESKTOP LINKS (Hanya muncul di Layar Besar) */}
        <div className="hidden md:flex items-center gap-10">
          {navItems.map((item, idx) => (
            <Link 
              key={idx} 
              to={item.href}
              className="text-xs font-bold text-gray-600 hover:text-black transition-colors uppercase tracking-[0.2em]"
              style={{ pointerEvents: 'none' }} // Supaya gak bisa diklik pas ngedit
            >
              {item.label}
            </Link>
          ))}
          
          {/* Tombol CTA */}
          <button 
              className="px-8 py-3 text-[10px] font-bold text-white rounded-sm transition-transform hover:scale-105 shadow-md uppercase tracking-widest"
              style={{ backgroundColor: themeColor }}
          >
              Reservasi
          </button>
        </div>

        {/* 3. TOMBOL HAMBURGER (Hanya muncul di HP) */}
        <button 
          className="md:hidden z-50 p-2 text-gray-800 bg-gray-50 rounded-md border border-gray-200"
          onClick={(e) => { e.stopPropagation(); setIsMobileOpen(!isMobileOpen); }}
        >
          {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* 4. MOBILE MENU DROPDOWN (Overlay saat Hamburger diklik) */}
      {isMobileOpen && (
        <div className="md:hidden absolute top-0 left-0 w-full min-h-[400px] bg-white border-b-4 border-gray-900 shadow-2xl py-24 px-8 flex flex-col gap-6 z-40 animate-in slide-in-from-top-10 duration-300">
           {navItems.map((item, idx) => (
            <Link 
              key={idx} 
              to={item.href}
              className="text-2xl font-serif font-bold text-gray-800 border-b border-gray-100 pb-4"
              onClick={() => setIsMobileOpen(false)}
            >
              {item.label}
            </Link>
          ))}
           <button 
              className="w-full py-4 text-xs font-bold text-white rounded mt-4 uppercase tracking-widest shadow-lg"
              style={{ backgroundColor: themeColor }}
          >
              Reservasi Sekarang
          </button>
        </div>
      )}
    </>
  );
};

export default NavbarTemplate;