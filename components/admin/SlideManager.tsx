import React, { useState } from 'react';
import { Slide } from '../../types';

interface SlideManagerProps {
  slides: Slide[];
  onAdd: (slide: Slide) => void;
  onDelete: (id: string) => void;
}

export const SlideManager: React.FC<SlideManagerProps> = ({ slides, onAdd, onDelete }) => {
  const [newSlide, setNewSlide] = useState({ title: '', image: '' });

  const handleAdd = () => {
    if (!newSlide.image) return alert('Adicione uma URL de imagem');
    onAdd({
      id: `slide_${Date.now()}`,
      title: newSlide.title,
      main_image: newSlide.image
    });
    setNewSlide({ title: '', image: '' });
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-lg border border-gray-100">
      <h3 className="text-2xl font-serif text-[#557670] mb-6 font-bold">Gerenciar Slides (Hero)</h3>

      {/* Add New Slide */}
      <div className="flex gap-4 mb-8 bg-[#f5f7f7] p-4 rounded-lg items-end">
         <div className="flex-grow">
           <label className="block text-sm font-bold text-gray-600 mb-1">Título (Opcional)</label>
           <input 
             type="text" 
             value={newSlide.title}
             onChange={e => setNewSlide(prev => ({ ...prev, title: e.target.value }))}
             className="w-full p-2 border rounded outline-none focus:border-[#557670]"
             placeholder="Ex: Decoração dos Sonhos"
           />
         </div>
         <div className="flex-grow-[2]">
           <label className="block text-sm font-bold text-gray-600 mb-1">URL da Imagem</label>
           <input 
             type="text" 
             value={newSlide.image}
             onChange={e => setNewSlide(prev => ({ ...prev, image: e.target.value }))}
             className="w-full p-2 border rounded outline-none focus:border-[#557670]"
             placeholder="https://..."
           />
         </div>
         <button 
           onClick={handleAdd}
           className="bg-[#557670] text-white px-6 py-2 rounded font-bold hover:bg-[#435e59] h-[42px]"
         >
           Adicionar
         </button>
      </div>

      {/* List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {slides.map(slide => (
          <div key={slide.id} className="relative group rounded-lg overflow-hidden shadow-md">
            <img src={slide.main_image} alt={slide.title} className="w-full h-40 object-cover" />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
               <button 
                 onClick={() => onDelete(slide.id)}
                 className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600"
               >
                 <span className="material-symbols-outlined">delete</span>
               </button>
            </div>
            {slide.title && (
              <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white p-2 text-center text-sm">
                {slide.title}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
