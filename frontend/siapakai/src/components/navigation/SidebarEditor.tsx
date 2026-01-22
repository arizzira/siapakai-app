import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, LayoutGrid, Palette, Settings, 
  ChevronRight, ChevronLeft, FileText
} from 'lucide-react';

interface SidebarEditorProps {
  activeTab: 'layout' | 'pages' | 'style' | 'settings';
  setActiveTab: (tab: 'layout' | 'pages' | 'style' | 'settings') => void;
  isExpanded: boolean;
  onToggleExpand?: () => void;
}

const SidebarEditor: React.FC<SidebarEditorProps> = ({ 
  activeTab, 
  setActiveTab, 
  isExpanded = true, 
  onToggleExpand 
}) => {
  const navigate = useNavigate();
  const [internalExpanded, setInternalExpanded] = useState(true);
  
  const isPanelOpen = onToggleExpand ? isExpanded : internalExpanded;
  const togglePanel = onToggleExpand || (() => setInternalExpanded(!internalExpanded));

  const tabs = [
    { id: 'layout', icon: <LayoutGrid size={24} />, color: 'bg-yellow-300', label: 'Layout' },
    { id: 'pages', icon: <FileText size={24} />, color: 'bg-green-300', label: 'Pages' },
    { id: 'style', icon: <Palette size={24} />, color: 'bg-cyan-300', label: 'Style' },
    { id: 'settings', icon: <Settings size={24} />, color: 'bg-purple-300', label: 'Config' }
  ];

  return (
    <aside className="flex h-full z-40 flex-shrink-0">
      <div className="w-20 bg-white border-r-4 border-black flex flex-col items-center py-6 gap-6 h-full relative z-50">
        <motion.button 
            whileHover={{ scale: 1.1, rotate: -5 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate('/dashboard')} 
            className="p-3 bg-[#A3E635] border-2 border-black shadow-[4px_4px_0px_0px_#000] mb-4 rounded-lg"
        >
          <ArrowLeft size={24} strokeWidth={3} />
        </motion.button>
        
        <div className="w-12 h-1 bg-black/10 rounded-full"></div>

        <div className="flex flex-col gap-4 w-full px-2 items-center">
          {tabs.map((item) => (
             <motion.button 
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id as any);
                  if (!isPanelOpen && onToggleExpand) onToggleExpand(); 
                }}
                className={`p-3 border-2 border-black transition-all relative group rounded-xl ${activeTab === item.id ? `${item.color} translate-x-0.5 shadow-[2px_2px_0px_0px_#000]` : 'bg-white hover:bg-gray-50'}`}
             >
                {item.icon}
                <span className="absolute left-full ml-4 bg-black text-white text-xs font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none">
                  {item.label}
                </span>
             </motion.button>
          ))}
        </div>

        <div className="mt-auto pb-4">
          <button 
            onClick={togglePanel}
            className="p-2 border-2 border-black bg-gray-50 rounded-full hover:bg-gray-200 transition-colors"
          >
            {isPanelOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
          </button>
        </div>
      </div>
    </aside>
  );
};

export default SidebarEditor;