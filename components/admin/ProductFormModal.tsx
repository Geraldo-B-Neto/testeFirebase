import React, { useState, useEffect } from 'react';
import { Kit } from '../../types';
import { ProductCard } from '../ProductCard';

interface ProductFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (kit: Kit) => void;
  initialData?: Kit | null;
}

const INITIAL_KIT_STATE: Kit = {
  id: '',
  name: '',
  description: '',
  images: [], 
  active: true,
  items: [],
  tags: []
};

export const ProductFormModal: React.FC<ProductFormModalProps> = ({ isOpen, onClose, onSave, initialData }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Kit>(INITIAL_KIT_STATE);
  const [isProcessingImages, setIsProcessingImages] = useState(false);

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setFormData(initialData);
      } else {
        setFormData({ ...INITIAL_KIT_STATE, id: `kit_${Date.now()}` });
      }
      setStep(1);
    }
  }, [isOpen, initialData]);

  const handleChange = (field: keyof Kit, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleTagToggle = (tag: 'novidade' | 'promocao' | 'mais_vendido' | 'comum') => {
    const currentTags = [...formData.tags];
    if (currentTags.includes(tag)) {
      setFormData(prev => ({ ...prev, tags: currentTags.filter(t => t !== tag) }));
    } else {
      setFormData(prev => ({ ...prev, tags: [...currentTags, tag] }));
    }
  };

  // ---------------------------------------------------------
  // LÓGICA DE COMPRESSÃO E CONVERSÃO PARA BASE64
  // ---------------------------------------------------------
  
  const processImageToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target?.result as string;
        
        img.onload = () => {
          // Cria um canvas para redimensionar
          const canvas = document.createElement('canvas');
          const MAX_WIDTH = 800; // Limita largura para não estourar o banco
          const MAX_HEIGHT = 800;
          let width = img.width;
          let height = img.height;

          // Calcula novas dimensões mantendo proporção
          if (width > height) {
            if (width > MAX_WIDTH) {
              height *= MAX_WIDTH / width;
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width *= MAX_HEIGHT / height;
              height = MAX_HEIGHT;
            }
          }

          canvas.width = width;
          canvas.height = height;

          const ctx = canvas.getContext('2d');
          if (!ctx) {
            reject(new Error("Erro ao criar contexto do canvas"));
            return;
          }

          ctx.drawImage(img, 0, 0, width, height);

          // Converte para JPEG com qualidade 0.7 (reduz drasticamente o tamanho da string)
          const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
          resolve(dataUrl);
        };

        img.onerror = (err) => reject(err);
      };

      reader.onerror = (err) => reject(err);
    });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setIsProcessingImages(true);
      const newImagesUrls: string[] = [];
      
      try {
        for (let i = 0; i < e.target.files.length; i++) {
          const file = e.target.files[i];
          // Processa localmente para string base64 comprimida
          const base64String = await processImageToBase64(file);
          newImagesUrls.push(base64String);
        }
        
        setFormData(prev => ({
          ...prev,
          images: [...prev.images, ...newImagesUrls]
        }));

      } catch (error) {
        console.error("Erro ao processar imagem:", error);
        alert("Erro ao processar imagem. Tente uma imagem menor.");
      } finally {
        setIsProcessingImages(false);
        e.target.value = '';
      }
    }
  };

  const handleRemoveImage = (e: React.MouseEvent, indexToRemove: number) => {
    e.preventDefault();
    e.stopPropagation();
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, index) => index !== indexToRemove)
    }));
  };

  const handlePasteImage = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text.startsWith('http') || text.startsWith('data:image')) {
        setFormData(prev => ({
           ...prev,
           images: [...prev.images, text]
        }));
      } else {
        alert("A área de transferência não contém uma URL válida.");
      }
    } catch (err) {
      // Ignorar erro silencioso de permissão
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-[#d6dcd6] w-full max-w-6xl h-[90vh] rounded-2xl shadow-2xl flex overflow-hidden border border-white/20">
        
        {/* Left Side: Form */}
        <div className="w-full md:w-1/2 flex flex-col p-8 bg-[#f5f7f7] overflow-y-auto">
          <div className="mb-6 flex justify-between items-center">
            <h2 className="text-3xl font-serif text-[#557670] font-bold">
              {initialData ? 'Editar Produto' : 'Novo Produto'}
            </h2>
            <div className="flex gap-2">
               {[1, 2, 3].map(s => (
                 <div key={s} className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${step === s ? 'bg-[#557670] text-white' : 'bg-gray-200 text-gray-500'}`}>
                   {s}
                 </div>
               ))}
            </div>
          </div>

          <div className="flex-grow">
            {step === 1 && (
              <div className="space-y-4 animate-fadeIn">
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-bold text-[#557670]">Nome do Produto</label>
                  <input 
                    type="text" 
                    value={formData.name} 
                    onChange={e => handleChange('name', e.target.value)}
                    className="p-3 rounded bg-white border border-gray-300 focus:border-[#557670] outline-none"
                    placeholder="Ex: Kit Luxo Realeza"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-bold text-[#557670]">Descrição</label>
                  <textarea 
                    value={formData.description} 
                    onChange={e => handleChange('description', e.target.value)}
                    className="p-3 rounded bg-white border border-gray-300 focus:border-[#557670] outline-none h-32 resize-none"
                    placeholder="Descreva o kit..."
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6 animate-fadeIn">
                 <div className="flex flex-col gap-1">
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-sm font-bold text-[#557670]">Galeria de Imagens</label>
                    <button 
                      onClick={handlePasteImage}
                      className="text-xs text-[#557670] hover:underline flex items-center gap-1"
                      title="Cole uma URL da internet"
                    >
                      <span className="material-symbols-outlined text-sm">content_paste</span> Colar URL
                    </button>
                  </div>
                  
                  <div className="border-2 border-dashed border-[#557670]/40 rounded-lg p-6 text-center hover:bg-[#557670]/5 transition-colors cursor-pointer relative bg-white">
                    <input 
                      type="file" 
                      multiple 
                      accept="image/*"
                      onChange={handleFileUpload}
                      disabled={isProcessingImages}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
                    />
                    {isProcessingImages ? (
                       <div className="flex flex-col items-center gap-2 text-[#557670]">
                          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#557670]"></div>
                          <span className="font-bold">Comprimindo imagem...</span>
                       </div>
                    ) : (
                       <div className="flex flex-col items-center gap-2 text-[#557670]">
                         <span className="material-symbols-outlined text-4xl">cloud_upload</span>
                         <span className="font-bold">Clique para adicionar fotos</span>
                         <span className="text-xs text-gray-400">As imagens serão salvas no banco (Max 800px)</span>
                       </div>
                    )}
                  </div>

                  {/* Image Preview Grid */}
                  {formData.images.length > 0 && (
                    <div className="grid grid-cols-3 gap-2 mt-2">
                      {formData.images.map((img, idx) => (
                        <div key={idx} className="relative aspect-square group rounded-md overflow-hidden border border-gray-200 bg-white">
                           <img src={img} alt={`Preview ${idx}`} className="w-full h-full object-cover" />
                           <button 
                             type="button"
                             onClick={(e) => handleRemoveImage(e, idx)}
                             className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer z-10"
                             title="Remover imagem"
                           >
                             <span className="material-symbols-outlined text-xs block">close</span>
                           </button>
                           {idx === 0 && (
                             <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-[10px] text-center py-1">
                               Capa
                             </div>
                           )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="border p-4 rounded bg-white">
                  <label className="text-sm font-bold text-[#557670] mb-2 block">Tags / Categorias</label>
                  <div className="flex flex-wrap gap-3">
                    {['novidade', 'promocao', 'mais_vendido'].map((tag) => (
                      <label key={tag} className="flex items-center gap-2 cursor-pointer select-none">
                        <input 
                          type="checkbox" 
                          checked={formData.tags.includes(tag as any)}
                          onChange={() => handleTagToggle(tag as any)}
                          className="accent-[#557670] w-5 h-5"
                        />
                        <span className="capitalize">{tag.replace('_', ' ')}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-sm font-bold text-[#557670]">Itens (separados por vírgula)</label>
                  <input 
                    type="text" 
                    value={formData.items.join(', ')} 
                    onChange={e => handleChange('items', e.target.value.split(',').map(s => s.trim()))}
                    className="p-3 rounded bg-white border border-gray-300 focus:border-[#557670] outline-none"
                    placeholder="Ex: 2 Vasos, 1 Boleira, Painel"
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="animate-fadeIn flex flex-col items-center justify-center h-full text-center space-y-4">
                 <span className="material-symbols-outlined text-6xl text-[#557670]">check_circle</span>
                 <h3 className="text-2xl font-serif text-[#283c38]">Tudo pronto!</h3>
                 <p className="text-gray-600">Verifique a prévia ao lado. Se tudo estiver correto, clique em Salvar para publicar o produto.</p>
                 {formData.images.length === 0 && (
                   <p className="text-red-500 text-sm font-bold bg-red-100 px-3 py-1 rounded">Atenção: Este produto não possui imagens.</p>
                 )}
              </div>
            )}
          </div>

          <div className="flex justify-between mt-8 pt-4 border-t border-gray-200">
            {step === 1 ? (
              <button onClick={onClose} className="px-6 py-2 rounded text-gray-500 hover:text-red-500 font-bold">Cancelar</button>
            ) : (
              <button onClick={() => setStep(s => s - 1)} className="px-6 py-2 rounded text-[#557670] font-bold border border-[#557670] hover:bg-[#557670]/10">Voltar</button>
            )}

            {step < 3 ? (
              <button onClick={() => setStep(s => s + 1)} className="px-8 py-2 rounded bg-[#557670] text-white font-bold hover:bg-[#435e59] shadow-lg">Próximo</button>
            ) : (
              <button onClick={() => onSave(formData)} className="px-8 py-2 rounded bg-[#bf5454] text-white font-bold hover:bg-[#a14040] shadow-lg transform hover:scale-105 transition-all">SALVAR PRODUTO</button>
            )}
          </div>
        </div>

        {/* Right Side: Live Preview */}
        <div className="hidden md:flex w-1/2 bg-[#d6dcd6] items-center justify-center relative p-8">
           <div className="absolute top-4 left-4 bg-black/10 px-3 py-1 rounded-full text-sm font-bold text-[#557670] flex items-center gap-2">
             <span className="material-symbols-outlined text-lg">visibility</span>
             Pré-visualização Ao Vivo
           </div>
           
           <div className="w-[350px] transform transition-all duration-500">
             <ProductCard 
                kit={{
                  ...formData,
                  // Fallback image for preview if user hasn't uploaded any yet
                  images: formData.images.length > 0 ? formData.images : ['https://via.placeholder.com/800x600?text=Sem+Imagem']
                }} 
                onOpenGallery={() => {}} 
             />
           </div>
        </div>
      </div>
    </div>
  );
};