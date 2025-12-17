import React from 'react';

const WhatsAppIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export const MascotSection = () => (
  <div className="relative mt-24 mb-16 px-6 max-w-lg mx-auto">
    {/* Mascot Image positioned absolute to overlap top */}
    <div className="absolute -top-20 left-1/2 transform -translate-x-1/2 z-20">
      <div className="w-40 h-40 rounded-full bg-[#fcd34d] border-4 border-[#dce3e5] flex items-center justify-center overflow-hidden shadow-lg">
         <img 
           src="https://raw.githubusercontent.com/stackblitz/stackblitz-images/main/chiquinha_mascot.png" 
           onError={(e) => {
             e.currentTarget.src = 'https://cdn-icons-png.flaticon.com/512/4140/4140047.png';
           }}
           alt="Mascote Chiquinha" 
           className="w-32 h-32 object-contain" 
         />
      </div>
    </div>
    
    {/* Text Card */}
    <div className="bg-[#dce3e5] pt-24 pb-10 px-8 rounded-3xl shadow-lg text-center relative z-10">
       <div className="flex flex-col gap-4 items-center">
         <div className="flex items-start gap-2 justify-center text-[#557670] font-sans font-medium text-lg leading-snug">
           <span className="text-2xl mt-1">💡</span>
           <p>Sabia que cada kit da Chiquinha carrega uma história?</p>
         </div>
         
         <p className="text-[#557670] font-sans font-medium text-lg leading-relaxed">
          Pensamos em cada detalhe para transformar o seu momento em algo único, cheio de charme e memórias afetivas.
         </p>

         <span className="font-serif italic text-xl text-[#557670]/80 mt-2 block tracking-wide">
           PORQUE DECORAR TAMBÉM É CRIAR LEMBRANÇAS
         </span>
       </div>
    </div>
  </div>
);

export const Footer = () => (
  <footer id="contato" className="bg-[#4a6360] text-white py-12 mt-12 border-t-8 border-[#3a504d]">
     <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center md:items-start gap-12 px-8">
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h3 className="text-4xl font-light mb-6 font-sans tracking-wide opacity-90">Telefones</h3>
          <div className="flex flex-col gap-2 text-xl font-light opacity-90">
            <a href="tel:34930002705" className="hover:text-gray-200 transition-colors">34 9 3000 - 2705</a>
            <a href="tel:34930002705" className="hover:text-gray-200 transition-colors">34 9 3000 - 2705</a>
          </div>
        </div>
        <div className="flex flex-col items-center md:items-end text-center md:text-right">
          <h3 className="text-4xl font-light mb-6 font-sans tracking-wide opacity-90">Contatos</h3>
          <div className="flex gap-4 justify-center md:justify-end">
             <a href="#" className="hover:scale-110 transition-transform opacity-90 hover:opacity-100 bg-transparent border-2 border-white rounded-xl p-2">
                <span className="material-symbols-outlined text-4xl">photo_camera</span>
             </a>
             <a href="https://wa.me/5534999890649" className="hover:scale-110 transition-transform opacity-90 hover:opacity-100 bg-transparent border-2 border-white rounded-xl p-2">
                <WhatsAppIcon className="w-9 h-9" />
             </a>
          </div>
        </div>
     </div>
  </footer>
);
