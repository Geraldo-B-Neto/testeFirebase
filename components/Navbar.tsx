import React from 'react';
import { ViewState } from '../types';

interface NavbarProps {
  setView: (view: ViewState) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ setView }) => {
  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-[#557670] text-white relative z-50 shadow-md">
      <div className="font-['Indie_Flower'] text-3xl md:text-4xl drop-shadow-md">
        <a href="#" onClick={(e) => { e.preventDefault(); setView('HOME'); }} className="hover:opacity-90">
          Chiquinha
        </a>
      </div>
      <ul className="hidden md:flex gap-8 items-center">
        <li><a href="#produtos" className="hover:opacity-75 text-lg nav-link">Produtos</a></li>
        <li><a href="#novidades" className="hover:opacity-75 text-lg nav-link">Novidades</a></li>
        <li><a href="#promocoes" className="hover:opacity-75 text-lg nav-link">Promoções</a></li>
        <li><a href="#contato" className="hover:opacity-75 text-lg nav-link">Contato</a></li>
        <li className="ml-4">
          <button onClick={() => setView('ADMIN_ORDERS')} className="text-xs opacity-50 hover:opacity-100 uppercase tracking-widest">
            Admin
          </button>
        </li>
      </ul>
    </nav>
  );
};
