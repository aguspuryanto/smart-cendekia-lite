import React from 'react';
import { 
  Wallet, 
  Receipt, 
  FileText, 
  TrendingUp, 
  AlertCircle,
  Search,
  Filter,
  Download,
  Printer,
  Plus
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function Keuangan() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Manajemen Keuangan</h2>
          <p className="text-slate-500">Kelola SPP, tagihan, dan laporan arus kas lembaga.</p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-xl shadow-sm hover:bg-slate-50 transition-colors">
            <Download className="w-4 h-4 mr-2" />
            Export PDF
          </button>
          <button className="flex items-center px-4 py-2 bg-emerald-600 text-white rounded-xl shadow-sm hover:bg-emerald-700 transition-colors">
            <Plus className="w-4 h-4 mr-2" />
            Buat Tagihan
          </button>
        </div>
      </div>

      {/* Financial Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-emerald-600 p-6 rounded-2xl text-white shadow-lg shadow-emerald-100">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-white/20 rounded-lg">
              <Wallet className="w-6 h-6" />
            </div>
            <span className="text-xs font-medium bg-white/20 px-2 py-1 rounded-full">Bulan Ini</span>
          </div>
          <p className="text-emerald-100 text-sm">Total Pemasukan</p>
          <p className="text-3xl font-bold mt-1">Rp 1.284.500.000</p>
          <div className="mt-4 flex items-center text-xs text-emerald-100">
            <TrendingUp className="w-3 h-3 mr-1" />
            <span>+12.5% dari bulan lalu</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-rose-50 rounded-lg">
              <AlertCircle className="w-6 h-6 text-rose-500" />
            </div>
            <span className="text-xs font-medium bg-rose-50 text-rose-600 px-2 py-1 rounded-full">Penting</span>
          </div>
          <p className="text-slate-500 text-sm">Total Tunggakan</p>
          <p className="text-3xl font-bold text-slate-900 mt-1">Rp 42.800.000</p>
          <p className="mt-4 text-xs text-slate-400">Dari 124 siswa yang belum lunas</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-blue-50 rounded-lg">
              <Receipt className="w-6 h-6 text-blue-500" />
            </div>
          </div>
          <p className="text-slate-500 text-sm">Transaksi Hari Ini</p>
          <p className="text-3xl font-bold text-slate-900 mt-1">156</p>
          <p className="mt-4 text-xs text-slate-400">Rata-rata Rp 850rb / transaksi</p>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <h3 className="font-bold text-slate-900">Daftar Pembayaran SPP</h3>
            <div className="flex items-center bg-slate-100 px-3 py-1 rounded-lg">
              <Filter className="w-3 h-3 text-slate-400 mr-2" />
              <span className="text-xs font-medium text-slate-600">Filter: Semua Kelas</span>
            </div>
          </div>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Cari NIS atau Nama..." 
              className="pl-10 pr-4 py-2 text-sm border border-slate-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 w-full md:w-64"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-[10px] font-bold uppercase tracking-widest">
                <th className="px-6 py-4">Siswa</th>
                <th className="px-6 py-4">Bulan</th>
                <th className="px-6 py-4">Jumlah</th>
                <th className="px-6 py-4">Metode</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { name: "Budi Santoso", class: "9A", month: "Februari 2024", amount: "Rp 750.000", method: "Transfer Bank", status: "Lunas" },
                { name: "Siti Aminah", class: "8C", month: "Februari 2024", amount: "Rp 750.000", method: "Tunai (Kasir)", status: "Lunas" },
                { name: "Ahmad Fauzi", class: "7B", month: "Januari 2024", amount: "Rp 750.000", method: "-", status: "Tunggakan" },
                { name: "Dewi Lestari", class: "9B", month: "Februari 2024", amount: "Rp 750.000", method: "E-Wallet", status: "Lunas" },
              ].map((item, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm font-medium text-slate-900">{item.name}</p>
                      <p className="text-xs text-slate-500">Kelas {item.class}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{item.month}</td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-900">{item.amount}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{item.method}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2 py-1 text-[10px] font-bold rounded-full",
                      item.status === 'Lunas' ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
                    )}>
                      {item.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <button className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors">
                        <Printer className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <FileText className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
          <p className="text-xs text-slate-500">Menampilkan 4 dari 1,250 data</p>
          <div className="flex space-x-2">
            <button className="px-3 py-1 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">Sebelumnya</button>
            <button className="px-3 py-1 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">Selanjutnya</button>
          </div>
        </div>
      </div>
    </div>
  );
}
