import React from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Pesantren from './components/Pesantren';
import Keuangan from './components/Keuangan';
import Operasional from './components/Operasional';
import { 
  Bell, 
  Search, 
  Settings, 
  HelpCircle,
  ChevronDown
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = React.useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'pesantren':
        return <Pesantren />;
      case 'keuangan':
        return <Keuangan />;
      case 'operasional':
        return <Operasional />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center">
              <Settings className="w-10 h-10 text-slate-300 animate-spin-slow" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">Modul Sedang Dikembangkan</h3>
              <p className="text-slate-500 max-w-xs mx-auto">Fitur ini akan segera hadir dalam update sistem Smart Cendekia berikutnya.</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="md:ml-64 min-h-screen flex flex-col">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-30">
          <div className="flex-1 max-w-xl hidden md:block">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Cari data siswa, guru, atau laporan..." 
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border-transparent focus:bg-white focus:border-emerald-500 focus:ring-0 rounded-xl text-sm transition-all"
              />
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <button className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
            <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-colors">
              <HelpCircle className="w-5 h-5" />
            </button>
            <div className="h-8 w-px bg-slate-200 mx-2"></div>
            <div className="flex items-center space-x-3 pl-2">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-slate-900">Yayasan Cendekia</p>
                <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest">Pusat</p>
              </div>
              <button className="flex items-center space-x-1 p-1 hover:bg-slate-50 rounded-lg transition-colors">
                <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white font-bold text-xs">
                  YC
                </div>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 p-8 max-w-7xl mx-auto w-full">
          {renderContent()}
        </div>

        {/* Footer */}
        <footer className="p-8 border-t border-slate-200 text-center">
          <p className="text-xs text-slate-400 font-medium tracking-wide">
            &copy; 2026 SMART CENDEKIA - Sistem Terintegrasi Ekosistem Pendidikan. All rights reserved.
          </p>
        </footer>
      </main>
    </div>
  );
}
