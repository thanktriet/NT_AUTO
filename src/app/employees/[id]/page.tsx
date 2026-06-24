"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { ArrowLeft, Edit, Save, X, Phone, Mail, MapPin, Calendar } from "lucide-react";
import { api } from "@/lib/api";

export default function EmployeeDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [employee, setEmployee] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<any>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (id) {
      api.employees.get(id).then((data) => {
        setEmployee(data);
        setForm(data);
      }).finally(() => setLoading(false));
    }
  }, [id]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const updated = await api.employees.update(id, {
        name: form.name,
        phone: form.phone,
        email: form.email,
        department: form.department,
        position: form.position,
        status: form.status,
      });
      setEmployee(updated);
      setEditing(false);
    } catch (err) {
      alert("Lỗi khi lưu: " + (err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Sidebar />
        <Header />
        <main className="ml-64 pt-16 p-6"><div className="text-center text-sm text-gray-500 mt-20">Đang tải...</div></main>
      </div>
    );
  }

  if (!employee) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Sidebar />
        <Header />
        <main className="ml-64 pt-16 p-6"><div className="text-center text-sm text-gray-500 mt-20">Không tìm thấy nhân viên</div></main>
      </div>
    );
  }

  const getInitials = (name: string) => name.split(" ").map(w => w[0]).join("").slice(-2).toUpperCase();

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <Header />
      <main className="ml-64 pt-16 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <button onClick={() => router.push("/employees")} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <ArrowLeft size={18} className="text-gray-600" />
            </button>
            <div>
              <h2 className="text-lg font-bold text-gray-800">Thông tin nhân viên</h2>
              <p className="text-xs text-gray-500">{employee.code}</p>
            </div>
          </div>
          {!editing ? (
            <button onClick={() => setEditing(true)} className="flex items-center gap-2 px-4 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50">
              <Edit size={14} />
              Chỉnh sửa
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button onClick={() => { setEditing(false); setForm(employee); }} className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50">
                <X size={14} /> Hủy
              </button>
              <button onClick={handleSave} disabled={saving} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 disabled:opacity-50">
                <Save size={14} /> {saving ? "Đang lưu..." : "Lưu"}
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile card */}
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm text-center">
            <div className="w-20 h-20 rounded-full bg-blue-600 flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">
              {getInitials(employee.name)}
            </div>
            <h3 className="text-base font-bold text-gray-800">{employee.name}</h3>
            <p className="text-xs text-gray-500 mt-1">{employee.position} — {employee.department}</p>
            <span className={`inline-block mt-2 px-3 py-1 rounded-full text-[10px] font-medium ${employee.status === "Đang làm" ? "bg-green-100 text-green-700" : employee.status === "Nghỉ phép" ? "bg-yellow-100 text-yellow-700" : "bg-gray-100 text-gray-600"}`}>
              {employee.status}
            </span>

            <div className="mt-6 space-y-3 text-left">
              {employee.phone && (
                <div className="flex items-center gap-3 text-xs text-gray-600">
                  <Phone size={14} className="text-gray-400" />
                  <span>{employee.phone}</span>
                </div>
              )}
              {employee.email && (
                <div className="flex items-center gap-3 text-xs text-gray-600">
                  <Mail size={14} className="text-gray-400" />
                  <span>{employee.email}</span>
                </div>
              )}
              {employee.joinDate && (
                <div className="flex items-center gap-3 text-xs text-gray-600">
                  <Calendar size={14} className="text-gray-400" />
                  <span>Ngày vào: {new Date(employee.joinDate).toLocaleDateString("vi-VN")}</span>
                </div>
              )}
            </div>
          </div>

          {/* Details / Edit form */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
              <h3 className="text-sm font-semibold text-gray-800 mb-4">Thông tin chi tiết</h3>
              {!editing ? (
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div className="flex justify-between border-b border-gray-50 pb-2">
                    <span className="text-gray-500">Mã NV:</span>
                    <span className="font-medium text-gray-800">{employee.code}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-50 pb-2">
                    <span className="text-gray-500">Họ tên:</span>
                    <span className="font-medium text-gray-800">{employee.name}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-50 pb-2">
                    <span className="text-gray-500">Phòng ban:</span>
                    <span className="font-medium text-gray-800">{employee.department || "—"}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-50 pb-2">
                    <span className="text-gray-500">Chức vụ:</span>
                    <span className="font-medium text-gray-800">{employee.position || "—"}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-50 pb-2">
                    <span className="text-gray-500">Điện thoại:</span>
                    <span className="font-medium text-gray-800">{employee.phone || "—"}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-50 pb-2">
                    <span className="text-gray-500">Email:</span>
                    <span className="font-medium text-gray-800">{employee.email || "—"}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-50 pb-2">
                    <span className="text-gray-500">Ngày vào:</span>
                    <span className="font-medium text-gray-800">{employee.joinDate ? new Date(employee.joinDate).toLocaleDateString("vi-VN") : "—"}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-50 pb-2">
                    <span className="text-gray-500">Trạng thái:</span>
                    <span className="font-medium text-gray-800">{employee.status}</span>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">Họ tên *</label>
                    <input type="text" value={form.name || ""} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">Điện thoại</label>
                    <input type="text" value={form.phone || ""} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">Email</label>
                    <input type="email" value={form.email || ""} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">Phòng ban</label>
                    <select value={form.department || ""} onChange={(e) => setForm({ ...form, department: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                      <option value="Kinh doanh">Kinh doanh</option>
                      <option value="Kế toán">Kế toán</option>
                      <option value="Kỹ thuật">Kỹ thuật</option>
                      <option value="Hành chính">Hành chính</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">Chức vụ</label>
                    <input type="text" value={form.position || ""} onChange={(e) => setForm({ ...form, position: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">Trạng thái</label>
                    <select value={form.status || ""} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                      <option value="Đang làm">Đang làm</option>
                      <option value="Nghỉ phép">Nghỉ phép</option>
                      <option value="Đã nghỉ">Đã nghỉ</option>
                    </select>
                  </div>
                </div>
              )}
            </div>

            {/* Orders by this employee */}
            {employee.orders && employee.orders.length > 0 && (
              <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
                <h3 className="text-sm font-semibold text-gray-800 mb-4">Đơn hàng phụ trách ({employee.orders.length})</h3>
                <div className="space-y-2">
                  {employee.orders.map((order: any) => (
                    <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="text-xs font-medium text-blue-600">{order.code}</p>
                        <p className="text-[10px] text-gray-500">{order.customer?.name} • {order.vehicle ? `${order.vehicle.brand} ${order.vehicle.model}` : "Chưa ghép xe"}</p>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${order.status === "Đã giao" ? "bg-green-100 text-green-700" : order.status === "Mở" ? "bg-blue-100 text-blue-700" : "bg-purple-100 text-purple-700"}`}>
                        {order.status}
                      </span>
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
