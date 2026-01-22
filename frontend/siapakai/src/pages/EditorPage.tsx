import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { 
  Save, Trash2, Plus, FileText, X, Monitor, Tablet, Smartphone,
  Grid, Image as ImageIcon, Settings, Layers, Globe, ExternalLink, Loader2, ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { v4 as uuidv4 } from 'uuid'; 

// --- IMPORTS ---
import { BLOCK_REGISTRY } from '../registry/BlockRegistry'; 
import NavbarTemplate from '../components/NavbarTemplate';
import SidebarEditor from '../components/navigation/SidebarEditor';
import api from '../services/api/api'; 

const EditorPage = () => {
  const { id } = useParams(); 
  
  // --- STATE UI ---
  const [viewMode, setViewMode] = useState<'mobile' | 'tablet' | 'desktop'>('desktop');
  const [activeTab, setActiveTab] = useState<'layout' | 'pages' | 'style' | 'settings'>('layout');
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [showBlockLibrary, setShowBlockLibrary] = useState(false);
  const [isEditingNavbar, setIsEditingNavbar] = useState(false);
  
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [publishUrl, setPublishUrl] = useState<string | null>(null);

  // --- STATE DATA PROJECT ---
  const [project, setProject] = useState<any>({
    themeColor: '#C26335',
    logo: 'KULINER',
    navbar: { logoText: 'KULINER', logoImage: null, links: [] },
    pages: [ { id: 'p1', title: 'Beranda', slug: '/', blocks: [] } ]
  });

  const [siteMeta, setSiteMeta] = useState({
    name: '',       
    subdomain: '',  
  });

  const [activePageId, setActivePageId] = useState('p1');
  const [activeBlockId, setActiveBlockId] = useState<string | null>(null);

  // --- [FIX] HELPER: GET ACTIVE PAGE (DENGAN SAFETY CHECK) ---
  // Kita gunakan ?. (Optional Chaining) dan || (Fallback) agar tidak crash
  const activePage = project?.pages?.find((p: any) => p.id === activePageId) 
                     || project?.pages?.[0] 
                     || { id: 'fallback', title: 'Home', slug: '/', blocks: [] };

  // --- 1. LOAD DATA ---
  useEffect(() => {
    const fetchProject = async () => {
      if (!id) return;
      try {
        setIsLoading(true);
        const { data } = await api.get(`/sites/${id}`);
        
        setSiteMeta({
            name: data.name || '',
            subdomain: data.subdomain || ''
        });

        // [FIX] Validasi data config sebelum di-set
        if (data.config && typeof data.config === 'object') {
            // Pastikan pages ada, jika tidak, pakai default
            const safeConfig = {
                ...data.config,
                pages: Array.isArray(data.config.pages) && data.config.pages.length > 0 
                       ? data.config.pages 
                       : [{ id: 'p1', title: 'Beranda', slug: '/', blocks: [] }]
            };

            setProject(safeConfig);
            setActivePageId(safeConfig.pages[0].id);
        }
      } catch (error) {
        console.error("Gagal memuat project:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProject();
  }, [id]);

  // --- 2. SAVE DATA ---
  const handleSave = async (isPublishing = false) => {
    if (!id) return;
    setIsSaving(true);
    try {
        const payload = {
            name: siteMeta.name,
            subdomain: siteMeta.subdomain,
            config: project 
        };

        await api.put(`/sites/${id}`, payload);
        
        if (isPublishing) {
            const port = window.location.port ? `:${window.location.port}` : '';
            const url = `${window.location.protocol}//${window.location.hostname}${port}/v/${siteMeta.subdomain}`;
            setPublishUrl(url);
        } else {
            alert("Perubahan berhasil disimpan!");
        }
    } catch (error) {
        console.error("Gagal menyimpan:", error);
        alert("Gagal menyimpan. Pastikan server backend berjalan.");
    } finally {
        setIsSaving(false);
    }
  };

  // --- ACTIONS ---
  const handleBlockChange = (newContent: any) => {
    if (!activeBlockId) return;
    const updatedPages = project.pages.map((page: any) => {
      if (page.id === activePageId) {
        const newBlocks = page.blocks.map((b: any) => 
            b.id === activeBlockId ? { ...b, data: newContent } : b 
        );
        return { ...page, blocks: newBlocks };
      }
      return page;
    });
    setProject({ ...project, pages: updatedPages });
  };

  const addBlock = (type: string) => {
    const def = BLOCK_REGISTRY[type];
    if (!def) return;
    const newBlock = { id: uuidv4(), type, data: { ...def.defaultContent } };
    const updatedPages = project.pages.map((page: any) => {
      if (page.id === activePageId) { return { ...page, blocks: [...page.blocks, newBlock] }; }
      return page;
    });
    setProject({ ...project, pages: updatedPages });
    setActiveBlockId(newBlock.id);
    setShowBlockLibrary(false);
  };

  const deleteBlock = (e: React.MouseEvent, blockId: string) => {
    e.stopPropagation(); 
    if (!window.confirm("Hapus bagian ini?")) return;
    const updatedPages = project.pages.map((page: any) => {
        if (page.id === activePageId) { return { ...page, blocks: page.blocks.filter((b: any) => b.id !== blockId) }; }
        return page;
    });
    setProject({ ...project, pages: updatedPages });
    if (activeBlockId === blockId) setActiveBlockId(null);
  };

  const moveBlock = (e: React.MouseEvent, index: number, direction: 'up' | 'down') => {
    e.stopPropagation();
    const blocks = [...activePage.blocks];
    if ((direction === 'up' && index === 0) || (direction === 'down' && index === blocks.length - 1)) return;
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    [blocks[index], blocks[targetIndex]] = [blocks[targetIndex], blocks[index]];
    const updatedPages = project.pages.map((page: any) => 
        page.id === activePageId ? { ...page, blocks } : page
    );
    setProject({ ...project, pages: updatedPages });
  };

  const handleAddPage = () => {
      const title = prompt("Nama Halaman Baru:");
      if (!title) return;
      const slug = title.toLowerCase().replace(/\s+/g, '-');
      const newPage = { id: uuidv4(), title, slug: `/${slug}`, blocks: [] };
      setProject({ ...project, pages: [...project.pages, newPage] });
      setActivePageId(newPage.id);
  };

  const handleNavbarChange = (field: string, value: any) => {
      setProject({ ...project, navbar: { ...project.navbar, [field]: value } });
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
          const previewUrl = URL.createObjectURL(file);
          handleNavbarChange('logoImage', previewUrl);
      }
  };

  // --- RENDER HELPERS ---
  const activeBlockData = activePage?.blocks?.find((b: any) => b.id === activeBlockId);
  const ActiveEditorComponent = activeBlockData ? BLOCK_REGISTRY[activeBlockData.type]?.edit : null;

  if (isLoading) {
      return (
        <div className="h-screen flex flex-col items-center justify-center bg-gray-50">
            <Loader2 className="animate-spin mb-4 text-gray-400" size={32}/> 
            <p className="text-sm font-bold text-gray-500">MEMUAT STUDIO...</p>
        </div>
      );
  }

  return (
    <div className="flex h-screen w-full bg-[#f3f4f6] overflow-hidden font-sans">
      
      {/* 1. SIDEBAR NAVIGATION */}
      <SidebarEditor 
        activeTab={activeTab} 
        setActiveTab={(tab) => { setActiveTab(tab); setIsEditingNavbar(false); }}
        isExpanded={isSidebarExpanded}
        onToggleExpand={() => setIsSidebarExpanded(!isSidebarExpanded)}
      />

      {/* 2. DRAWER PANEL */}
      <AnimatePresence>
        {isSidebarExpanded && (
          <motion.div 
            initial={{ width: 0, opacity: 0 }} 
            animate={{ width: 340, opacity: 1 }} 
            exit={{ width: 0, opacity: 0 }}
            className="bg-white border-r border-gray-200 flex flex-col shadow-xl z-30 h-full shrink-0"
          >
            <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50 shrink-0">
              <h2 className="font-bold uppercase tracking-wider text-xs flex items-center gap-2">
                {activeTab === 'layout' && <Grid size={14}/>}
                {activeTab === 'pages' && <FileText size={14}/>}
                {activeTab === 'settings' && <Settings size={14}/>}
                {activeTab} Editor
              </h2>
            </div>

            <div className="flex-1 overflow-y-auto p-4 scrollbar-thin">
              
              {/* TAB: SETTINGS */}
              {activeTab === 'settings' && (
                  <div className="space-y-6">
                      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                          <h3 className="font-bold text-sm mb-3">Identitas Website</h3>
                          <div className="mb-3">
                              <label className="text-[10px] font-bold uppercase text-gray-500 block mb-1">Nama Usaha</label>
                              <input 
                                className="w-full p-2 text-sm border border-gray-300 rounded focus:border-black outline-none"
                                value={siteMeta.name}
                                onChange={(e) => setSiteMeta({...siteMeta, name: e.target.value})}
                                placeholder="Contoh: Kedai Kopi Senja"
                              />
                          </div>
                          <div className="mb-3">
                              <label className="text-[10px] font-bold uppercase text-gray-500 block mb-1">Subdomain</label>
                              <div className="flex items-center">
                                  <input 
                                    className="w-full p-2 text-sm border border-gray-300 rounded-l focus:border-black outline-none lowercase"
                                    value={siteMeta.subdomain}
                                    onChange={(e) => setSiteMeta({...siteMeta, subdomain: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '')})}
                                    placeholder="namatoko"
                                  />
                                  <span className="bg-gray-100 text-gray-500 text-xs p-2.5 border border-l-0 border-gray-300 rounded-r">.siapakai.com</span>
                              </div>
                          </div>
                      </div>
                      <button 
                        onClick={() => handleSave(true)}
                        className="w-full py-3 bg-[#A3E635] border-2 border-black font-black uppercase shadow-[4px_4px_0px_0px_#000] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#000] transition-all flex items-center justify-center gap-2"
                      >
                         <Globe size={18}/> PUBLISH
                      </button>
                  </div>
              )}

              {/* TAB: LAYOUT */}
              {activeTab === 'layout' && (
                <div className="space-y-6 pb-10">
                  <div className="bg-blue-50 border border-blue-100 p-3 rounded-lg">
                      <span className="text-[10px] font-bold text-blue-400 uppercase block">Halaman Aktif</span>
                      <span className="text-sm font-bold text-gray-800">{activePage?.title || 'Unknown'}</span>
                  </div>

                  <div className={`border rounded-lg transition-all overflow-hidden ${isEditingNavbar ? 'border-orange-500 ring-2 ring-orange-100' : 'border-gray-200 bg-white hover:border-gray-300'}`}>
                    <div onClick={() => { setIsEditingNavbar(!isEditingNavbar); setActiveBlockId(null); }} className="p-3 cursor-pointer flex justify-between items-center bg-gray-50">
                        <span className="font-bold text-xs uppercase flex items-center gap-2"><Layers size={14}/> Header / Navbar</span>
                        <Settings size={14} className="text-gray-400"/>
                    </div>
                    {isEditingNavbar && (
                        <div className="p-4 border-t border-gray-200 space-y-4 bg-white">
                            <div>
                                <label className="text-[10px] font-bold text-gray-400 mb-1 block uppercase">Logo Text</label>
                                <input type="text" value={project.navbar?.logoText || ''} onChange={(e) => setProject({...project, navbar: {...project.navbar, logoText: e.target.value}})} className="w-full p-2 border rounded text-xs font-bold outline-none"/>
                            </div>
                            <div>
                                <label className="text-[10px] font-bold text-gray-400 mb-1 block uppercase">Logo Image URL</label>
                                <input type="text" value={project.navbar?.logoImage || ''} onChange={(e) => setProject({...project, navbar: {...project.navbar, logoImage: e.target.value}})} className="w-full p-2 border rounded text-xs outline-none" placeholder="https://..."/>
                            </div>
                        </div>
                    )}
                  </div>

                  {activeBlockId && activeBlockData ? (
                     <div className="border border-blue-500 rounded-lg overflow-hidden bg-white shadow-lg transition-all">
                        <div className="bg-blue-500 text-white p-2 px-3 flex justify-between items-center">
                            <span className="text-[10px] font-bold uppercase">Edit {BLOCK_REGISTRY[activeBlockData.type]?.label}</span>
                            <button onClick={() => setActiveBlockId(null)}><X size={14}/></button>
                        </div>
                        <div className="p-4 max-h-[400px] overflow-y-auto">
                            {ActiveEditorComponent ? (
                                <ActiveEditorComponent content={activeBlockData.data} onChange={handleBlockChange} />
                            ) : <p className="text-xs text-red-500">Editor Error.</p>}
                        </div>
                     </div>
                  ) : activeTab === 'layout' && (
                    <div className="text-center py-4 border-2 border-dashed border-gray-200 rounded-lg">
                        <p className="text-xs text-gray-400">Pilih bagian di canvas untuk edit.</p>
                    </div>
                  )}

                  <hr className="border-gray-100"/>

                  <div className="space-y-2">
                    <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-wider mb-2">Sections</h3>
                    {activePage?.blocks?.map((block: any, idx: number) => {
                        const bId = block.id || idx; 
                        const isActive = activeBlockId === bId;
                        return (
                          <div key={bId} onClick={() => { setActiveBlockId(bId); setIsEditingNavbar(false); }} className={`p-3 rounded-lg cursor-pointer flex justify-between items-center border transition-all ${isActive ? 'border-blue-500 bg-blue-50 shadow-sm' : 'border-gray-200 bg-white hover:border-gray-400'}`}>
                               <div className="flex items-center gap-3 overflow-hidden">
                                   <div className={`w-1 h-8 rounded-full shrink-0 ${isActive ? 'bg-blue-500' : 'bg-gray-300'}`}></div>
                                   <div>
                                       <span className="text-[10px] font-bold uppercase text-gray-500 block">{BLOCK_REGISTRY[block.type]?.label || block.type}</span>
                                       <span className="text-xs font-medium truncate block w-24">Section {idx + 1}</span>
                                   </div>
                               </div>
                               <button onClick={(e) => deleteBlock(e, bId)} className="p-1.5 hover:bg-red-100 text-gray-400 hover:text-red-500 rounded"><Trash2 size={12} /></button>
                          </div>
                        );
                    })}
                  </div>
                  <button onClick={() => setShowBlockLibrary(true)} className="w-full py-3 border-2 border-dashed border-gray-300 rounded-xl font-bold text-gray-400 hover:border-black hover:text-black hover:bg-gray-50 flex items-center justify-center gap-2 transition-all"><Plus size={16}/> Tambah Section</button>
                </div>
              )}

              {/* TAB: PAGES */}
              {activeTab === 'pages' && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-2">
                      <h3 className="text-xs font-black text-gray-400 uppercase">Pages</h3>
                      <button onClick={handleAddPage} className="text-xs font-bold bg-black text-white px-2 py-1 rounded hover:bg-gray-800">+ Add</button>
                  </div>
                  {project?.pages?.map((page: any) => (
                    <div key={page.id} onClick={() => setActivePageId(page.id)} className={`p-3 border rounded-lg cursor-pointer flex justify-between items-center transition-all ${activePageId === page.id ? 'border-black bg-gray-50 ring-1 ring-black/5' : 'border-gray-200 bg-white hover:border-gray-300'}`}>
                      <div className="flex items-center gap-3">
                          <FileText size={16} className={activePageId === page.id ? 'text-black' : 'text-gray-400'} />
                          <div>
                              <span className="font-bold block text-sm">{page.title}</span>
                              <span className="text-[10px] text-gray-400 font-mono">{page.slug}</span>
                          </div>
                      </div>
                      {activePageId === page.id && <ChevronRight size={14} />}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. MAIN AREA */}
      <div className="flex-1 bg-[#e5e7eb] relative flex flex-col h-full min-w-0 overflow-hidden">
        
        {/* Toolbar */}
        <div className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4 shrink-0 z-20 shadow-sm">
            <div className="flex items-center gap-2">
                <button 
                    onClick={() => handleSave(true)}
                    disabled={isSaving}
                    className="flex items-center gap-2 px-4 py-2 bg-[#A3E635] border border-black text-xs font-black uppercase rounded hover:shadow-[2px_2px_0px_0px_#000] active:translate-y-[1px] active:shadow-none transition-all"
                >
                   {isSaving ? <Loader2 className="animate-spin" size={14}/> : <Globe size={14}/>} 
                   {isSaving ? 'Saving...' : 'Publish'}
                </button>
                
                <button onClick={() => handleSave(false)} disabled={isSaving} className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-xs font-bold uppercase rounded hover:bg-gray-50">
                   <Save size={14}/> Draft
                </button>
            </div>

            <div className="flex bg-gray-100 p-1 rounded-lg">
                <button onClick={() => setViewMode('mobile')} className={`p-2 rounded-md ${viewMode === 'mobile' ? 'bg-white shadow text-black' : 'text-gray-400'}`}><Smartphone size={18}/></button>
                <button onClick={() => setViewMode('tablet')} className={`p-2 rounded-md ${viewMode === 'tablet' ? 'bg-white shadow text-black' : 'text-gray-400'}`}><Tablet size={18}/></button>
                <button onClick={() => setViewMode('desktop')} className={`p-2 rounded-md ${viewMode === 'desktop' ? 'bg-white shadow text-black' : 'text-gray-400'}`}><Monitor size={18}/></button>
            </div>
        </div>

        {/* Canvas */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-8" onClick={() => { setActiveBlockId(null); setIsEditingNavbar(false); }}>
          <div className="flex flex-col items-center min-h-max pb-32">
              <motion.div 
                layout initial={false}
                animate={{ width: viewMode === 'mobile' ? 375 : viewMode === 'tablet' ? 768 : '100%', maxWidth: viewMode === 'desktop' ? 1200 : 'none' }}
                transition={{ type: "spring", stiffness: 200, damping: 25 }}
                className={`bg-white shadow-2xl transition-all origin-top relative flex flex-col min-h-[800px] ${viewMode === 'mobile' ? 'rounded-[30px] border-[8px] border-gray-800' : viewMode === 'tablet' ? 'rounded-xl border-4 border-gray-800' : 'rounded-none border-x border-gray-200'}`}
              >
                {/* Preview Navbar */}
                <div className={`relative ${isEditingNavbar ? 'ring-2 ring-orange-500 z-20' : ''}`} onClick={(e) => { e.stopPropagation(); setIsEditingNavbar(true); setActiveBlockId(null); }}>
                    <div className="pointer-events-none">
                        <NavbarTemplate 
                            pages={project?.pages || []} 
                            logo={project?.navbar?.logoImage || project?.navbar?.logoText || siteMeta.name || 'BRAND'} 
                            themeColor={project?.themeColor || '#000'} 
                        />
                    </div>
                </div>
                
                {/* Preview Blocks */}
                <div className="flex-1 relative flex flex-col">
                  {(!activePage?.blocks || activePage.blocks.length === 0) ? (
                      <div className="flex-1 flex flex-col items-center justify-center text-gray-300 p-10 border-2 border-dashed border-gray-100 m-8 rounded-xl">
                          <Grid size={48} className="mb-4 opacity-20"/>
                          <p className="font-bold">Halaman Kosong</p>
                          <button onClick={(e) => { e.stopPropagation(); setShowBlockLibrary(true); }} className="mt-4 text-blue-500 text-sm font-bold underline">+ Tambah</button>
                      </div>
                  ) : (
                      activePage.blocks.map((block: any, idx: number) => {
                        const bId = block.id || idx; 
                        const RegistryItem = BLOCK_REGISTRY[block.type];
                        const ViewComponent = RegistryItem?.view;
                        if(!ViewComponent) return null;
                        const isActive = activeBlockId === bId;
                        return (
                            <div key={bId} onClick={(e) => { e.stopPropagation(); setActiveBlockId(bId); setIsEditingNavbar(false); }} className={`relative group cursor-pointer transition-all border-y-2 border-transparent ${isActive ? 'ring-2 ring-blue-500 z-10' : 'hover:ring-1 hover:ring-blue-300'}`}>
                                <div className="pointer-events-none"> <ViewComponent data={block.data} /> </div>
                                {isActive && (
                                    <div className="absolute top-0 right-0 transform -translate-y-full bg-blue-500 text-white text-[10px] px-2 py-1 rounded-t flex gap-2 items-center shadow-md">
                                        <span className="font-bold uppercase">{RegistryItem.label}</span>
                                        <div className="w-px h-3 bg-white/30"></div>
                                        <button onClick={(e) => moveBlock(e, idx, 'up')}>↑</button>
                                        <button onClick={(e) => moveBlock(e, idx, 'down')}>↓</button>
                                        <div className="w-px h-3 bg-white/30"></div>
                                        <button onClick={(e) => deleteBlock(e, bId)}><Trash2 size={12}/></button>
                                    </div>
                                )}
                            </div>
                        );
                      })
                  )}
                </div>
              </motion.div>
          </div>
        </div>
      </div>

      {/* MODAL PUBLISH */}
      <AnimatePresence>
        {publishUrl && (
          <div className="fixed inset-0 bg-black/80 z-[100] flex items-center justify-center p-6 backdrop-blur-sm">
             <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-white p-6 rounded-2xl max-w-md w-full text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                    <Globe size={32} />
                </div>
                <h2 className="text-xl font-black uppercase mb-2">Website Published!</h2>
                <div className="bg-gray-100 p-3 rounded-lg flex items-center justify-between mb-6">
                    <code className="text-xs font-mono text-blue-600 truncate">{publishUrl}</code>
                    <a href={publishUrl} target="_blank" rel="noreferrer" className="p-2 bg-white rounded shadow text-gray-700 hover:text-black"><ExternalLink size={14}/></a>
                </div>
                <button onClick={() => setPublishUrl(null)} className="w-full py-3 bg-black text-white font-bold rounded-lg hover:bg-gray-800">KEMBALI KE EDITOR</button>
             </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL LIBRARY */}
      <AnimatePresence>
        {showBlockLibrary && (
          <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-6 backdrop-blur-sm">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} className="bg-white rounded-2xl w-full max-w-4xl max-h-[85vh] overflow-hidden flex flex-col shadow-2xl">
              <div className="p-5 border-b flex justify-between items-center bg-gray-50 shrink-0">
                  <h2 className="text-lg font-bold">Pilih Komponen</h2>
                  <button onClick={() => setShowBlockLibrary(false)} className="p-2 bg-white border border-gray-200 rounded-full hover:bg-gray-100"><X size={18}/></button>
              </div>
              <div className="p-6 overflow-y-auto grid grid-cols-2 md:grid-cols-4 gap-4 bg-white">
                {Object.entries(BLOCK_REGISTRY).map(([key, def]: any) => (
                  <button key={key} onClick={() => addBlock(key)} className="bg-gray-50 p-4 rounded-xl border border-gray-100 hover:border-black hover:shadow-lg transition-all text-left flex flex-col gap-3 group h-full">
                    <div className="flex-1 bg-white rounded border border-dashed border-gray-200 flex items-center justify-center h-24 group-hover:bg-yellow-50">
                         <Grid size={24} className="text-gray-300 group-hover:text-yellow-600"/>
                    </div>
                    <div><h3 className="font-bold text-xs text-gray-800 group-hover:underline">{def.label || key}</h3></div>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default EditorPage;