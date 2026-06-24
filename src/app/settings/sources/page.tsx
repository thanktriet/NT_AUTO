"use client";

import { useState, useEffect } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { Plus, Edit, Trash2, Truck, Loader2, Save, X } from "lucide-react";

interface VehicleSource {
  id: string;
  name: string;
}

export default function SourcesSettingsPage() {
  const [sources, setSources] = useState<VehicleSource[]>([]);
  const [loading, setLoading] = useState(true);
  const [newName, setNewName] = useState("");
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");

  const load = () => {
    fetch("/api/sources").then(r => r.json()).then(setSources).finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);

  const handleAdd = async () => {
    if (!newName.trim()) return;
    setSaving(true);
    await fetch("/api/sources", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: newName }) });
    setNewName("");
    setSaving(false);
    load();
  };

  const handleUpdate = async (id: string) => {
    if (!editName.trim()) return;
    await fetch(`/api/sources/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: editName }) });
    setEditingId(null);
    load();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Xóa nguồn xe này?")) return;
    await fetch(`/api/sources/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <Header />
      <main className="ml-64 pt-16 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-gray-800">Nguồn xe</h2>
            <p className="text-xs text-gray-500">Quản lý danh sách nguồn nhập xe</p>
          </div>
        </div>

        {/* Add new */}
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm mb-6">
          <h3 className="text-sm font-semibold text-gray-800 mb-3">Thêm nguồn xe mới</h3>
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAdd()}
              className="flex-1 max-w-md px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="VD: Nhà máy / Hãng, Đại lý khác, Nhập khẩu..."
            />
            <button onClick={handleAdd} disabled={saving} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 disabled:opacity-50">
              {saving ? <Loader2 size={14} className="animate-spin" /> : <Plus size={14} />}
              Thêm
            </button>
          </div>
        </div>

        {/* List */}
        {loading ? (
          <div className="bg-white rounded-xl p-8 text-center text-sm text-gray-500">Đang tải...</div>
        ) : sources.length === 0 ? (
          <div className="bg-white rounded-xl p-8 text-center text-sm text-gray-500">Chưa có nguồn xe nào. Thêm mới ở trên.</div>
        ) : (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="space-y-0">
              {sources.map((source) => (
                <div key={source.id} className="flex items-center justify-between px-5 py-4 border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
                      <Truck size={16} className="text-blue-600" />
                    </div>
                    {editingId === source.id ? (
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleUpdate(source.id)}
                        className="px-3 py-1.5 text-sm border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        autoFocus
                      />
                    ) : (
                      <span className="text-sm text-gray-800">{source.name}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    {editingId === source.id ? (
                      <>
                        <button onClick={() => handleUpdate(source.id)} className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg"><Save size={14} /></button>
                        <button onClick={() => setEditingId(null)} className="p-1.5 text-gray-400 hover:bg-gray-100 rounded-lg"><X size={14} /></button>
                      </>
                    ) : (
                      <>
                        <button onClick={() => { setEditingId(source.id); setEditName(source.name); }} className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"><Edit size={14} /></button>
                        <button onClick={() => handleDelete(source.id)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"><Trash2 size={14} /></button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
