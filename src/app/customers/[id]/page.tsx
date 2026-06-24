"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { ArrowLeft, Edit, Phone, Mail, MapPin, Calendar, Car, Save, X } from "lucide-react";
import { api } from "@/lib/api";

const statusColors: Record<string, string> = {
  "Đã giao": "bg-green-100 text-green-700",
  "Mở": "bg-blue-100 text-blue-700",
  "Đã ghép": "bg-purple-100 text-purple-700",
  "Hóa đơn": "bg-orange-100 text-orange-700",
  "Chờ giải ngân": "bg-yellow-100 text-yellow-700",
};

export default function CustomerDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [customer, setCustomer] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<any>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (id) {
      api.customers.get(id).then((data) => {
        setCustomer(data);
        setForm(data);
      }).finally(() => setLoading(false));
    }
  }, [id]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const updated = await api.customers.update(id, {
        name: form.name,
        phone: form.phone,
        email: form.email,
        cccd: form.cccd,
        address: form.address,
        gender: form.gender,
        company: form.company,
        source: form.source,
        status: form.status,
      });
      setCustomer({ ...customer, ...updated });
      setEditing(false);
    } catch (err) {
      alert("Lỗi: " + (err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const formatPrice = (val: string | null) => {
    if (!val || val === "0") return "0 đ";
    return parseInt(val).toLocaleString("vi-VN") + " đ";
  };

  if (loading) {
    return (<div className="min-h-screen bg-gray-50"><Sidebar /><Header /><main className="ml-64 pt-16 p-6"><div className="text-center text-sm text-gray-500 mt-20">Đang tải...</div></main></div>);
  }

  if (!customer) {
    return (<div className="min-h-screen bg-gray-50"><Sidebar /><Header /><main className="ml-64 pt-16 p-6"><div className="text-center text-sm text-gray-500 mt-20">Không tìm thấy khách hàng</div></main></div>);
  }

  const getInitials = (name: string) => name.split(" ").map(w => w[0]).join("").slice(-3).toUpperCase();

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <Header />
      <main className="ml-64 pt-16 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <button onClick={() => router.push("/customers")} className="p-2 hover:bg-gray-100 rounded-lg">
              <ArrowLeft size={18} className="text-gray-600" />
            </button>
            <div>
              <h2 className="text-lg font-bold text-gray-800">Chi tiết khách hàng</h2>
              <p className="text-xs text-gray-500">{customer.code}</p>
            </div>
          </div>
          {!editing ? (
            <button onClick={() => setEditing(true)} className="flex items-center gap-2 px-4 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50">
              <Edit size={14} /> Chỉnh sửa
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button onClick={() => { setEditing(false); setForm(customer); }} className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50"><X size={14} /> Hủy</button>
              <button onClick={handleSave} disabled={saving} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 disabled:opacity-50"><Save size={14} /> {saving ? "Đang lưu..." : "Lưu"}</button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile card */}
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <div className="text-center mb-6">
              <div className="w-20 h-20 rounded-full bg-blue-600 flex items-center justify-center text-white text-xl font-bold mx-auto mb-3">
                {getInitials(customer.name)}
              </div>
              <h3 className="text-base font-bold text-gray-800">{customer.name}</h3>
              <p className="text-xs text-gray-500 mt-1">{customer.code}</p>
              <span className={`inline-block mt-2 px-3 py-1 rounded-full text-[10px] font-medium ${customer.status === "Hoạt động" ? "bg-green-100 text-green-700" : customer.status === "Tiềm năng" ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-600"}`}>
                {customer.status}
              </span>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-xs text-gray-600"><Phone size={14} className="text-gray-400" /><span>{customer.phone}</span></div>
              {customer.email && <div className="flex items-center gap-3 text-xs text-gray-600"><Mail size={14} className="text-gray-400" /><span>{customer.email}</span></div>}
              {customer.address && <div className="flex items-center gap-3 text-xs text-gray-600"><MapPin size={14} className="text-gray-400" /><span>{customer.address}</span></div>}
              {customer.dob && <div className="flex items-center gap-3 text-xs text-gray-600"><Calendar size={14} className="text-gray-400" /><span>Sinh: {new Date(customer.dob).toLocaleDateString("vi-VN")}</span></div>}
            </div>
            <div className="mt-6 pt-4 border-t border-gray-100">
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gray-50 rounded-lg p-3 text-center">
                  <p className="text-lg font-bold text-blue-600">{customer.orders?.length || 0}</p>
                  <p className="text-[10px] text-gray-500">Đơn hàng</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3 text-center">
                  <p className="text-[10px] text-gray-500">Nguồn</p>
                  <p className="text-xs font-medium text-gray-700 mt-1">{customer.source || "—"}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Details / Edit */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
              <h3 className="text-sm font-semibold text-gray-800 mb-4">Thông tin cá nhân</h3>
              {!editing ? (
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div className="flex justify-between border-b border-gray-50 pb-2"><span className="text-gray-500">Họ tên:</span><span className="font-medium text-gray-800">{customer.name}</span></div>
                  <div className="flex justify-between border-b border-gray-50 pb-2"><span className="text-gray-500">Giới tính:</span><span className="font-medium text-gray-800">{customer.gender || "—"}</span></div>
                  <div className="flex justify-between border-b border-gray-50 pb-2"><span className="text-gray-500">SĐT:</span><span className="font-medium text-gray-800">{customer.phone}</span></div>
                  <div className="flex justify-between border-b border-gray-50 pb-2"><span className="text-gray-500">Email:</span><span className="font-medium text-gray-800">{customer.email || "—"}</span></div>
                  <div className="flex justify-between border-b border-gray-50 pb-2"><span className="text-gray-500">CCCD:</span><span className="font-medium text-gray-800">{customer.cccd || "—"}</span></div>
                  <div className="flex justify-between border-b border-gray-50 pb-2"><span className="text-gray-500">Công ty:</span><span className="font-medium text-gray-800">{customer.company || "—"}</span></div>
                  <div className="flex justify-between border-b border-gray-50 pb-2 col-span-2"><span className="text-gray-500">Địa chỉ:</span><span className="font-medium text-gray-800">{customer.address || "—"}</span></div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="block text-xs font-medium text-gray-600 mb-1">Họ tên *</label><input type="text" value={form.name || ""} onChange={(e) => setForm({...form, name: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
                  <div><label className="block text-xs font-medium text-gray-600 mb-1">SĐT *</label><input type="text" value={form.phone || ""} onChange={(e) => setForm({...form, phone: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
                  <div><label className="block text-xs font-medium text-gray-600 mb-1">Email</label><input type="email" value={form.email || ""} onChange={(e) => setForm({...form, email: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
                  <div><label className="block text-xs font-medium text-gray-600 mb-1">CCCD</label><input type="text" value={form.cccd || ""} onChange={(e) => setForm({...form, cccd: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
                  <div><label className="block text-xs font-medium text-gray-600 mb-1">Công ty</label><input type="text" value={form.company || ""} onChange={(e) => setForm({...form, company: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
                  <div><label className="block text-xs font-medium text-gray-600 mb-1">Nguồn</label>
                    <select value={form.source || ""} onChange={(e) => setForm({...form, source: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white"><option value="">—</option><option>Giới thiệu</option><option>Website</option><option>Facebook</option><option>Zalo</option><option>Showroom</option></select></div>
                  <div className="col-span-2"><label className="block text-xs font-medium text-gray-600 mb-1">Địa chỉ</label><input type="text" value={form.address || ""} onChange={(e) => setForm({...form, address: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
                </div>
              )}
            </div>

            {/* Order history */}
            {customer.orders && customer.orders.length > 0 && (
              <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
                <h3 className="text-sm font-semibold text-gray-800 mb-4">Lịch sử đơn hàng ({customer.orders.length})</h3>
                <div className="space-y-3">
                  {customer.orders.map((order: any) => (
                    <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                          <Car size={18} className="text-blue-600" />
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-800">{order.vehicle ? `${order.vehicle.brand} ${order.vehicle.model}` : "Chưa ghép xe"}</p>
                          <p className="text-[10px] text-gray-500">{order.code} • {new Date(order.createdAt).toLocaleDateString("vi-VN")}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-semibold text-blue-600">{formatPrice(order.contractPrice)}</p>
                        <span className={`inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-medium ${statusColors[order.status] || "bg-gray-100 text-gray-600"}`}>
                          {order.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
