"use client";

import { useState, useEffect } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { Plus, Edit, Trash2, Tag, Percent, DollarSign, ToggleLeft, ToggleRight, Loader2 } from "lucide-react";
import { api } from "@/lib/api";

const typeConfig: Record<string, { label: string; color: string; icon: React.ReactNode }> = {
  percent: { label: "Giảm %", color: "bg-blue-100 text-blue-700", icon: <Percent size={12} /> },
  fixed: { label: "Giảm tiền", color: "bg-green-100 text-green-700", icon: <DollarSign size={12} /> },
  matching: { label: "Đối ứng", color: "bg-purple-100 text-purple-700", icon: <Tag size={12} /> },
  gift: { label: "Tặng quà", color: "bg-orange-100 text-orange-700", icon: <Tag size={12} /> },
};

const emptyForm = { name: "", type: "", value: "", description: "", vehicles: "", startDate: "", endDate: "" };

export default function PromotionsSettingsPage() {
  const [promotions, setPromotions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const load = () => api.promotions.list().then(setPromotions).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const handleSave = async () => {
    if (!form.name || !form.type || !form.value) return alert("Vui lòng nhập đủ thông tin");
    setSaving(true);
    try {
      await api.promotions.create({
        name: form.name, type: form.type, value: form.value,
        description: form.description || null, vehicles: form.vehicles || null,
        startDate: form.startDate || null, endDate: form.endDate || null,
      });
      setForm(emptyForm);
      setShowForm(false);
      load();
    } catch (err) { alert("Lỗi: " + (err as Error).message); }
    finally { setSaving(false); }
  };

  const handleToggle = async (promo: any) => {
    await api.promotions.update(promo.id, { active: !promo.active });
    load();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Xóa chính sách này?")) return;
    await api.promotions.delete(id);
    load();
  };

  const formatDate = (d: string | null) => d ? new Date(d).toLocaleDateString("vi-VN") : "—";

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <Header />
      <main className="ml-64 pt-16 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-gray-800">Chính sách khuyến mãi</h2>
            <p className="text-xs text-gray-500">Quản lý các chương trình khuyến mãi, giảm giá</p>
          </div>
          <button onClick={() => setShowForm(!showForm)} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700">
            <Plus size={16} /> Thêm chính sách
          </button>
        </div>

        {showForm && (
          <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm mb-6">
            <h3 className="text-sm font-semibold text-gray-800 mb-4">Thêm chính sách mới</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div><label className="block text-xs font-medium text-gray-600 mb-1">Tên *</label><input type="text" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="VD: Giảm 5% xe Vinfast" /></div>
              <div><label className="block text-xs font-medium text-gray-600 mb-1">Loại *</label><select value={form.type} onChange={(e) => setForm({...form, type: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white"><option value="">Chọn loại</option><option value="percent">Giảm theo %</option><option value="fixed">Giảm số tiền</option><option value="matching">Đối ứng</option><option value="gift">Tặng quà</option></select></div>
              <div><label className="block text-xs font-medium text-gray-600 mb-1">Giá trị *</label><input type="text" value={form.value} onChange={(e) => setForm({...form, value: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="5% hoặc 50.000.000 đ" /></div>
              <div><label className="block text-xs font-medium text-gray-600 mb-1">Áp dụng cho xe</label><input type="text" value={form.vehicles} onChange={(e) => setForm({...form, vehicles: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="VD: Kia Morning" /></div>
              <div><label className="block text-xs font-medium text-gray-600 mb-1">Từ ngày</label><input type="date" value={form.startDate} onChange={(e) => setForm({...form, startDate: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg" /></div>
              <div><label className="block text-xs font-medium text-gray-600 mb-1">Đến ngày</label><input type="date" value={form.endDate} onChange={(e) => setForm({...form, endDate: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg" /></div>
              <div className="col-span-2"><label className="block text-xs font-medium text-gray-600 mb-1">Mô tả</label><textarea value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg resize-none" rows={2} placeholder="Mô tả chi tiết..." /></div>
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
            {promotions.map((promo) => (
              <div key={promo.id} className={`bg-white rounded-xl p-5 border shadow-sm ${promo.active ? "border-gray-100" : "border-gray-100 opacity-60"}`}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-gray-400">{promo.code}</span>
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium ${typeConfig[promo.type]?.color || "bg-gray-100 text-gray-600"}`}>
                        {typeConfig[promo.type]?.icon}{typeConfig[promo.type]?.label || promo.type}
                      </span>
                      <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium ${promo.active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                        {promo.active ? "Đang áp dụng" : "Tạm ngưng"}
                      </span>
                    </div>
                    <h4 className="text-sm font-semibold text-gray-800">{promo.name}</h4>
                    {promo.description && <p className="text-xs text-gray-500 mt-1">{promo.description}</p>}
                    <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                      {promo.vehicles && <span>Xe: <span className="text-gray-700 font-medium">{promo.vehicles}</span></span>}
                      <span>Giá trị: <span className="text-blue-600 font-bold">{promo.value}</span></span>
                      <span>{formatDate(promo.startDate)} → {formatDate(promo.endDate)}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => handleToggle(promo)} className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg">
                      {promo.active ? <ToggleRight size={18} className="text-green-600" /> : <ToggleLeft size={18} />}
                    </button>
                    <button onClick={() => handleDelete(promo.id)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"><Trash2 size={14} /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
