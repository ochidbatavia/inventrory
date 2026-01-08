
export enum StockStatus {
  IN_STOCK = 'IN_STOCK',
  LOW_STOCK = 'LOW_STOCK',
  OUT_OF_STOCK = 'OUT_OF_STOCK'
}

export interface UpdateLog {
  id: string;
  timestamp: string;
  action: string;
  user: string;
  note?: string;
}

export interface ElectricalComponent {
  id: string;
  sku: string;
  name: string;
  category: 'MCB' | 'Cable' | 'Lighting' | 'Transformer' | 'Switchgear';
  brand: string;
  quantity: number;
  minThreshold: number;
  location: string;
  price: number;
  status: StockStatus;
  lastUpdated: string;
  history: UpdateLog[];
}

export interface LogisticsUpdate {
  id: string;
  timestamp: string;
  message: string;
  type: 'info' | 'warning' | 'success';
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
