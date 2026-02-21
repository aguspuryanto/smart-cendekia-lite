import React from 'react';
import { 
  Home, 
  Users, 
  BookOpen, 
  HeartPulse, 
  Calendar, 
  Search, 
  Plus,
  MoreVertical,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function Pesantren() {
  const [activeSubTab, setActiveSubTab] = React.useState('asrama');

  const tabs = [
    { id: 'asrama', label: 'Manajemen Asrama', icon: Home },
    { id: 'tahfidz', label: 'Monitoring Tahfidz', icon: BookOpen },
    { id: 'perizinan', label: 'Perizinan & Kesehatan', icon: HeartPulse },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Spesial Kepesantrenan</h2>
          <p className="text-slate-500">Manajemen asrama, tahfidz, dan kesejahteraan santri.</p>
        </div>
        <button className="flex items-center px-4 py-2 bg-emerald-600 text-white rounded-xl shadow-sm hover:bg-emerald-700 transition-colors">
          <Plus className="w-4 h-4 mr-2" />
          Input Data Baru
        </button>
      </div>

      {/* Sub Tabs */}
      <div className="flex space-x-1 bg-slate-100 p-1 rounded-xl w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveSubTab(tab.id)}
            className={cn(
              "flex items-center px-6 py-2.5 text-sm font-medium rounded-lg transition-all",
              activeSubTab === tab.id 
                ? "bg-white text-emerald-600 shadow-sm" 
                : "text-slate-500 hover:text-slate-700 hover:bg-slate-200/50"
            )}
          >
            <tab.icon className="w-4 h-4 mr-2" />
            {tab.label}
          </button>
        ))}
      </div>

      {activeSubTab === 'asrama' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {['Gedung Abu Bakar', 'Gedung Umar', 'Gedung Usman'].map((building) => (
            <div key={building} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="font-bold text-slate-900">{building}</h3>
                  <p className="text-xs text-slate-500">Total 12 Kamar</p>
                </div>
                <span className="px-2 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-bold rounded-full">TERISI 95%</span>
              </div>
              <div className="space-y-4">
                {[1, 2, 3].map((room) => (
                  <div key={room} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-xs font-bold text-slate-600 border border-slate-200 mr-3">
                        {room}01
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-900">Kamar {room}01</p>
                        <p className="text-[10px] text-slate-500">8/8 Santri</p>
                      </div>
                    </div>
                    <button className="text-slate-400 hover:text-slate-600">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
              <button className="w-full mt-6 py-2 text-sm font-medium text-emerald-600 bg-emerald-50 rounded-xl hover:bg-emerald-100 transition-colors">
                Lihat Detail Gedung
              </button>
            </div>
          ))}
        </div>
      )}

      {activeSubTab === 'tahfidz' && (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h3 className="font-bold text-slate-900">Monitoring Hafalan Santri</h3>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Cari nama santri..." 
                className="pl-10 pr-4 py-2 text-sm border border-slate-200 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 w-full md:w-64"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-[10px] font-bold uppercase tracking-widest">
                  <th className="px-6 py-4">Santri</th>
                  <th className="px-6 py-4">Target Hafalan</th>
                  <th className="px-6 py-4">Pencapaian Terakhir</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  { name: "Ahmad Fauzi", target: "30 Juz", last: "Juz 12 (An-Nahl)", status: "Lancar", progress: 40 },
                  { name: "Zaid Abdullah", target: "10 Juz", last: "Juz 4 (Ali Imran)", status: "Muroja'ah", progress: 40 },
                  { name: "Umar Khattab", target: "30 Juz", last: "Juz 28 (Al-Hasyr)", status: "Lancar", progress: 93 },
                ].map((item, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold mr-3">
                          {item.name.charAt(0)}
                        </div>
                        <span className="text-sm font-medium text-slate-900">{item.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">{item.target}</td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-slate-900">{item.last}</p>
                      <div className="w-full bg-slate-100 h-1.5 rounded-full mt-2">
                        <div className="bg-emerald-500 h-1.5 rounded-full" style={{width: `${item.progress}%`}}></div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "px-2 py-1 text-[10px] font-bold rounded-full",
                        item.status === 'Lancar' ? "bg-emerald-50 text-emerald-600" : "bg-blue-50 text-blue-600"
                      )}>
                        {item.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">Input Nilai</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeSubTab === 'perizinan' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-6">Permohonan Izin Pulang</h3>
            <div className="space-y-4">
              {[1, 2].map((i) => (
                <div key={i} className="p-4 border border-slate-100 rounded-2xl space-y-3">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 text-orange-500 mr-2" />
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Menunggu Persetujuan</span>
                    </div>
                    <span className="text-xs text-slate-400">Hari ini, 08:30</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-slate-900">Muhammad Rizky</p>
                      <p className="text-xs text-slate-500">Alasan: Acara Keluarga (Pernikahan Kakak)</p>
                    </div>
                    <div className="flex space-x-2">
                      <button className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors">
                        <X className="w-5 h-5" />
                      </button>
                      <button className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors">
                        <CheckCircle2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-6">Kesehatan Santri (Poskestren)</h3>
            <div className="space-y-4">
              {[
                { name: "Abdullah", complaint: "Demam & Pusing", action: "Istirahat di UKS", status: "Observasi" },
                { name: "Fatimah", complaint: "Alergi Makanan", action: "Pemberian Obat Antihistamin", status: "Selesai" },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                  <div>
                    <p className="text-sm font-bold text-slate-900">{item.name}</p>
                    <p className="text-xs text-slate-500">{item.complaint}</p>
                    <p className="text-[10px] text-emerald-600 font-medium mt-1">Tindakan: {item.action}</p>
                  </div>
                  <span className={cn(
                    "px-2 py-1 text-[10px] font-bold rounded-full",
                    item.status === 'Observasi' ? "bg-orange-50 text-orange-600" : "bg-emerald-50 text-emerald-600"
                  )}>
                    {item.status.toUpperCase()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import { X } from 'lucide-react';
