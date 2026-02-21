import React from 'react';
import { 
  Shield, 
  UserCheck, 
  QrCode, 
  Camera, 
  Clock, 
  MapPin,
  Search,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { cn } from '@/src/lib/utils';

export default function Operasional() {
  const [activeSubTab, setActiveSubTab] = React.useState('security');

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Unit Pendukung & Operasional</h2>
          <p className="text-slate-500">Monitoring keamanan, aset, dan sarana prasarana.</p>
        </div>
      </div>

      {/* Sub Tabs */}
      <div className="flex space-x-1 bg-slate-100 p-1 rounded-xl w-fit">
        <button
          onClick={() => setActiveSubTab('security')}
          className={cn(
            "flex items-center px-6 py-2.5 text-sm font-medium rounded-lg transition-all",
            activeSubTab === 'security' ? "bg-white text-emerald-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
          )}
        >
          <Shield className="w-4 h-4 mr-2" />
          Security (QR Scan)
        </button>
        <button
          onClick={() => setActiveSubTab('sarpras')}
          className={cn(
            "flex items-center px-6 py-2.5 text-sm font-medium rounded-lg transition-all",
            activeSubTab === 'sarpras' ? "bg-white text-emerald-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
          )}
        >
          <MapPin className="w-4 h-4 mr-2" />
          Sarpras & Aset
        </button>
      </div>

      {activeSubTab === 'security' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* QR Scanner Mock */}
          <div className="lg:col-span-1 bg-white p-8 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center">
            <div className="w-full aspect-square bg-slate-900 rounded-2xl mb-6 relative overflow-hidden flex items-center justify-center">
              <Camera className="w-12 h-12 text-slate-700" />
              <div className="absolute inset-0 border-2 border-emerald-500/50 m-12 rounded-lg"></div>
              <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)] animate-bounce"></div>
              <p className="absolute bottom-4 text-[10px] text-slate-400 font-mono">CAMERA FEED ACTIVE</p>
            </div>
            <h3 className="font-bold text-slate-900 mb-2">Scan QR Code Santri</h3>
            <p className="text-sm text-slate-500 mb-6">Arahkan QR Code kartu santri atau surat izin ke kamera untuk verifikasi otomatis.</p>
            <button className="w-full py-3 bg-emerald-600 text-white rounded-xl font-bold shadow-lg shadow-emerald-100 hover:bg-emerald-700 transition-all">
              Buka Scanner
            </button>
          </div>

          {/* Recent Logs */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-slate-900">Log Keluar-Masuk Hari Ini</h3>
                <span className="text-xs text-slate-400">Total: 42 Aktivitas</span>
              </div>
              <div className="space-y-4">
                {[
                  { name: "Ahmad Fauzi", type: "KELUAR", time: "10:15", reason: "Izin Pulang (Sakit)", status: "Verified" },
                  { name: "Tamu: Bpk. Heru", type: "MASUK", time: "09:45", reason: "Kunjungan Wali Murid", status: "Verified" },
                  { name: "Zaid Abdullah", type: "MASUK", time: "08:30", reason: "Kembali dari Perizinan", status: "Verified" },
                  { name: "Kurir Paket", type: "MASUK", time: "08:15", reason: "Pengiriman Logistik", status: "Verified" },
                ].map((log, i) => (
                  <div key={i} className="flex items-center justify-between p-4 border border-slate-50 rounded-2xl hover:bg-slate-50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs",
                        log.type === 'MASUK' ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
                      )}>
                        {log.type}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{log.name}</p>
                        <p className="text-xs text-slate-500">{log.reason}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-slate-900">{log.time}</p>
                      <div className="flex items-center justify-end text-[10px] text-emerald-600 font-bold">
                        <CheckCircle2 className="w-3 h-3 mr-1" />
                        {log.status}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Alert Panel */}
            <div className="bg-orange-50 border border-orange-100 p-4 rounded-2xl flex items-start space-x-4">
              <AlertTriangle className="w-6 h-6 text-orange-500 shrink-0" />
              <div>
                <h4 className="text-sm font-bold text-orange-900">Perhatian Keamanan</h4>
                <p className="text-xs text-orange-700 mt-1">Terdapat 3 santri yang belum kembali ke asrama melewati batas waktu jam malam (21:00). Segera lakukan pengecekan.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeSubTab === 'sarpras' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { label: "Total Aset", value: "1,420", color: "bg-blue-500" },
              { label: "Kondisi Baik", value: "1,280", color: "bg-emerald-500" },
              { label: "Perlu Perbaikan", value: "85", color: "bg-orange-500" },
              { label: "Rusak/Hilang", value: "55", color: "bg-rose-500" },
            ].map((stat) => (
              <div key={stat.label} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                <p className="text-xs text-slate-500 font-medium">{stat.label}</p>
                <p className="text-xl font-bold text-slate-900 mt-1">{stat.value}</p>
                <div className={cn("h-1 w-full rounded-full mt-3", stat.color)}></div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-slate-900">Inventaris Barang & Labeling</h3>
              <button className="text-sm font-medium text-emerald-600 hover:text-emerald-700">Cetak Label QR</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 text-[10px] font-bold uppercase tracking-widest">
                    <th className="px-6 py-4">Kode Aset</th>
                    <th className="px-6 py-4">Nama Barang</th>
                    <th className="px-6 py-4">Kategori</th>
                    <th className="px-6 py-4">Lokasi</th>
                    <th className="px-6 py-4">Kondisi</th>
                    <th className="px-6 py-4">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[
                    { code: "AST-2024-001", name: "Proyektor Epson EB-X400", cat: "Elektronik", loc: "Ruang Kelas 9A", cond: "Baik" },
                    { code: "AST-2024-002", name: "AC Split 1.5 PK", cat: "Elektronik", loc: "Lab Komputer", cond: "Perlu Servis" },
                    { code: "AST-2024-003", name: "Meja Guru Kayu Jati", cat: "Mebel", loc: "Ruang Guru", cond: "Baik" },
                  ].map((item, i) => (
                    <tr key={i} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-mono text-xs text-slate-500">{item.code}</td>
                      <td className="px-6 py-4 text-sm font-medium text-slate-900">{item.name}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{item.cat}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{item.loc}</td>
                      <td className="px-6 py-4">
                        <span className={cn(
                          "px-2 py-1 text-[10px] font-bold rounded-full",
                          item.cond === 'Baik' ? "bg-emerald-50 text-emerald-600" : "bg-orange-50 text-orange-600"
                        )}>
                          {item.cond.toUpperCase()}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button className="p-2 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors">
                          <QrCode className="w-4 h-4 text-slate-600" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
