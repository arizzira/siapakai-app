import React from 'react';
import { Utensils } from 'lucide-react';

// --- IMPORT KOMPONEN DEFAULT CONTENT ---
import * as AmanaiaHero from '../components/blocks/culinary/AmaniaHero';
import * as AmanaiaStory from '../components/blocks/culinary/AmaniaStory';
import * as AmanaiaPromo from '../components/blocks/culinary/AmaniaPromo';
import * as AmanaiaOutlets from '../components/blocks/culinary/AmaniaOutlets';

export const TEMPLATES = [
  {
    id: 'kuliner-nusantara', // ID Baru
    name: 'Kuliner Nusantara', // Nama Baru sesuai request
    category: 'Kuliner Premium',
    color: '#C26335',
    description: 'Website restoran elegan dengan gaya nusantara modern. Cocok untuk Fine Dining, Restoran Keluarga, atau Cafe Premium.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800',
    icon: <Utensils />,
    
    // DATA DEFAULT
    initialData: {
        name: 'Restoran Keluarga',
        themeColor: '#C26335',
        // Navbar kita pisah datanya biar bisa diedit
        navbar: {
            logoText: 'KULINER.',
            logoImage: null, // Bisa diisi URL nanti
            links: [
                { label: 'Beranda', href: '/' },
                { label: 'Menu', href: '/menu' },
                { label: 'Outlet', href: '/outlet' }
            ]
        },
        pages: [
            {
                id: 'home',
                slug: '/',
                title: 'Beranda',
                blocks: [
                    { type: 'amanaia-hero', data: AmanaiaHero.defaultContent },
                    { type: 'amanaia-story', data: AmanaiaStory.defaultContent },
                    { type: 'amanaia-promo', data: AmanaiaPromo.defaultContent },
                    { type: 'amanaia-outlets', data: AmanaiaOutlets.defaultContent }
                ]
            },
            {
                id: 'menu',
                slug: '/menu',
                title: 'Daftar Menu',
                blocks: [
                    { type: 'amanaia-hero', data: { ...AmanaiaHero.defaultContent, title: 'Menu Kami', subtitle: 'Rasakan kelezatannya.' } }
                ]
            }
        ]
    }
  }
];