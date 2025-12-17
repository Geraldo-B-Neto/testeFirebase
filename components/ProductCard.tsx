import React from 'react';
import { Kit } from '../types';

// Icons
const WhatsAppIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const getWhatsAppLink = (kitName: string) => {
  const phone = "5534999890649";
  const text = encodeURIComponent(`Olá! Gostaria de alugar o *${kitName}*. Poderia me passar mais detalhes e o valor, por favor?`);
  return `https://wa.me/${phone}?text=${text}`;
};

interface ProductCardProps {
  kit: Kit;
  onOpenGallery: (images: string[]) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ kit, onOpenGallery }) => {
  return (
    <div className="bg-[#b2c2c6] rounded-xl shadow-[0px_0px_15px_-2px_rgba(0,0,0,0.74)] overflow-hidden flex flex-col h-full border border-white/20 transition-all hover:shadow-2xl">
      <div 
        className="relative h-52 w-full cursor-pointer group flex-shrink-0"
        onClick={() => onOpenGallery(kit.images)}
      >
        <img src={kit.images[0]} alt={kit.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        
        {/* Tags */}
        <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
          {kit.tags.map(tag => (
            <span key={tag} className={`tag-${tag} text-xs font-bold px-3 py-1 shadow-md uppercase tracking-wider rounded-md`}>
              {tag === 'mais_vendido' ? '⭐ Mais vendido' : tag === 'promocao' ? '🏷️ Promoção' : tag === 'novidade' ? '✨ Novidade' : ''}
            </span>
          ))}
        </div>

        {/* Star Rating Overlay */}
        <div className="absolute bottom-2 right-2 bg-black/60 px-2 py-0.5 rounded text-yellow-400 text-xs flex gap-0.5 shadow-sm backdrop-blur-sm">
           <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
        </div>

        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
      </div>

      <div className="p-5 flex flex-col flex-grow gap-2">
        <div className="flex-grow">
          {/* Title */}
          <div className="h-16 mb-1 overflow-hidden flex items-start">
             <h3 className="text-2xl font-serif font-light text-white drop-shadow-md leading-tight tracking-wide line-clamp-2" title={kit.name}>
               {kit.name}
             </h3>
          </div>
          
          {/* Description */}
          <div className="h-20 overflow-hidden">
            <p className="text-base text-[#557670] font-sans leading-relaxed line-clamp-3 font-medium">
              {kit.description}
            </p>
          </div>

          {/* Features - No Price */}
          <ul className="mt-3 text-sm font-semibold text-[#557670] space-y-1">
            <li className="flex items-center gap-2"><span>🧼</span> Fácil de limpar</li>
            <li className="flex items-center gap-2"><span>📦</span> Pronto para retirada</li>
            <li className="flex items-center gap-2"><span>✨</span> {kit.items.length} peças inclusas</li>
          </ul>
        </div>
        
        {/* Buttons */}
        <div className="mt-auto pt-3 flex gap-3">
          <a 
            href={getWhatsAppLink(kit.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-grow flex items-center justify-center gap-2 bg-[#557670] hover:bg-[#46615c] text-white text-base py-3 px-4 rounded-lg shadow-sm hover:shadow-md transition-all font-serif font-bold tracking-wide"
          >
            <WhatsAppIcon className="w-5 h-5" />
            CONSULTAR
          </a>
          <button 
            onClick={() => onOpenGallery(kit.images)}
            className="flex items-center justify-center gap-2 bg-[#6b7d82] hover:bg-[#5a6b70] text-white py-3 px-6 rounded-lg shadow-sm hover:shadow-md transition-all font-serif font-bold tracking-wide"
            aria-label="Ver fotos"
          >
            <span className="text-lg">📷</span> VER
          </button>
        </div>
      </div>
    </div>
  );
};