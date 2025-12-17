export enum OrderStatus {
  PENDING = 'Pendente',
  PAID = 'Pago',
  PICKED_UP = 'Retirado',
  RETURNED = 'Devolvido',
  CLOSED_WITH_DAMAGE = 'Fechado com Avarias',
  COMPLETED = 'Concluído'
}

export interface Kit {
  id: string;
  name: string;
  description: string;
  // Price removed as requested
  images: string[];
  active: boolean;
  items: string[];
  tags: ('novidade' | 'promocao' | 'mais_vendido' | 'comum')[];
}

export interface Slide {
  id: string;
  title?: string;
  main_image: string;
}

export interface DamageReport {
  id: string;
  orderId: string;
  date: string;
  description: string;
  cost: number;
  photoUrl?: string;
}

export interface Order {
  id: string;
  kitId: string;
  customerName: string;
  customerEmail: string;
  rentalDate: string;
  returnDate: string;
  totalValue: number;
  status: OrderStatus;
  acceptedLogistics: boolean;
  acceptedContract: boolean;
  damageReport?: DamageReport;
}

export type ViewState = 'HOME' | 'ADMIN_ORDERS';