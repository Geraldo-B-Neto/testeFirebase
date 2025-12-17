import { 
  collection, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc 
} from 'firebase/firestore';
import { db } from './firebase';
import { Kit } from '../types';

const COLLECTION_NAME = "products";

// Função auxiliar para converter o formato do banco (CMS) para o formato do App
const mapDocumentToKit = (doc: any): Kit => {
  const data = doc.data();
  
  // Lógica de compatibilidade:
  // Se o banco tem 'images' (array), usa ele. Se não, usa 'main_image' dentro de um array.
  // Se o banco tem 'items' (array), usa ele. Se não, usa 'features'.
  
  let images: string[] = [];
  if (Array.isArray(data.images) && data.images.length > 0) {
    images = data.images;
  } else if (data.main_image) {
    images = [data.main_image];
  }

  let items: string[] = [];
  if (Array.isArray(data.items)) {
    items = data.items;
  } else if (Array.isArray(data.features)) {
    items = data.features;
  }

  return {
    id: doc.id,
    name: data.name || 'Sem Nome',
    description: data.description || '',
    active: data.active !== undefined ? data.active : true,
    tags: Array.isArray(data.tags) ? data.tags : [],
    images: images,
    items: items,
    // Mantemos compatibilidade caso você precise de rating ou outros campos no futuro
    ...data 
  } as Kit;
};

export const ProductService = {
  // Buscar todos os produtos
  async getAll(): Promise<Kit[]> {
    try {
      const querySnapshot = await getDocs(collection(db, COLLECTION_NAME));
      return querySnapshot.docs.map(mapDocumentToKit);
    } catch (error) {
      console.error("Erro ao buscar produtos:", error);
      throw error;
    }
  },

  // Adicionar novo produto
  async add(kit: Kit): Promise<string> {
    try {
      // Prepara o objeto para salvar.
      // Salvamos tanto 'images' quanto 'main_image' para compatibilidade com seu CMS antigo.
      const docData = {
        name: kit.name,
        description: kit.description,
        active: kit.active,
        tags: kit.tags,
        items: kit.items,      // Formato App React
        features: kit.items,   // Formato CMS (Cópia)
        images: kit.images,    // Formato App React
        main_image: kit.images.length > 0 ? kit.images[0] : '', // Formato CMS
        rating: 5 // Valor padrão
      };

      const docRef = await addDoc(collection(db, COLLECTION_NAME), docData);
      return docRef.id;
    } catch (error) {
      console.error("Erro ao adicionar produto:", error);
      throw error;
    }
  },

  // Atualizar produto
  async update(kit: Kit): Promise<void> {
    try {
      const docRef = doc(db, COLLECTION_NAME, kit.id);
      
      const docData = {
        name: kit.name,
        description: kit.description,
        active: kit.active,
        tags: kit.tags,
        items: kit.items,
        features: kit.items,
        images: kit.images,
        main_image: kit.images.length > 0 ? kit.images[0] : ''
      };

      await updateDoc(docRef, docData);
    } catch (error) {
      console.error("Erro ao atualizar produto:", error);
      throw error;
    }
  },

  // Deletar produto
  async delete(id: string): Promise<void> {
    try {
      await deleteDoc(doc(db, COLLECTION_NAME, id));
    } catch (error) {
      console.error("Erro ao excluir produto:", error);
      throw error;
    }
  }
};