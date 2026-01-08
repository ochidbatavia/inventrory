
import React from 'react';
import { ElectricalComponent } from '../types';

interface VirtualWarehouseProps {
  inventory: ElectricalComponent[];
}

const VirtualWarehouse: React.FC<VirtualWarehouseProps> = ({ inventory }) => {
  // Group by aisle
  const aisles = ['Aisle-01', 'Aisle-02', 'Aisle-03', 'Aisle-04', 'Bulk-Zone'];

  return (
    <div className="space-y-8 h-full flex flex-col">
      <div className="bg-slate-800 p-4 rounded-xl flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-yellow-400 rounded"></div>
            <span className="text-xs text-slate-300">Fast Moving</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-400 rounded"></div>
            <span className="text-xs text-slate-300">Sensitive</span>
          </div>
        </div>
        <p className="text-sm text-slate-400 italic">Klik area untuk detail shelf</p>
      </div>

      <div className="flex-1 overflow-x-auto pb-4">
        <div className="flex gap-8 min-w-max p-4">
          {aisles.map(aisle => (
            <div key={aisle} className="flex flex-col gap-4">
              <h4 className="text-center font-bold text-yellow-400 bg-slate-800/80 py-2 rounded-t-lg border-b border-yellow-400/30">{aisle}</h4>
              <div className="grid grid-rows-4 grid-cols-2 gap-3 w-48 h-[500px] bg-slate-800/30 p-3 rounded-b-lg border border-slate-700">
                {Array.from({ length: 8 }).map((_, i) => {
                  const shelfId = `${aisle}-Shelf-${String.fromCharCode(65 + i)}`;
                  const itemInShelf = inventory.find(item => item.location.includes(shelfId) || item.location.includes(aisle));
                  
                  return (
                    <div 
                      key={i} 
                      className={`relative rounded-md border border-slate-600 flex items-center justify-center cursor-pointer transition-all group ${
                        itemInShelf ? 'bg-slate-700 hover:bg-yellow-400/20 hover:border-yellow-400' : 'bg-slate-800/50'
                      }`}
                    >
                      <span className="text-[10px] text-slate-500 group-hover:text-slate-200">{String.fromCharCode(65 + i)}</span>
                      {itemInShelf && (
                        <div className="absolute inset-1 border border-yellow-400/20 rounded pointer-events-none"></div>
                      )}
                      {/* Tooltip on hover */}
                      <div className="absolute opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 border border-slate-700 p-2 rounded shadow-2xl text-[10px] z-20 w-32 left-full ml-2 pointer-events-none">
                         {itemInShelf ? (
                           <>
                             <p className="font-bold text-yellow-400">{itemInShelf.name}</p>
                             <p>Stock: {itemInShelf.quantity}</p>
                           </>
                         ) : 'Empty Slot'}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="bg-yellow-400/10 border border-yellow-400/20 p-6 rounded-2xl">
        <h3 className="text-lg font-bold text-yellow-400 mb-2 flex items-center gap-2">
           <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
           Smart Optimization
        </h3>
        <p className="text-slate-300 text-sm">
           Sistem merekomendasikan pemindahan <strong>Schneider MCB</strong> ke <strong>Aisle-01 Shelf-A</strong> untuk meminimalkan waktu pengambilan (Picking Time) berdasarkan tren pesanan minggu ini.
        </p>
      </div>
    </div>
  );
};

export default VirtualWarehouse;
