import { Kit, Order, OrderStatus, Slide } from '../types';

export const INITIAL_SLIDES: Slide[] = [
  {
    id: 's1',
    title: 'Decoração dos Sonhos',
    main_image: 'https://picsum.photos/id/1059/800/400'
  },
  {
    id: 's2',
    title: 'Festas Inesquecíveis',
    main_image: 'https://picsum.photos/id/1060/800/400'
  },
  {
    id: 's3',
    title: 'Faça Você Mesmo',
    main_image: 'https://picsum.photos/id/1062/800/400'
  }
];

export const INITIAL_KITS: Kit[] = [
  {
    id: '1',
    name: 'Kit Luxo Realeza Dourada',
    description: 'Um kit sofisticado para batizados e aniversários de 1 ano. Inclui peças em porcelana e metal dourado.',
    active: true,
    images: ['https://picsum.photos/id/102/800/600', 'https://picsum.photos/id/103/800/600'],
    items: ['2 Vasos Dourados', '1 Boleira Alta', '2 Bandejas Espelhadas', '1 Painel Redondo'],
    tags: ['mais_vendido']
  },
  {
    id: '2',
    name: 'Kit Tropical Flamingo',
    description: 'Vibrante e divertido, perfeito para festas de verão e pool parties.',
    active: true,
    images: ['https://picsum.photos/id/104/800/600', 'https://picsum.photos/id/106/800/600'],
    items: ['2 Flamingos de Cerâmica', '1 Boleira Rosa', '2 Bandejas Verde Folha', '1 Painel de Folhagens'],
    tags: ['promocao']
  },
  {
    id: '3',
    name: 'Kit Minimalista Boho',
    description: 'Tendência atual com tons terrosos e flores secas.',
    active: true,
    images: ['https://picsum.photos/id/108/800/600', 'https://picsum.photos/id/110/800/600'],
    items: ['3 Cilindros de Madeira', '2 Vasos de Barro', 'Arranjos de Capim dos Pampas'],
    tags: ['novidade']
  },
  {
    id: '4',
    name: 'Kit Pequeno Príncipe',
    description: 'Clássico e atemporal. Decorado com estrelas e a rosa.',
    active: true,
    images: ['https://picsum.photos/id/111/800/600', 'https://picsum.photos/id/112/800/600'],
    items: ['1 Boneco Príncipe', '1 Raposa', 'Estrelas de Led'],
    tags: ['novidade']
  },
  {
    id: '5',
    name: 'Kit Jardim Encantado',
    description: 'Muitas flores, borboletas e tons pastéis para um chá de bebê inesquecível.',
    active: true,
    images: ['https://picsum.photos/id/113/800/600', 'https://picsum.photos/id/114/800/600'],
    items: ['Gaiolas decorativas', 'Vasos Florais', 'Boleira Branca'],
    tags: ['mais_vendido', 'promocao']
  },
  {
    id: '6',
    name: 'Kit Safári Baby',
    description: 'Uma aventura fofa na selva. Tons de verde e laranja com pelúcias realistas.',
    active: true,
    images: ['https://picsum.photos/id/164/800/600'],
    items: ['Pelúcias de Animais', 'Painel Folhagem', 'Boleira Tronco'],
    tags: ['novidade']
  },
  {
    id: '7',
    name: 'Kit Sereia Fundo do Mar',
    description: 'Magia do oceano com conchas, caudas de sereia e pérolas.',
    active: true,
    images: ['https://picsum.photos/id/175/800/600'],
    items: ['Conchas decorativas', 'Painel Azul', 'Boleira Pérola'],
    tags: ['promocao']
  },
  {
    id: '8',
    name: 'Kit Astronauta Espacial',
    description: 'Para viajar nas estrelas. Foguetes, planetas e muita imaginação.',
    active: true,
    images: ['https://picsum.photos/id/238/800/600'],
    items: ['Capacete Decorativo', 'Painel Galáxia', 'Luzes LED'],
    tags: ['novidade']
  },
  {
    id: '9',
    name: 'Kit Dinossauros Park',
    description: 'O preferido dos meninos. Pegadas, dinos de borracha e folhagens.',
    active: true,
    images: ['https://picsum.photos/id/239/800/600'],
    items: ['3 Dinossauros', 'Ovos Decorativos', 'Boleira Verde'],
    tags: ['promocao']
  },
  {
    id: '10',
    name: 'Kit Bosque das Raposas',
    description: 'Tema lúdico e aconchegante para festas de outono ou inverno.',
    active: true,
    images: ['https://picsum.photos/id/250/800/600'],
    items: ['Raposas de Feltro', 'Cogumelos', 'Cestos de Vime'],
    tags: ['novidade', 'promocao']
  },
  {
    id: '11',
    name: 'Kit Circo Vintage',
    description: 'O espetáculo vai começar! Cores primárias e elementos nostálgicos.',
    active: true,
    images: ['https://picsum.photos/id/191/800/600'],
    items: ['Picadeiro MDF', 'Cartola Mágica', 'Tambores'],
    tags: ['novidade']
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord_123',
    kitId: '1',
    customerName: 'Maria Silva',
    customerEmail: 'maria@example.com',
    rentalDate: '2023-11-20',
    returnDate: '2023-11-22',
    totalValue: 250.00,
    status: OrderStatus.RETURNED,
    acceptedLogistics: true,
    acceptedContract: true
  }
];

export const loadKits = (): Kit[] => {
  const stored = localStorage.getItem('pm_kits');
  return stored ? JSON.parse(stored) : INITIAL_KITS;
};

export const saveKits = (kits: Kit[]) => {
  localStorage.setItem('pm_kits', JSON.stringify(kits));
};

export const loadOrders = (): Order[] => {
  const stored = localStorage.getItem('pm_orders');
  return stored ? JSON.parse(stored) : INITIAL_ORDERS;
};

export const saveOrders = (orders: Order[]) => {
  localStorage.setItem('pm_orders', JSON.stringify(orders));
};