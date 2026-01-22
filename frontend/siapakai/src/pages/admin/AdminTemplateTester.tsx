import React, { useState } from 'react';
import { TEMPLATES } from '../../data/templates'; // Impor data template mentah
import SectionRenderer from '../../components/SectionRenderer';

const AdminTemplateTester = () => {
  // Menggunakan template pertama sebagai default
  const [selectedTemplate, setSelectedTemplate] = useState(TEMPLATES[0]);

  return (
    <div className="min-h-screen bg-white">
      {/* Panel Kontrol Admin */}
      <div className="fixed top-4 left-4 z-50 bg-black text-white p-4 rounded-xl shadow-2xl border-2 border-yellow-400">
        <h2 className="font-bold mb-2 text-sm uppercase text-yellow-400">Admin Template Tester</h2>
        <select 
          className="bg-gray-800 p-2 rounded text-xs w-full outline-none border border-gray-700"
          value={selectedTemplate.id}
          onChange={(e) => {
            const template = TEMPLATES.find(t => t.id === e.target.value);
            if (template) setSelectedTemplate(template);
          }}
        >
          {TEMPLATES.map(t => (
            <option key={t.id} value={t.id}>{t.name}</option>
          ))}
        </select>
        
        <div className="mt-4 text-[10px] text-gray-400">
          <p>ID: {selectedTemplate.id}</p>
          <p>Category: {selectedTemplate.category}</p>
        </div>
      </div>

      {/* Area Preview - Mengambil warna dari initialData.themeColor */}
      <div 
        style={{ backgroundColor: selectedTemplate.initialData.themeColor }} 
        className="min-h-screen"
      >
        {/* Perbaikan: Map dilakukan pada array blocks di dalam pages[0] */}
        {selectedTemplate.initialData.pages[0].blocks.map((block: any, index: number) => (
          <SectionRenderer 
            key={index} 
            section={{
              type: block.type,
              // Mapping: Template menggunakan 'content', SectionRenderer menggunakan 'data'
              data: block.content 
            }} 
          />
        ))}
      </div>
    </div>
  );
};

export default AdminTemplateTester;