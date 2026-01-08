
import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Inventory from './components/Inventory';
import VirtualWarehouse from './components/VirtualWarehouse';
import AIAssistant from './components/AIAssistant';
import { INITIAL_INVENTORY } from './constants';
import { ElectricalComponent, StockStatus, UpdateLog } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [inventory, setInventory] = useState<ElectricalComponent[]>(INITIAL_INVENTORY);

  const calculateStatus = (quantity: number, minThreshold: number): StockStatus => {
    if (quantity === 0) return StockStatus.OUT_OF_STOCK;
    if (quantity <= minThreshold) return StockStatus.LOW_STOCK;
    return StockStatus.IN_STOCK;
  };

  const handleAddProduct = (newProduct: Omit<ElectricalComponent, 'id' | 'status' | 'lastUpdated' | 'history'>) => {
    const now = new Date().toISOString().replace('T', ' ').substr(0, 16);
    const status = calculateStatus(newProduct.quantity, newProduct.minThreshold);

    const product: ElectricalComponent = {
      ...newProduct,
      id: Math.random().toString(36).substr(2, 9),
      status,
      lastUpdated: now,
      history: [
        { 
          id: Math.random().toString(36).substr(2, 5), 
          timestamp: now, 
          action: 'Initial Entry', 
          user: 'Operator-01', 
          note: 'Produk ditambahkan ke sistem' 
        }
      ]
    };

    setInventory(prev => [product, ...prev]);
  };

  const handleUpdateProduct = (id: string, updatedFields: Partial<Omit<ElectricalComponent, 'id' | 'history'>>) => {
    const now = new Date().toISOString().replace('T', ' ').substr(0, 16);
    
    setInventory(prev => prev.map(item => {
      if (item.id === id) {
        const merged = { ...item, ...updatedFields };
        const newStatus = calculateStatus(merged.quantity, merged.minThreshold);
        
        const newLog: UpdateLog = {
          id: Math.random().toString(36).substr(2, 5),
          timestamp: now,
          action: 'Product Edited',
          user: 'Operator-01',
          note: 'Pembaruan detail produk'
        };

        return {
          ...merged,
          status: newStatus,
          lastUpdated: now,
          history: [newLog, ...item.history]
        };
      }
      return item;
    }));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard inventory={inventory} />;
      case 'inventory':
        return (
          <Inventory 
            inventory={inventory} 
            onAddProduct={handleAddProduct} 
            onUpdateProduct={handleUpdateProduct}
          />
        );
      case 'virtual-warehouse':
        return <VirtualWarehouse inventory={inventory} />;
      case 'ai-assistant':
        return <AIAssistant inventory={inventory} />;
      default:
        return <Dashboard inventory={inventory} />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      <div className="max-w-7xl mx-auto">
        {renderContent()}
      </div>
    </Layout>
  );
};

export default App;
