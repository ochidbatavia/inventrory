
import React from 'react';
import { ICONS } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: ICONS.Dashboard },
    { id: 'inventory', label: 'Inventaris', icon: ICONS.Inventory },
    { id: 'virtual-warehouse', label: 'Virtual Warehouse', icon: ICONS.Warehouse },
    { id: 'ai-assistant', label: 'AI Logistik', icon: ICONS.Bot },
  ];

  return (
    <div className="flex min-h-screen bg-slate-900 text-slate-100">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-800 border-r border-slate-700 hidden md:flex flex-col">
        <div className="p-6">
          <h1 className="text-xl font-bold text-yellow-400 tracking-wider flex items-center gap-2">
            <span className="bg-yellow-400 text-slate-900 p-1 rounded">DL</span>
            DJAJA LISTRIK
          </h1>
          <p className="text-xs text-slate-400 mt-1 uppercase font-semibold">Logistics Hub</p>
        </div>

        <nav className="flex-1 mt-4 px-3 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                activeTab === item.id 
                ? 'bg-yellow-400 text-slate-900 font-semibold glow-yellow' 
                : 'text-slate-400 hover:bg-slate-700 hover:text-white'
              }`}
            >
              <item.icon />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-700">
          <div className="bg-slate-700/50 p-3 rounded-lg flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center text-slate-900 font-bold">
              OP
            </div>
            <div>
              <p className="text-sm font-medium">Operator-01</p>
              <p className="text-xs text-slate-400">Shift Pagi</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 border-b border-slate-700 flex items-center justify-between px-8 bg-slate-800/50">
          <h2 className="text-lg font-medium capitalize">{activeTab.replace('-', ' ')}</h2>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-slate-700 px-3 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-xs font-medium text-slate-300">System Online</span>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
