import React, { useState, useEffect } from 'react';
import { Kit, Order, OrderStatus, ViewState, Slide } from './types';
import { loadOrders, saveOrders, INITIAL_SLIDES } from './services/mockData'; // Mantendo orders/slides local por enquanto
import { ProductService } from './services/productService'; // Novo Service

import { HeroSlider } from './components/HeroSlider';
import { ImageGalleryModal } from './components/ImageGalleryModal';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { MobileProductSlider, DesktopProductCarousel } from './components/ProductSliders';
import { HowItWorks, Testimonials, FAQ } from './components/InfoSections';
import { MascotSection, Footer } from './components/Footer';

// Admin Imports
import { AdminSidebar } from './components/admin/AdminSidebar';
import { AdminProductCard } from './components/admin/AdminProductCard';
import { ProductFormModal } from './components/admin/ProductFormModal';
import { SlideManager } from './components/admin/SlideManager';

const SearchIcon = () => (
  <span className="material-symbols-outlined">search</span>
);

const App = () => {
  const [view, setView] = useState<ViewState>('HOME');
  
  // Data State
  const [kits, setKits] = useState<Kit[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [slides, setSlides] = useState<Slide[]>([]);
  
  // Loading State
  const [loading, setLoading] = useState(true);

  // Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('todos');

  // Gallery Modal State
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryImages, setGalleryImages] = useState<string[]>([]);

  // Admin State
  const [adminTab, setAdminTab] = useState('dashboard');
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingKit, setEditingKit] = useState<Kit | null>(null);

  // --- Initialize Data ---
  useEffect(() => {
    fetchData();
    // Orders e Slides ainda via mock local (pode ser migrado depois)
    setOrders(loadOrders());
    setSlides(INITIAL_SLIDES);
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const products = await ProductService.getAll();
      setKits(products);
    } catch (error) {
      console.error("Erro ao carregar dados:", error);
      alert("Erro ao carregar produtos. Verifique sua conexão.");
    } finally {
      setLoading(false);
    }
  };

  // --- Logic Helpers ---

  const handleOpenGallery = (images: string[]) => {
    // Garante que images é um array e filtra valores vazios/nulos
    const validImages = Array.isArray(images) ? images.filter(img => img) : [];
    if (validImages.length === 0) return;
    
    setGalleryImages(validImages);
    setGalleryOpen(true);
  };

  const updateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    const updated = orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o);
    setOrders(updated);
    saveOrders(updated);
  };

  // --- Product Management (Firebase) ---

  const handleSaveProduct = async (kit: Kit) => {
    try {
      setLoading(true);
      if (editingKit) {
        // Update
        await ProductService.update(kit);
        // Atualiza estado local otimista
        setKits(prev => prev.map(k => k.id === kit.id ? kit : k));
      } else {
        // Create
        // Remove ID temporário antes de mandar pro banco
        const { id, ...kitData } = kit; 
        // @ts-ignore - id é opcional na criação
        const newId = await ProductService.add(kitData as Kit);
        // Atualiza estado local
        setKits(prev => [...prev, { ...kit, id: newId }]);
      }
      setIsProductModalOpen(false);
      setEditingKit(null);
    } catch (error) {
      alert("Erro ao salvar produto.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    try {
      setLoading(true);
      await ProductService.delete(id);
      setKits(prev => prev.filter(k => k.id !== id));
    } catch (error) {
      alert("Erro ao excluir produto.");
    } finally {
      setLoading(false);
    }
  };

  const openEditModal = (kit: Kit) => {
    setEditingKit(kit);
    setIsProductModalOpen(true);
  };

  const openNewProductModal = () => {
    setEditingKit(null);
    setIsProductModalOpen(true);
  };

  // Slide Management (Local Mock for now)
  const handleAddSlide = (slide: Slide) => {
    setSlides([...slides, slide]);
  };
  const handleDeleteSlide = (id: string) => {
    setSlides(slides.filter(s => s.id !== id));
  };


  // --- Views ---

  const HomeView = () => {
    // Client-side filtering logic
    const getFilteredKits = () => {
        let result = [...kits];
        if (filter !== 'todos' && filter !== 'az' && filter !== 'za' && filter !== 'comuns') {
           result = result.filter(kit => kit.tags.includes(filter as any));
        } else if (filter === 'comuns') {
           result = result.filter(kit => !['mais_vendido', 'promocao', 'novidade'].some(t => kit.tags.includes(t as any)));
        }
        if (searchTerm) {
          result = result.filter(kit => kit.name.toLowerCase().includes(searchTerm.toLowerCase()));
        }
        if (filter === 'az') result.sort((a, b) => a.name.localeCompare(b.name));
        else if (filter === 'za') result.sort((a, b) => b.name.localeCompare(a.name));
        
        return result.filter(k => k.active);
    };
    const filteredKits = getFilteredKits();

    if (loading) {
       return (
         <div className="flex flex-col items-center justify-center min-h-screen bg-[#d6dcd6]">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-[#557670]"></div>
            <p className="mt-4 text-[#557670] font-bold font-serif">Carregando catálogo...</p>
         </div>
       );
    }

    return (
      <>
        <Navbar setView={setView} />
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 py-12 px-4 max-w-6xl mx-auto">
          <div className="text-center md:text-left flex items-center gap-4">
            <div className="w-32 h-32 md:w-40 md:h-40 relative flex-shrink-0">
              <img 
                src="https://raw.githubusercontent.com/stackblitz/stackblitz-images/main/chiquinha_mascot.png" 
                onError={(e) => { e.currentTarget.src = 'https://cdn-icons-png.flaticon.com/512/4140/4140047.png'; }}
                alt="Mascote Chiquinha" 
                className="w-full h-full object-contain" 
              />
            </div>
            <h1 className="chiquinha-h1 text-[#557670]">Chiquinha <br/> Decorações</h1>
          </div>
          <HeroSlider slides={slides} />
        </div>

        <div className="detailLine mb-8"></div>
        <HowItWorks />

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-4 mb-8 px-4 mt-12">
          <div className="flex items-center bg-[#557670] rounded-full px-5 py-3 w-full max-w-md text-white shadow-md transition-all hover:shadow-lg">
            <SearchIcon />
            <input 
              type="text" 
              placeholder="Pesquise..." 
              className="bg-transparent border-none outline-none ml-2 w-full text-white placeholder-white/70 text-lg font-sans"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select 
            className="bg-transparent border-b-2 border-[#557670] text-[#557670] py-2 outline-none font-serif text-xl cursor-pointer hover:opacity-80 font-bold"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="todos">Todos</option>
            <option value="mais_vendido">Mais vendidos</option>
            <option value="promocoes">Promoções</option>
            <option value="novidade">Novidades</option>
            <option value="az">A - Z</option>
            <option value="za">Z - A</option>
            <option value="comuns">Outros</option>
          </select>
        </div>

        {/* Main List */}
        <div id="produtos" className="px-4 md:px-12 mb-12">
           <div className="w-full">
             {filteredKits.length > 0 ? (
               <>
                  <div className="block md:hidden">
                    <MobileProductSlider kits={filteredKits} onOpenGallery={handleOpenGallery} />
                  </div>
                  <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 max-h-[600px] overflow-y-auto pr-2 pb-4 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-transparent">
                    {filteredKits.map(kit => (
                      <div key={kit.id} className="h-full">
                        <ProductCard kit={kit} onOpenGallery={handleOpenGallery} />
                      </div>
                    ))}
                  </div>
               </>
             ) : (
               <div className="w-full text-center py-10 text-gray-500 font-serif text-2xl">Nenhum kit encontrado.</div>
             )}
           </div>
        </div>

        <div className="detailLine2 mb-8"></div>
        
        {/* Categories */}
        <div className="space-y-12 px-4 md:px-12">
          {['novidade', 'promocao'].map(tag => {
             const categoryKits = kits.filter(k => k.tags.includes(tag as any));
             if(categoryKits.length === 0) return null;
             return (
              <div key={tag} id={tag === 'novidade' ? 'novidades' : 'promocoes'} className="flex flex-col gap-4">
                <h3 className="chiquinha-h3 text-[#557670] border-b-2 border-[#557670] w-fit pr-12 pb-2 font-serif capitalize">
                  {tag === 'novidade' ? 'Novidades' : 'Promoções'}
                </h3>
                <div className="block md:hidden">
                   <MobileProductSlider kits={categoryKits} onOpenGallery={handleOpenGallery} />
                </div>
                <DesktopProductCarousel kits={categoryKits} onOpenGallery={handleOpenGallery} />
              </div>
             );
          })}
        </div>

        <div className="mt-16 space-y-16">
          <Testimonials />
          <FAQ />
        </div>
        <MascotSection />
        <Footer />
      </>
    );
  };

  const AdminView = () => {
    return (
      <div className="min-h-screen bg-[#d6dcd6] font-sans flex">
         {/* Left Sidebar */}
         <AdminSidebar 
           kits={kits} 
           activeTab={adminTab} 
           setActiveTab={setAdminTab} 
           onLogout={() => setView('HOME')} 
         />

         {/* Main Content Area */}
         <div className="flex-1 ml-0 md:ml-72 p-4 md:p-8">
            {/* Header Mobile */}
            <div className="md:hidden flex justify-between items-center mb-6">
               <h2 className="text-2xl font-serif text-[#557670]">Admin</h2>
               <button onClick={() => setView('HOME')} className="bg-[#bf5454] text-white p-2 rounded">Sair</button>
            </div>

            {/* Content Switch */}
            {adminTab === 'dashboard' && (
              <div className="space-y-8 animate-fade-in">
                 <div className="flex justify-between items-center">
                    <h2 className="text-4xl font-serif text-[#283c38] font-bold">Gestão de Produtos</h2>
                    <button 
                      onClick={openNewProductModal}
                      className="bg-[#557670] hover:bg-[#435e59] text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 font-bold tracking-wide transition-all hover:scale-105"
                    >
                      <span className="material-symbols-outlined">add_circle</span>
                      NOVO PRODUTO
                    </button>
                 </div>
                 
                 {loading ? (
                    <div className="text-center py-10">
                      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#557670] mx-auto"></div>
                      <p>Atualizando lista...</p>
                    </div>
                 ) : (
                    <div className="bg-white/50 p-6 rounded-2xl shadow-inner min-h-[500px]">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {kits.map(kit => (
                            <AdminProductCard 
                            key={kit.id} 
                            kit={kit} 
                            onEdit={openEditModal} 
                            onDelete={handleDeleteProduct} 
                            />
                        ))}
                        </div>
                    </div>
                 )}
              </div>
            )}

            {adminTab === 'slides' && (
               <div className="animate-fade-in">
                  <SlideManager slides={slides} onAdd={handleAddSlide} onDelete={handleDeleteSlide} />
               </div>
            )}

            {adminTab === 'orders' && (
              <div className="animate-fade-in bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-2xl font-serif text-[#557670] mb-6 font-bold">Pedidos Recentes</h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full text-left">
                    <thead className="bg-[#f5f7f7] text-gray-600 font-bold uppercase text-xs">
                      <tr>
                        <th className="px-6 py-3">ID</th>
                        <th className="px-6 py-3">Cliente</th>
                        <th className="px-6 py-3">Status</th>
                        <th className="px-6 py-3">Ação</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {orders.map(order => (
                        <tr key={order.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4">#{order.id.slice(-4)}</td>
                          <td className="px-6 py-4 font-bold text-[#283c38]">{order.customerName}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-1 rounded text-xs font-bold ${
                              order.status === OrderStatus.PAID ? 'bg-green-100 text-green-800' : 
                              order.status === OrderStatus.RETURNED ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                            }`}>
                              {order.status}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                             <select 
                               className="bg-white border rounded p-1 text-sm"
                               value={order.status}
                               onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                             >
                               {Object.values(OrderStatus).map(status => (
                                 <option key={status} value={status}>{status}</option>
                               ))}
                             </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
         </div>
         
         <ProductFormModal 
           isOpen={isProductModalOpen}
           onClose={() => setIsProductModalOpen(false)}
           onSave={handleSaveProduct}
           initialData={editingKit}
         />
      </div>
    );
  };

  return (
    <div className="min-h-screen">
      {view === 'HOME' ? <HomeView /> : <AdminView />}
      
      {/* Global Modals */}
      <ImageGalleryModal 
        isOpen={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        images={galleryImages}
      />
    </div>
  );
};

export default App;