
import React from 'react';
import { ElectricalComponent, StockStatus } from './types';

export const INITIAL_INVENTORY: ElectricalComponent[] = [
  {
    id: '1',
    sku: 'SCH-MCB-C16',
    name: 'Schneider MCB 1P 16A Domae',
    category: 'MCB',
    brand: 'Schneider Electric',
    quantity: 450,
    minThreshold: 100,
    location: 'Aisle-01-Shelf-B',
    price: 45000,
    status: StockStatus.IN_STOCK,
    lastUpdated: '2023-10-25 09:00',
    history: [
      { id: 'h1', timestamp: '2023-10-25 09:00', action: 'Stock In', user: 'Operator-01', note: 'Restock rutin bulanan' },
      { id: 'h2', timestamp: '2023-10-10 14:20', action: 'Initial Entry', user: 'System', note: 'Data migration' }
    ]
  },
  {
    id: '2',
    sku: 'PRY-NYY-3X2.5',
    name: 'Prysmian NYY 3x2.5mm Kabel',
    category: 'Cable',
    brand: 'Prysmian',
    quantity: 12,
    minThreshold: 20,
    location: 'Aisle-04-Floor',
    price: 1250000,
    status: StockStatus.LOW_STOCK,
    lastUpdated: '2023-10-24 14:30',
    history: [
      { id: 'h3', timestamp: '2023-10-24 14:30', action: 'Stock Out', user: 'Operator-02', note: 'Project Grand Indonesia' },
      { id: 'h4', timestamp: '2023-09-15 10:00', action: 'Stock In', user: 'Operator-01', note: 'PO #8821' }
    ]
  },
  {
    id: '3',
    sku: 'PHI-LED-12W',
    name: 'Philips LED Bulb 12W Cool Daylight',
    category: 'Lighting',
    brand: 'Philips',
    quantity: 1200,
    minThreshold: 200,
    location: 'Aisle-02-Shelf-A',
    price: 52000,
    status: StockStatus.IN_STOCK,
    lastUpdated: '2023-10-25 10:15',
    history: [
      { id: 'h5', timestamp: '2023-10-25 10:15', action: 'Stock In', user: 'Operator-01', note: 'Batch C-29' }
    ]
  },
  {
    id: '4',
    sku: 'ABB-MCCB-100A',
    name: 'ABB MCCB 3P 100A XT1B',
    category: 'Switchgear',
    brand: 'ABB',
    quantity: 0,
    minThreshold: 5,
    location: 'Aisle-01-Shelf-D',
    price: 2450000,
    status: StockStatus.OUT_OF_STOCK,
    lastUpdated: '2023-10-20 16:45',
    history: [
      { id: 'h6', timestamp: '2023-10-20 16:45', action: 'Stock Out', user: 'Operator-01', note: 'Last unit dispatched' }
    ]
  },
  {
    id: '5',
    sku: 'TRAFO-25KVA-3P',
    name: 'Transformer 25kVA 3-Phase Step Down',
    category: 'Transformer',
    brand: 'Centrado',
    quantity: 3,
    minThreshold: 2,
    location: 'Bulk-Zone-North',
    price: 45000000,
    status: StockStatus.IN_STOCK,
    lastUpdated: '2023-10-15 08:20',
    history: [
      { id: 'h7', timestamp: '2023-10-15 08:20', action: 'Initial Entry', user: 'Admin', note: 'Physical audit verify' }
    ]
  }
];

export const ICONS = {
  Dashboard: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
    </svg>
  ),
  Warehouse: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  ),
  Inventory: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
    </svg>
  ),
  Bot: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  )
};
