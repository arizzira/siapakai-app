import React from 'react';
import { BLOCK_REGISTRY } from '../registry/BlockRegistry'; // Pastikan path benar

interface SectionData {
  type: string;
  data: any;
}

const SectionRenderer = ({ section }: { section: SectionData }) => {
  // Mencari definisi blok berdasarkan tipe di Registry
  const blockDefinition = BLOCK_REGISTRY[section.type];

  // Jika tipe blok tidak ditemukan di Registry
  if (!blockDefinition) {
    return (
      <div className="p-8 border-2 border-dashed border-red-400 text-red-600 bg-red-50 rounded-xl m-4">
        <p className="font-bold">Error: Blok Tidak Terdaftar</p>
        <p className="text-sm">Tipe "{section.type}" belum ditambahkan ke BlockRegistry.ts</p>
      </div>
    );
  }

  // Mengambil komponen 'view' dari definisi blok
  const Component = blockDefinition.view;

  // Render komponen dengan data dari database
  return <Component data={section.data} />;
};

export default SectionRenderer;