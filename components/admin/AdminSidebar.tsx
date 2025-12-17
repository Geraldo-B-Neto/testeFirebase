import React from 'react';
import { Kit } from '../../types';

interface AdminSidebarProps {
  kits: Kit[];
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ kits, activeTab, setActiveTab, onLogout }) => {
  // Analytics Logic
  const stats = {
    total: kits.length,
    novidade: kits.filter(k => k.tags.includes('novidade')).length,
    mais_vendido: kits.filter(k => k.tags.includes('mais_vendido')).length,
    promocao: kits.filter(k => k.tags.includes('promocao')).length,
  };

  const menuItems = [
    { id: 'dashboard', label: 'Visão Geral', icon: 'dashboard' },
    { id: 'slides', label: 'Slides (Hero)', icon: 'imagesmode' },
    { id: 'orders', label: 'Pedidos', icon: 'shopping_cart' },
  ];

  return (
    <aside className="hidden md:flex flex-col w-72 h-screen bg-[#557670] text-white fixed left-0 top-0 shadow-2xl z-40 overflow-y-auto font-sans">
      <div className="p-6 flex flex-col items-center gap-4">
        <h2 className="text-3xl font-['Indie_Flower'] text-center">Chiquinha Admin</h2>
        <div className="w-32 h-32 rounded-full bg-white/10 p-2 border-2 border-white/20">
           <img 
              src="https://raw.githubusercontent.com/stackblitz/stackblitz-images/main/chiquinha_mascot.png" 
              className="w-full h-full object-contain"
              alt="Admin"
           />
        </div>
      </div>

      <div className="w-4/5 h-[1px] bg-white/20 mx-auto rounded-full shadow-lg mb-6"></div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map(item => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 text-lg ${
              activeTab === item.id 
                ? 'bg-white text-[#557670] shadow-md font-bold' 
                : 'hover:bg-white/10 text-gray-100'
            }`}
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="w-4/5 h-[1px] bg-white/20 mx-auto rounded-full shadow-lg my-6"></div>

      {/* Analytics */}
      <div className="px-6 pb-6 space-y-4 font-sans text-sm">
        <h3 className="font-serif text-xl border-b border-white/20 pb-2 mb-4">Estatísticas</h3>
        
        <div className="flex justify-between items-center group">
          <span>📦 Total de Produtos:</span>
          <span className="bg-white/20 px-2 py-0.5 rounded font-bold group-hover:bg-white group-hover:text-[#557670] transition-colors">{stats.total}</span>
        </div>
        <div className="flex justify-between items-center group text-[#a5f3fc]">
          <span>✨ Novidades:</span>
          <span className="bg-white/20 px-2 py-0.5 rounded font-bold group-hover:bg-[#a5f3fc] group-hover:text-[#557670] transition-colors">{stats.novidade}</span>
        </div>
        <div className="flex justify-between items-center group text-[#fde047]">
          <span>⭐ Mais Vendidos:</span>
          <span className="bg-white/20 px-2 py-0.5 rounded font-bold group-hover:bg-[#fde047] group-hover:text-[#557670] transition-colors">{stats.mais_vendido}</span>
        </div>
        <div className="flex justify-between items-center group text-[#fca5a5]">
          <span>🏷️ Promoções:</span>
          <span className="bg-white/20 px-2 py-0.5 rounded font-bold group-hover:bg-[#fca5a5] group-hover:text-[#557670] transition-colors">{stats.promocao}</span>
        </div>
      </div>

      <button 
        onClick={onLogout}
        className="m-4 flex items-center justify-center gap-2 bg-[#bf5454] hover:bg-[#a14040] py-3 rounded-lg transition-colors shadow-md font-bold tracking-wide"
      >
        <span className="material-symbols-outlined">logout</span>
        Sair
      </button>
    </aside>
  );
};
