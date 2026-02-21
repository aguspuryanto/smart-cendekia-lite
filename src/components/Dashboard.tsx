import React from 'react';
import { cn } from '@/src/lib/utils';
import { 
  Users, 
  GraduationCap, 
  TrendingUp, 
  DollarSign, 
  ArrowUpRight, 
  ArrowDownRight,
  Calendar,
  Clock,
  Wallet,
  BookOpen,
  ShieldCheck,
  Building2
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const data = [
  { name: 'Jan', revenue: 45000000 },
  { name: 'Feb', revenue: 52000000 },
  { name: 'Mar', revenue: 48000000 },
  { name: 'Apr', revenue: 61000000 },
  { name: 'May', revenue: 55000000 },
  { name: 'Jun', revenue: 67000000 },
];

const studentData = [
  { name: 'SD', value: 450 },
  { name: 'SMP', value: 380 },
  { name: 'SMA', value: 420 },
];

const COLORS = ['#10b981', '#3b82f6', '#f59e0b'];

const StatCard = ({ title, value, icon: Icon, trend, trendValue, color }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
    <div className="flex justify-between items-start mb-4">
      <div className={cn("p-3 rounded-xl", color)}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <div className={cn(
        "flex items-center text-xs font-medium px-2 py-1 rounded-full",
        trend === 'up' ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
      )}>
        {trend === 'up' ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
        {trendValue}
      </div>
    </div>
    <h3 className="text-slate-500 text-sm font-medium">{title}</h3>
    <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
  </div>
);

export default function Dashboard() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Dashboard Eksekutif</h2>
          <p className="text-slate-500">Pantau statistik seluruh ekosistem lembaga secara real-time.</p>
        </div>
        <div className="flex items-center space-x-3 bg-white p-1 rounded-xl border border-slate-200">
          <button className="px-4 py-2 text-sm font-medium bg-emerald-600 text-white rounded-lg shadow-sm">Real-time</button>
          <button className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 rounded-lg">Laporan Bulanan</button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Siswa" 
          value="1,250" 
          icon={Users} 
          trend="up" 
          trendValue="+12%" 
          color="bg-blue-500"
        />
        <StatCard 
          title="Total Guru & Staf" 
          value="85" 
          icon={GraduationCap} 
          trend="up" 
          trendValue="+2" 
          color="bg-purple-500"
        />
        <StatCard 
          title="Pendapatan (SPP)" 
          value="Rp 450.2M" 
          icon={DollarSign} 
          trend="up" 
          trendValue="+8.4%" 
          color="bg-emerald-500"
        />
        <StatCard 
          title="Kehadiran Hari Ini" 
          value="94.2%" 
          icon={Clock} 
          trend="down" 
          trendValue="-0.5%" 
          color="bg-orange-500"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-slate-900">Arus Kas & Pendapatan</h3>
            <select className="text-xs border-slate-200 rounded-lg focus:ring-emerald-500 focus:border-emerald-500">
              <option>6 Bulan Terakhir</option>
              <option>1 Tahun Terakhir</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Distribution Chart */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-900 mb-8">Distribusi Siswa</h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={studentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {studentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3 mt-4">
            {studentData.map((item, index) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full mr-2" style={{backgroundColor: COLORS[index]}}></div>
                  <span className="text-sm text-slate-600">{item.name}</span>
                </div>
                <span className="text-sm font-bold text-slate-900">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h3 className="font-bold text-slate-900">Aktivitas Terbaru</h3>
        </div>
        <div className="divide-y divide-slate-50">
          {[
            { user: "Budi Santoso", action: "Membayar SPP Februari", time: "2 menit yang lalu", icon: Wallet, color: "text-emerald-500 bg-emerald-50" },
            { user: "Siti Aminah", action: "Input Nilai Tahfidz Kelas 8A", time: "15 menit yang lalu", icon: BookOpen, color: "text-blue-500 bg-blue-50" },
            { user: "Security Gate 1", action: "Izin Keluar Santri: Ahmad Fauzi", time: "45 menit yang lalu", icon: ShieldCheck, color: "text-orange-500 bg-orange-50" },
            { user: "HRD Yayasan", action: "Update Payroll Guru Maret", time: "1 jam yang lalu", icon: Building2, color: "text-purple-500 bg-purple-50" },
          ].map((item, i) => (
            <div key={i} className="p-4 flex items-center space-x-4 hover:bg-slate-50 transition-colors">
              <div className={cn("p-2 rounded-lg", item.color)}>
                <item.icon className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-900">{item.user}</p>
                <p className="text-xs text-slate-500">{item.action}</p>
              </div>
              <span className="text-xs text-slate-400">{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
