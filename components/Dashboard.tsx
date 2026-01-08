
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { ElectricalComponent, StockStatus } from '../types';

interface DashboardProps {
  inventory: ElectricalComponent[];
}

const Dashboard: React.FC<DashboardProps> = ({ inventory }) => {
  const stats = [
    { label: 'Total SKU', value: inventory.length, color: 'text-blue-400' },
    { label: 'Total Stok Unit', value: inventory.reduce((acc, curr) => acc + curr.quantity, 0), color: 'text-green-400' },
    { label: 'Peringatan Stok Rendah', value: inventory.filter(i => i.status === StockStatus.LOW_STOCK).length, color: 'text-yellow-400' },
    { label: 'Stok Habis', value: inventory.filter(i => i.status === StockStatus.OUT_OF_STOCK).length, color: 'text-red-400' },
  ];

  const categoryData = [
    { name: 'MCB', value: inventory.filter(i => i.category === 'MCB').length },
    { name: 'Cable', value: inventory.filter(i => i.category === 'Cable').length },
    { name: 'Lighting', value: inventory.filter(i => i.category === 'Lighting').length },
    { name: 'Switchgear', value: inventory.filter(i => i.category === 'Switchgear').length },
    { name: 'Transformer', value: inventory.filter(i => i.category === 'Transformer').length },
  ];

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Stat Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="glass-panel p-6 rounded-2xl">
            <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
            <p className={`text-3xl font-bold mt-2 ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Category Distribution */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col h-[400px]">
          <h3 className="text-lg font-semibold mb-6">Distribusi Kategori Produk</h3>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Bar dataKey="value" fill="#3b82f6">
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Inventory Health */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col h-[400px]">
          <h3 className="text-lg font-semibold mb-6">Kesehatan Inventaris (Status)</h3>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: 'In Stock', value: inventory.filter(i => i.status === StockStatus.IN_STOCK).length },
                    { name: 'Low Stock', value: inventory.filter(i => i.status === StockStatus.LOW_STOCK).length },
                    { name: 'Out of Stock', value: inventory.filter(i => i.status === StockStatus.OUT_OF_STOCK).length },
                  ]}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  <Cell fill="#10b981" />
                  <Cell fill="#f59e0b" />
                  <Cell fill="#ef4444" />
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-6 text-sm text-slate-400">
             <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-green-500"></div> In Stock</span>
             <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-yellow-500"></div> Low Stock</span>
             <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-red-500"></div> Out of Stock</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
