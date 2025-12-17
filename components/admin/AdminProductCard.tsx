import React from 'react';
import { Kit } from '../../types';

interface AdminProductCardProps {
  kit: Kit;
  onEdit: (kit: Kit) => void;
  onDelete: (id: string) => void;
}

export const AdminProductCard: React.FC<AdminProductCardProps> = ({ kit, onEdit, onDelete }) => {
  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation(); // Previne que cliques no card disparem outras ações
    if (window.confirm('Tem certeza que deseja excluir este produto permanentemente?')) {
      onDelete(kit.id);
    }
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    onEdit(kit);
  };

  return (
    <div className="bg-[#bfcbd1] rounded-xl shadow-[0px_0px_15px_-2px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col relative group transition-transform hover:-translate-y-1">
      {/* Image Area */}
      <div className="relative h-48 w-full">
        <img src={kit.images[0] || 'https://via.placeholder.com/400x300?text=Sem+Imagem'} alt={kit.name} className="w-full h-full object-cover" />
        
        {/* Tags Overlay */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
           {kit.tags.map(tag => (
             <span key={tag} className="text-[10px] px-2 py-1 rounded bg-black/70 text-white uppercase tracking-wider font-bold">
               {tag.replace('_', ' ')}
             </span>
           ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col gap-2 flex-grow">
        <h3 className="text-xl font-serif font-bold text-[#283c38] leading-tight line-clamp-1">{kit.name}</h3>
        <p className="text-sm text-[#283c38]/80 font-sans line-clamp-2 min-h-[2.5em]">{kit.description}</p>
        
        <ul className="text-xs text-[#557670] font-bold space-y-0.5">
           <li>{kit.items.length} peças</li>
        </ul>

        {/* Actions */}
        <div className="flex gap-2 mt-4 pt-2 border-t border-white/30">
          <button 
            type="button"
            onClick={handleEdit}
            className="flex-1 bg-[#557670] hover:bg-[#435e59] text-white py-2 rounded text-sm font-bold shadow-sm transition-colors flex items-center justify-center gap-1 cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">edit</span> Editar
          </button>
          <button 
            type="button"
            onClick={handleDelete}
            className="flex-1 bg-[#bf5454] hover:bg-[#9e4242] text-white py-2 rounded text-sm font-bold shadow-sm transition-colors flex items-center justify-center gap-1 cursor-pointer"
          >
             <span className="material-symbols-outlined text-sm">delete</span> Excluir
          </button>
        </div>
      </div>
    </div>
  );
};