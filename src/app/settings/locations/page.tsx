"use client";

import { useState, useEffect } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { Plus, Edit, Trash2, MapPin, Building2, ParkingSquare, Loader2 } from "lucide-react";
import { api } from "@/lib/api";

const typeConfig: Record<string, { label: string; color: string; icon: React.ReactNode }> = {
  showroom: { label: "Showroom", color: "bg-blue-100 text-blue-700", icon: <Building2 size={12} /> },
  lot: { label: "Bãi xe", color: "bg-green-100 text-green-700", icon: <ParkingSquare size={12} /> },
  service: { label: "Xưởng DV", color: "bg-orange-100 text-orange-700", icon: <MapPin size={12} /> },
};

const emptyForm = { name: "", type: "", capacity: "", address: "" };

export default function LocationsSettingsPage() {
  const [locations, setLocations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const load = () => api.locations.list().then(setLocations).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const handleSave = async () => {
    if (!form.name || !form.type) return alert("Vui lòng nhập tên và loại");
    setSaving(true);
    try {
      await api.locations.create({
        name: form.name, type: form.type,
        capacity: parseInt(form.capacity) || 0,
        address: form.address || null,
      });
      setForm(emptyForm);
      setShowForm(false);
      load();
    } catch (err) { alert("Lỗi: " + (err as Error).message); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Xóa vị trí này?")) return;
    await api.locations.delete(id);
    load();
  };

  const totalCapacity = locations.filter(l => l.active).reduce((sum, l) => sum + l.capacity, 0);
  const totalOccupied = locations.filter(l => l.active).reduce((sum, l) => sum + (l._count?.vehicles || 0), 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <Header />
      <main className="ml-64 pt-16 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-gray-800">Quản lý vị trí xe</h2>
            <p className="text-xs text-gray-500">Cài đặt các vị trí lưu trữ xe</p>
          </div>
          <button onClick={() => setShowForm(!showForm)} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700">
            <Plus size={16} /> Thêm vị trí
          </button>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm"><p className="text-xs text-gray-500">Tổng vị trí</p><p className="text-xl font-bold text-gray-800 mt-1">{locations.filter(l => l.active).length}</p></div>
          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm"><p className="text-xs text-gray-500">Sức chứa</p><p className="text-xl font-bold text-blue-600 mt-1">{totalCapacity} xe</p></div>
          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm"><p className="text-xs text-gray-500">Đang chứa</p><p className="text-xl font-bold text-emerald-600 mt-1">{totalOccupied} xe</p></div>
          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm"><p className="text-xs text-gray-500">Còn trống</p><p className="text-xl font-bold text-orange-600 mt-1">{totalCapacity - totalOccupied} xe</p></div>
        </div>

        {showForm && (
          <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm mb-6">
            <h3 className="text-sm font-semibold text-gray-800 mb-4">Thêm vị trí mới</h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div><label className="block text-xs font-medium text-gray-600 mb-1">Tên *</label><input type="text" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="VD: Showroom C" /></div>
              <div><label className="block text-xs font-medium text-gray-600 mb-1">Loại *</label><select value={form.type} onChange={(e) => setForm({...form, type: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white"><option value="">Chọn</option><option value="showroom">Showroom</option><option value="lot">Bãi xe</option><option value="service">Xưởng DV</option></select></div>
              <div><label className="block text-xs font-medium text-gray-600 mb-1">Sức chứa</label><input type="number" value={form.capacity} onChange={(e) => setForm({...form, capacity: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg" placeholder="20" /></div>
              <div><label className="block text-xs font-medium text-gray-600 mb-1">Địa chỉ</label><input type="text" value={form.address} onChange={(e) => setForm({...form, address: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg" placeholder="123 ABC" /></div>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <button onClick={handleSave} disabled={saving} className="flex items-center gap-2 px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50">
                {saving && <Loader2 size={14} className="animate-spin" />} {saving ? "Đang lưu..." : "Lưu"}
              </button>
              <button onClick={() => { setShowForm(false); setForm(emptyForm); }} className="px-4 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50">Hủy</button>
            </div>
          </div>
        )}

        {loading ? (
          <div className="bg-white rounded-xl p-8 text-center text-sm text-gray-500">Đang tải...</div>
        ) : (
          <div className="space-y-3">
            {locations.map((loc) => {
              const occupied = loc._count?.vehicles || 0;
              const percent = loc.capacity > 0 ? Math.round((occupied / loc.capacity) * 100) : 0;
              return (
                <div key={loc.id} className={`bg-white rounded-xl p-5 border shadow-sm ${loc.active ? "border-gray-100" : "border-gray-100 opacity-50"}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center"><MapPin size={18} className="text-gray-500" /></div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-semibold text-gray-800">{loc.name}</h4>
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium ${typeConfig[loc.type]?.color || "bg-gray-100 text-gray-600"}`}>{typeConfig[loc.type]?.icon}{typeConfig[loc.type]?.label || loc.type}</span>
                        </div>
                        <p className="text-[11px] text-gray-500 mt-0.5">{loc.address || "—"}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="w-32">
                        <div className="flex items-center justify-between mb-1"><span className="text-[10px] text-gray-500">{occupied}/{loc.capacity} xe</span><span className="text-[10px] font-medium">{percent}%</span></div>
                        <div className="w-full bg-gray-100 rounded-full h-1.5"><div className={`h-1.5 rounded-full ${percent > 80 ? "bg-red-500" : percent > 50 ? "bg-yellow-500" : "bg-green-500"}`} style={{ width: `${percent}%` }}></div></div>
                      </div>
                      <button onClick={() => handleDelete(loc.id)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"><Trash2 size={14} /></button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
