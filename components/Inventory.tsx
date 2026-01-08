
import React, { useState, useEffect } from 'react';
import { ElectricalComponent, StockStatus } from '../types';

interface InventoryProps {
  inventory: ElectricalComponent[];
  onAddProduct: (product: Omit<ElectricalComponent, 'id' | 'status' | 'lastUpdated' | 'history'>) => void;
  onUpdateProduct: (id: string, product: Partial<Omit<ElectricalComponent, 'id' | 'history'>>) => void;
}

const Inventory: React.FC<InventoryProps> = ({ inventory, onAddProduct, onUpdateProduct }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ElectricalComponent | null>(null);
  const [editingProduct, setEditingProduct] = useState<ElectricalComponent | null>(null);
  
  // Form State for Add/Edit
  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    category: 'MCB' as ElectricalComponent['category'],
    brand: '',
    quantity: 0,
    minThreshold: 10,
    location: '',
    price: 0
  });

  // Effect to populate edit form when editingProduct changes
  useEffect(() => {
    if (editingProduct) {
      setFormData({
        name: editingProduct.name,
        sku: editingProduct.sku,
        category: editingProduct.category,
        brand: editingProduct.brand,
        quantity: editingProduct.quantity,
        minThreshold: editingProduct.minThreshold,
        location: editingProduct.location,
        price: editingProduct.price
      });
    }
  }, [editingProduct]);

  const filtered = inventory.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusStyle = (status: StockStatus) => {
    switch (status) {
      case StockStatus.IN_STOCK: return 'bg-green-500/10 text-green-500 border-green-500/20';
      case StockStatus.LOW_STOCK: return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      case StockStatus.OUT_OF_STOCK: return 'bg-red-500/10 text-red-500 border-red-500/20';
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      sku: '',
      category: 'MCB',
      brand: '',
      quantity: 0,
      minThreshold: 10,
      location: '',
      price: 0
    });
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddProduct(formData);
    setIsAddModalOpen(false);
    resetForm();
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      onUpdateProduct(editingProduct.id, formData);
      setIsEditModalOpen(false);
      setEditingProduct(null);
      resetForm();
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);
  };

  const openEditModalFromDetail = () => {
    if (selectedProduct) {
      setEditingProduct(selectedProduct);
      setIsEditModalOpen(true);
      setSelectedProduct(null); // Close detail view
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <input
            type="text"
            placeholder="Cari SKU atau Nama Produk..."
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 pl-11 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all text-slate-100"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <svg className="absolute left-4 top-3.5 w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <button 
          onClick={() => { resetForm(); setIsAddModalOpen(true); }}
          className="bg-yellow-400 text-slate-900 px-6 py-3 rounded-xl font-bold hover:bg-yellow-300 transition-all flex items-center gap-2 shadow-lg shadow-yellow-400/20"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Tambah Produk Baru
        </button>
      </div>

      <div className="glass-panel rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-800/50 border-b border-slate-700">
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-400">Produk & SKU</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-400">Kategori</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-400">Kuantitas</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-400">Lokasi</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-400">Status</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-400">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {filtered.map((item) => (
                <tr 
                  key={item.id} 
                  className="hover:bg-slate-800/30 transition-colors cursor-pointer group"
                  onClick={() => setSelectedProduct(item)}
                >
                  <td className="px-6 py-4">
                    <p className="font-medium text-slate-100 group-hover:text-yellow-400 transition-colors">{item.name}</p>
                    <p className="text-xs text-slate-500 font-mono">{item.sku}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 rounded bg-slate-700 text-xs text-slate-300">
                      {item.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-semibold text-slate-100">{item.quantity} Unit</p>
                    <p className="text-[10px] text-slate-500">Min: {item.minThreshold}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-300">{item.location}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold border ${getStatusStyle(item.status)}`}>
                      {item.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4" onClick={(e) => e.stopPropagation()}>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => { setEditingProduct(item); setIsEditModalOpen(true); }}
                        className="p-2 hover:bg-slate-700 rounded transition-all group/btn"
                        title="Edit Produk"
                      >
                        <svg className="w-4 h-4 text-slate-400 group-hover/btn:text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                      </button>
                      <button 
                        onClick={() => setSelectedProduct(item)}
                        className="p-2 hover:bg-slate-700 rounded transition-all group/btn"
                        title="Lihat Detail"
                      >
                        <svg className="w-4 h-4 text-slate-400 group-hover/btn:text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-md" onClick={() => setSelectedProduct(null)}></div>
          <div className="relative bg-slate-800 border border-slate-700 rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl animate-fadeIn flex flex-col md:flex-row">
            {/* Left side: General Info */}
            <div className="w-full md:w-2/5 p-8 border-b md:border-b-0 md:border-r border-slate-700 overflow-y-auto bg-slate-800/50">
              <button onClick={() => setSelectedProduct(null)} className="mb-6 text-slate-400 hover:text-white flex items-center gap-2 text-sm">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                Kembali
              </button>
              
              <div className={`w-fit px-3 py-1 rounded-full text-[10px] font-bold border mb-4 ${getStatusStyle(selectedProduct.status)}`}>
                {selectedProduct.status.replace('_', ' ')}
              </div>
              
              <h2 className="text-2xl font-bold text-white mb-2 leading-tight">{selectedProduct.name}</h2>
              <p className="text-slate-500 font-mono text-sm mb-6">{selectedProduct.sku}</p>
              
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-1">Kategori</p>
                    <p className="text-slate-200">{selectedProduct.category}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-1">Brand</p>
                    <p className="text-slate-200">{selectedProduct.brand}</p>
                  </div>
                </div>
                
                <div className="p-4 bg-slate-900/50 rounded-2xl border border-slate-700">
                  <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-2">Inventory Data</p>
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-3xl font-bold text-yellow-400">{selectedProduct.quantity}</p>
                      <p className="text-xs text-slate-500">Unit Tersedia</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-slate-300">{selectedProduct.location}</p>
                      <p className="text-[10px] text-slate-500">Lokasi Gudang</p>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-1">Harga Satuan</p>
                    <p className="text-lg font-bold text-white">{formatCurrency(selectedProduct.price)}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-1">Stock Threshold</p>
                    <p className="text-slate-200">{selectedProduct.minThreshold} Units</p>
                  </div>
                </div>
                
                <div className="pt-4 flex gap-2">
                  <button 
                    onClick={openEditModalFromDetail}
                    className="flex-1 bg-yellow-400 text-slate-900 font-bold py-2.5 rounded-xl hover:bg-yellow-300 transition-all text-sm"
                  >
                    Edit Data
                  </button>
                  <button className="p-2.5 bg-slate-700 text-white rounded-xl hover:bg-slate-600 transition-all">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Right side: History/Logs */}
            <div className="flex-1 p-8 overflow-y-auto bg-slate-900/20">
              <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                Riwayat Pembaruan
              </h3>
              
              <div className="relative border-l-2 border-slate-700 ml-3 space-y-8">
                {selectedProduct.history.map((log) => (
                  <div key={log.id} className="relative pl-8">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-800 border-2 border-yellow-400"></div>
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-yellow-400 uppercase">{log.action}</span>
                        <span className="text-[10px] text-slate-500">{log.timestamp}</span>
                      </div>
                      <p className="text-sm text-slate-300 mb-1">{log.note}</p>
                      <p className="text-[10px] text-slate-500 italic">Oleh: {log.user}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              {selectedProduct.history.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-slate-500 text-sm">Belum ada riwayat pembaruan.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Product Modal */}
      {(isAddModalOpen || isEditModalOpen) && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={() => { setIsAddModalOpen(false); setIsEditModalOpen(false); setEditingProduct(null); }}></div>
          <div className="relative bg-slate-800 border border-slate-700 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl animate-fadeIn">
            <div className="p-6 border-b border-slate-700 flex items-center justify-between bg-slate-800/50">
              <h3 className="text-xl font-bold text-yellow-400">
                {isEditModalOpen ? 'Edit Produk' : 'Tambah Produk Baru'}
              </h3>
              <button 
                onClick={() => { setIsAddModalOpen(false); setIsEditModalOpen(false); setEditingProduct(null); }} 
                className="text-slate-400 hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            
            <form onSubmit={isEditModalOpen ? handleEditSubmit : handleAddSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-400 uppercase">Nama Produk</label>
                  <input 
                    required 
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-yellow-400 outline-none text-slate-100"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-400 uppercase">SKU</label>
                  <input 
                    required 
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-yellow-400 outline-none font-mono text-slate-100"
                    value={formData.sku}
                    onChange={e => setFormData({...formData, sku: e.target.value})}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-400 uppercase">Kategori</label>
                  <select 
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-yellow-400 outline-none text-slate-100"
                    value={formData.category}
                    onChange={e => setFormData({...formData, category: e.target.value as any})}
                  >
                    <option value="MCB">MCB</option>
                    <option value="Cable">Cable</option>
                    <option value="Lighting">Lighting</option>
                    <option value="Switchgear">Switchgear</option>
                    <option value="Transformer">Transformer</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-400 uppercase">Brand</label>
                  <input 
                    required 
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-yellow-400 outline-none text-slate-100"
                    value={formData.brand}
                    onChange={e => setFormData({...formData, brand: e.target.value})}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-400 uppercase">Kuantitas</label>
                  <input 
                    type="number" 
                    required 
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-yellow-400 outline-none text-slate-100"
                    value={formData.quantity}
                    onChange={e => setFormData({...formData, quantity: parseInt(e.target.value) || 0})}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-400 uppercase">Batas Stok Minimum</label>
                  <input 
                    type="number" 
                    required 
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-yellow-400 outline-none text-slate-100"
                    value={formData.minThreshold}
                    onChange={e => setFormData({...formData, minThreshold: parseInt(e.target.value) || 0})}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-400 uppercase">Lokasi Rak/Zona</label>
                  <input 
                    required 
                    placeholder="Contoh: Aisle-01-Shelf-A"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-yellow-400 outline-none text-slate-100"
                    value={formData.location}
                    onChange={e => setFormData({...formData, location: e.target.value})}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-400 uppercase">Harga Per Unit (Rp)</label>
                  <input 
                    type="number" 
                    required 
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-yellow-400 outline-none text-slate-100"
                    value={formData.price}
                    onChange={e => setFormData({...formData, price: parseInt(e.target.value) || 0})}
                  />
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button 
                  type="button"
                  onClick={() => { setIsAddModalOpen(false); setIsEditModalOpen(false); setEditingProduct(null); }}
                  className="flex-1 bg-slate-700 text-white font-bold py-3 rounded-xl hover:bg-slate-600 transition-all"
                >
                  Batal
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-yellow-400 text-slate-900 font-bold py-3 rounded-xl hover:bg-yellow-300 transition-all shadow-lg shadow-yellow-400/10"
                >
                  {isEditModalOpen ? 'Simpan Perubahan' : 'Simpan Produk'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventory;
