import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  BookOpen, 
  Wallet, 
  Building2, 
  ShieldCheck, 
  Settings,
  Menu,
  X,
  Bell,
  Search,
  LogOut,
  Home,
  FileText,
  Calendar,
  HeartPulse,
  Library,
  QrCode
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface SidebarItemProps {
  icon: any;
  label: string;
  active?: boolean;
  onClick: () => void;
  badge?: string;
  [key: string]: any;
}

const SidebarItem = ({ icon: Icon, label, active, onClick, badge }: SidebarItemProps) => (
  <button
    onClick={onClick}
    className={cn(
      "flex items-center w-full px-4 py-3 text-sm font-medium transition-colors rounded-lg group",
      active 
        ? "bg-emerald-50 text-emerald-700" 
        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
    )}
  >
    <Icon className={cn("w-5 h-5 mr-3", active ? "text-emerald-600" : "text-slate-400 group-hover:text-slate-600")} />
    <span className="flex-1 text-left">{label}</span>
    {badge && (
      <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-100 text-emerald-700 rounded-full">
        {badge}
      </span>
    )}
  </button>
);

export default function Sidebar({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (tab: string) => void }) {
  const [isOpen, setIsOpen] = React.useState(true);

  const menuGroups = [
    {
      title: "UTAMA",
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'yayasan', label: 'Yayasan (HRD)', icon: Building2 },
      ]
    },
    {
      title: "AKADEMIK",
      items: [
        { id: 'sekolah', label: 'Manajemen Sekolah', icon: GraduationCap },
        { id: 'pesantren', label: 'Kepesantrenan', icon: Home },
        { id: 'lms', label: 'LMS & CBT', icon: BookOpen },
      ]
    },
    {
      title: "OPERASIONAL",
      items: [
        { id: 'keuangan', label: 'Keuangan', icon: Wallet },
        { id: 'operasional', label: 'Operasional', icon: ShieldCheck },
        { id: 'perpustakaan', label: 'Perpustakaan', icon: Library },
      ]
    },
    {
      title: "AKSES",
      items: [
        { id: 'wali', label: 'Wali Murid', icon: Users },
      ]
    }
  ];

  return (
    <>
      {/* Mobile Toggle */}
      <button 
        className="fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-lg md:hidden"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      <aside className={cn(
        "fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-slate-200 transition-transform duration-300 ease-in-out md:translate-x-0",
        !isOpen && "-translate-x-full"
      )}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 flex items-center space-x-3">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center">
              <GraduationCap className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-slate-900 leading-tight">SMART</h1>
              <p className="text-xs text-emerald-600 font-semibold tracking-widest">CENDEKIA</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-4 space-y-8 overflow-y-auto">
            {menuGroups.map((group) => (
              <div key={group.title}>
                <h3 className="px-4 mb-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  {group.title}
                </h3>
                <div className="space-y-1">
                  {group.items.map((item) => (
                    <SidebarItem
                      key={item.id}
                      icon={item.icon}
                      label={item.label}
                      active={activeTab === item.id}
                      onClick={() => setActiveTab(item.id)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-slate-100">
            <div className="flex items-center p-2 space-x-3 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer">
              <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center">
                <Users className="w-4 h-4 text-slate-500" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900 truncate">Admin Pusat</p>
                <p className="text-xs text-slate-500 truncate">Super Admin</p>
              </div>
              <LogOut className="w-4 h-4 text-slate-400" />
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
