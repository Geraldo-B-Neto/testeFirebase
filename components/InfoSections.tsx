import React from 'react';

export const HowItWorks = () => {
  const steps = [
    { icon: 'favorite', title: '1. Escolha', desc: 'Navegue pelo catálogo e escolha o tema perfeito.' },
    { icon: 'calendar_month', title: '2. Reserve', desc: 'Chame no WhatsApp e garanta a data da sua festa.' },
    { icon: 'directions_car', title: '3. Retire', desc: 'Busque o kit pronto e embalado no nosso endereço.' },
    { icon: 'celebration', title: '4. Comemore', desc: 'Monte fácil, tire fotos lindas e divirta-se!' },
  ];

  return (
    <section className="py-12 bg-white/40 my-8 rounded-3xl mx-4 shadow-sm">
      <div className="max-w-6xl mx-auto px-4">
        <h3 className="text-3xl font-serif text-[#557670] text-center mb-8 font-bold">Como funciona o Pegue & Monte?</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="flex flex-col items-center text-center p-4 bg-white rounded-xl shadow-md hover:-translate-y-1 transition-transform">
              <div className="w-16 h-16 bg-[#ffd7d7] rounded-full flex items-center justify-center text-[#bf5454] mb-4 shadow-sm">
                <span className="material-symbols-outlined text-3xl">{step.icon}</span>
              </div>
              <h4 className="text-xl font-bold text-[#557670] mb-2 font-serif">{step.title}</h4>
              <p className="text-gray-600 font-sans">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Testimonials = () => {
  const reviews = [
    { name: "Ana Paula", text: "O kit da Chiquinha salvou a festa da minha filha! Muito prático e lindo.", stars: 5 },
    { name: "Juliana Costa", text: "Tudo impecável. As peças vieram limpinhas e bem embaladas. Recomendo!", stars: 5 },
    { name: "Carla Mendes", text: "Atendimento maravilhoso e decoração de muito bom gosto. Virei cliente fiel.", stars: 5 },
  ];

  return (
    <section className="py-12 px-4 max-w-6xl mx-auto">
      <h3 className="text-[1.5rem] md:text-[2.3rem] text-[#557670] border-b-2 border-[#557670] w-fit pr-12 pb-2 font-serif mb-8 mx-auto md:mx-0 shadow-[0px_0px_15px_-2px_rgba(0,0,0,0.5)] rounded-[50px]">Mamães que recomendam</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviews.map((review, idx) => (
          <div key={idx} className="bg-[#557670] text-white p-6 rounded-2xl shadow-lg relative">
            <span className="material-symbols-outlined text-4xl opacity-20 absolute top-4 left-4">format_quote</span>
            <p className="font-sans italic mb-4 relative z-10 pt-4">"{review.text}"</p>
            <div className="flex justify-between items-end border-t border-white/20 pt-4">
              <span className="font-serif font-bold text-lg">{review.name}</span>
              <div className="flex text-yellow-300 text-sm">
                 {[...Array(review.stars)].map((_, i) => <span key={i}>★</span>)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export const FAQ = () => {
  const faqs = [
    { q: "Preciso lavar as peças na devolução?", a: "Não! Nós cuidamos da higienização completa. Só pedimos que retire o excesso de comida/doces." },
    { q: "Vocês fazem a entrega?", a: "Trabalhamos no modelo Pegue & Monte, onde o cliente retira e devolve no nosso endereço." },
    { q: "Cabe no carro?", a: "Sim! Nossos kits são pensados para caber em carros de passeio comuns. O painel é desmontável." },
    { q: "O que acontece se algo quebrar?", a: "Cobramos apenas o valor de reposição da peça avariada, conforme tabela no contrato." },
  ];

  return (
    <section className="py-12 px-4 bg-[#bfcbd1] rounded-3xl mx-4 mb-12 shadow-inner">
      <div className="max-w-4xl mx-auto">
         <h3 className="text-3xl font-serif text-[#557670] text-center mb-8 font-bold">Dúvidas Frequentes</h3>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           {faqs.map((item, idx) => (
             <div key={idx} className="bg-white p-5 rounded-xl shadow-sm">
               <h4 className="font-bold text-[#bf5454] mb-2 flex items-center gap-2">
                 <span className="material-symbols-outlined text-sm">help</span>
                 {item.q}
               </h4>
               <p className="text-gray-600 text-sm font-sans leading-relaxed">{item.a}</p>
             </div>
           ))}
         </div>
      </div>
    </section>
  );
};
