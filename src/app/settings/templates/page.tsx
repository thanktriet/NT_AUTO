"use client";

import { useState, useEffect } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { Upload, FileText, Trash2, Download, Eye, Info, Loader2, Plus } from "lucide-react";

const typeLabels: Record<string, { label: string; color: string }> = {
  contract: { label: "Hợp đồng", color: "bg-blue-100 text-blue-700" },
  disbursement: { label: "Giải ngân", color: "bg-orange-100 text-orange-700" },
  handover: { label: "Bàn giao", color: "bg-emerald-100 text-emerald-700" },
};

export default function TemplatesPage() {
  const [templates, setTemplates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formName, setFormName] = useState("");
  const [formType, setFormType] = useState("");
  const [formFile, setFormFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);

  const load = () => fetch("/api/templates").then(r => r.json()).then(setTemplates).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const handleUpload = async () => {
    if (!formName || !formType || !formFile) {
      alert("Vui lòng nhập tên, loại và chọn file .docx");
      return;
    }
    setSaving(true);
    try {
      // Upload file first
      const formData = new FormData();
      formData.append("file", formFile);
      formData.append("name", formName);
      formData.append("type", formType);

      // Save to public/templates via a simple approach
      const res = await fetch("/api/templates/upload", { method: "POST", body: formData });
      if (res.ok) {
        setShowForm(false);
        setFormName("");
        setFormType("");
        setFormFile(null);
        load();
      } else {
        const err = await res.json();
        alert("Lỗi: " + err.error);
      }
    } catch (err) {
      alert("Lỗi: " + (err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Xóa mẫu chứng từ này?")) return;
    await fetch(`/api/templates/${id}`, { method: "DELETE" });
    load();
  };

  const handleReplace = async (id: string) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".docx,.doc";
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      const formData = new FormData();
      formData.append("file", file);
      await fetch(`/api/templates/${id}`, { method: "PUT", body: formData });
      load();
    };
    input.click();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <Header />
      <main className="ml-64 pt-16 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-gray-800">Quản lý mẫu chứng từ</h2>
            <p className="text-xs text-gray-500">Upload và quản lý file Word mẫu</p>
          </div>
          <button onClick={() => setShowForm(!showForm)} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700">
            <Plus size={16} /> Upload mẫu mới
          </button>
        </div>

        {/* Info */}
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-6">
          <div className="flex items-start gap-3">
            <Info size={16} className="text-blue-600 mt-0.5" />
            <div>
              <p className="text-xs font-medium text-blue-800 mb-1">Hướng dẫn sử dụng placeholder</p>
              <p className="text-[11px] text-blue-700">Trong file Word mẫu, sử dụng {"{{tên_trường}}"} để đánh dấu vị trí cần thay thế. Ví dụ: {"{{ten_khach}}"}, {"{{so_khung}}"}, {"{{gia_hop_dong}}"}.</p>
            </div>
          </div>
        </div>

        {/* Upload form */}
        {showForm && (
          <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm mb-6">
            <h3 className="text-sm font-semibold text-gray-800 mb-4">Upload mẫu chứng từ mới</h3>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Tên mẫu *</label>
                <input type="text" value={formName} onChange={(e) => setFormName(e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="VD: Hợp đồng mua bán xe" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Loại *</label>
                <select value={formType} onChange={(e) => setFormType(e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white">
                  <option value="">Chọn loại</option>
                  <option value="contract">Hợp đồng mua bán</option>
                  <option value="disbursement">Đề nghị giải ngân</option>
                  <option value="handover">Biên bản bàn giao</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">File .docx *</label>
                <input type="file" accept=".docx,.doc" onChange={(e) => setFormFile(e.target.files?.[0] || null)} className="w-full px-3 py-1.5 text-sm border border-gray-200 rounded-lg file:mr-3 file:py-1 file:px-3 file:rounded file:border-0 file:text-xs file:bg-blue-50 file:text-blue-700" />
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <button onClick={handleUpload} disabled={saving} className="flex items-center gap-2 px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50">
                {saving ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
                {saving ? "Đang upload..." : "Upload"}
              </button>
              <button onClick={() => { setShowForm(false); setFormFile(null); }} className="px-4 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50">Hủy</button>
            </div>
          </div>
        )}

        {loading ? (
          <div className="bg-white rounded-xl p-8 text-center text-sm text-gray-500">Đang tải...</div>
        ) : templates.length === 0 ? (
          <div className="bg-white rounded-xl p-8 text-center text-sm text-gray-500">Chưa có mẫu chứng từ. Click "Upload mẫu mới" để thêm.</div>
        ) : (
          <div className="space-y-4">
            {templates.map((tpl) => (
              <div key={tpl.id} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 bg-blue-50 rounded-lg flex items-center justify-center">
                      <FileText size={20} className="text-blue-600" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-semibold text-gray-800">{tpl.name}</h4>
                        <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium ${typeLabels[tpl.type]?.color || "bg-gray-100 text-gray-600"}`}>
                          {typeLabels[tpl.type]?.label || tpl.type}
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-500 mt-0.5">{tpl.fileName} • {tpl.fileSize || "—"} • {new Date(tpl.updatedAt).toLocaleDateString("vi-VN")}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <a href={tpl.fileUrl} download className="p-2 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg" title="Tải về">
                      <Download size={14} />
                    </a>
                    <button onClick={() => handleReplace(tpl.id)} className="p-2 text-gray-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg" title="Thay file">
                      <Upload size={14} />
                    </button>
                    <button onClick={() => handleDelete(tpl.id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg" title="Xóa">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                {tpl.placeholders && tpl.placeholders.length > 0 && (
                  <div>
                    <p className="text-[10px] font-medium text-gray-500 uppercase mb-2">Placeholder:</p>
                    <div className="flex flex-wrap gap-1.5">
                      {tpl.placeholders.map((ph: string) => (
                        <span key={ph} className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-[10px] font-mono">{ph}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
