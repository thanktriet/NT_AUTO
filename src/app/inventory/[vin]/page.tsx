"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { ArrowLeft, Edit, Save, X, Car, MapPin, Fuel, Gauge, Calendar } from "lucide-react";
import { api } from "@/lib/api";

export default function VehicleDetailPage() {
  const params = useParams();
  const router = useRouter();
  const vin = params.vin as string;

  const [vehicle, setVehicle] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<any>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (vin) {
      api.vehicles.get(vin).then((data) => {
        setVehicle(data);
        setForm(data);
      }).finally(() => setLoading(false));
    }
  }, [vin]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const updated = await api.vehicles.update(vin, {
        brand: form.brand,
        model: form.model,
        version: form.version,
        colorExterior: form.colorExterior,
        colorInterior: form.colorInterior,
        year: form.year,
        engineNumber: form.engineNumber,
        fuel: form.fuel,
        km: form.km,
        importSource: form.importSource,
        status: form.status,
      });
      setVehicle({ ...vehicle, ...updated });
      setEditing(false);
    } catch (err) {
      alert("Lỗi: " + (err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const formatPrice = (val: string | null) => {
    if (!val || val === "0") return "—";
    return parseInt(val).toLocaleString("vi-VN") + " đ";
  };

  if (loading) {
    return (<div className="min-h-screen bg-gray-50"><Sidebar /><Header /><main className="ml-64 pt-16 p-6"><div className="text-center text-sm text-gray-500 mt-20">Đang tải...</div></main></div>);
  }

  if (!vehicle) {
    return (<div className="min-h-screen bg-gray-50"><Sidebar /><Header /><main className="ml-64 pt-16 p-6"><div className="text-center text-sm text-gray-500 mt-20">Không tìm thấy xe</div></main></div>);
  }

  const statusColors: Record<string, string> = {
    "Có sẵn": "bg-green-100 text-green-700",
    "Đã đặt": "bg-yellow-100 text-yellow-700",
    "Đã bán": "bg-blue-100 text-blue-700",
    "Bảo dưỡng": "bg-orange-100 text-orange-700",
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <Header />
      <main className="ml-64 pt-16 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <button onClick={() => router.push("/inventory")} className="p-2 hover:bg-gray-100 rounded-lg">
              <ArrowLeft size={18} className="text-gray-600" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-800">{vehicle.brand} {vehicle.model} {vehicle.version || ""}</h2>
                <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium ${statusColors[vehicle.status] || "bg-gray-100 text-gray-600"}`}>{vehicle.status}</span>
              </div>
              <p className="text-xs text-gray-500 font-mono">{vehicle.vin}</p>
            </div>
          </div>
          {!editing ? (
            <button onClick={() => setEditing(true)} className="flex items-center gap-2 px-4 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50">
              <Edit size={14} /> Chỉnh sửa
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button onClick={() => { setEditing(false); setForm(vehicle); }} className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50"><X size={14} /> Hủy</button>
              <button onClick={handleSave} disabled={saving} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 disabled:opacity-50"><Save size={14} /> {saving ? "Đang lưu..." : "Lưu"}</button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Vehicle image placeholder */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
              <Car size={60} className="text-gray-400" />
            </div>
            <div className="p-5">
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-xs text-gray-600">
                  <MapPin size={14} className="text-gray-400" />
                  <span>{vehicle.location?.name || "Chưa xác định"}</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-600">
                  <Fuel size={14} className="text-gray-400" />
                  <span>{vehicle.fuel || "—"}</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-600">
                  <Gauge size={14} className="text-gray-400" />
                  <span>{vehicle.km || 0} km</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-600">
                  <Calendar size={14} className="text-gray-400" />
                  <span>Nhập: {vehicle.importDate ? new Date(vehicle.importDate).toLocaleDateString("vi-VN") : "—"}</span>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-2 gap-3">
                <div className="bg-gray-50 rounded-lg p-3 text-center">
                  <p className="text-xs text-gray-500">Giá nhập</p>
                  <p className="text-sm font-bold text-gray-800 mt-1">{formatPrice(vehicle.priceImport)}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3 text-center">
                  <p className="text-xs text-gray-500">Giá niêm yết</p>
                  <p className="text-sm font-bold text-blue-600 mt-1">{formatPrice(vehicle.priceList)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
              <h3 className="text-sm font-semibold text-gray-800 mb-4">Thông tin chi tiết</h3>
              {!editing ? (
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div className="flex justify-between border-b border-gray-50 pb-2"><span className="text-gray-500">VIN (Số khung):</span><span className="font-medium text-gray-800 font-mono">{vehicle.vin}</span></div>
                  <div className="flex justify-between border-b border-gray-50 pb-2"><span className="text-gray-500">Hãng xe:</span><span className="font-medium text-gray-800">{vehicle.brand}</span></div>
                  <div className="flex justify-between border-b border-gray-50 pb-2"><span className="text-gray-500">Dòng xe:</span><span className="font-medium text-gray-800">{vehicle.model}</span></div>
                  <div className="flex justify-between border-b border-gray-50 pb-2"><span className="text-gray-500">Phiên bản:</span><span className="font-medium text-gray-800">{vehicle.version || "—"}</span></div>
                  <div className="flex justify-between border-b border-gray-50 pb-2"><span className="text-gray-500">Màu ngoại thất:</span><span className="font-medium text-gray-800">{vehicle.colorExterior}</span></div>
                  <div className="flex justify-between border-b border-gray-50 pb-2"><span className="text-gray-500">Màu nội thất:</span><span className="font-medium text-gray-800">{vehicle.colorInterior || "—"}</span></div>
                  <div className="flex justify-between border-b border-gray-50 pb-2"><span className="text-gray-500">Năm SX:</span><span className="font-medium text-gray-800">{vehicle.year}</span></div>
                  <div className="flex justify-between border-b border-gray-50 pb-2"><span className="text-gray-500">Số máy:</span><span className="font-medium text-gray-800 font-mono">{vehicle.engineNumber || "—"}</span></div>
                  <div className="flex justify-between border-b border-gray-50 pb-2"><span className="text-gray-500">Nhiên liệu:</span><span className="font-medium text-gray-800">{vehicle.fuel || "—"}</span></div>
                  <div className="flex justify-between border-b border-gray-50 pb-2"><span className="text-gray-500">Nguồn xe:</span><span className="font-medium text-gray-800">{vehicle.importSource || "—"}</span></div>
                  <div className="flex justify-between border-b border-gray-50 pb-2"><span className="text-gray-500">Km ODO:</span><span className="font-medium text-gray-800">{vehicle.km} km</span></div>
                  <div className="flex justify-between border-b border-gray-50 pb-2"><span className="text-gray-500">Trạng thái:</span><span className="font-medium text-gray-800">{vehicle.status}</span></div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="block text-xs font-medium text-gray-600 mb-1">Hãng xe</label><input type="text" value={form.brand || ""} onChange={(e) => setForm({...form, brand: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
                  <div><label className="block text-xs font-medium text-gray-600 mb-1">Dòng xe</label><input type="text" value={form.model || ""} onChange={(e) => setForm({...form, model: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
                  <div><label className="block text-xs font-medium text-gray-600 mb-1">Phiên bản</label><input type="text" value={form.version || ""} onChange={(e) => setForm({...form, version: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
                  <div><label className="block text-xs font-medium text-gray-600 mb-1">Màu ngoại thất</label><input type="text" value={form.colorExterior || ""} onChange={(e) => setForm({...form, colorExterior: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
                  <div><label className="block text-xs font-medium text-gray-600 mb-1">Màu nội thất</label><input type="text" value={form.colorInterior || ""} onChange={(e) => setForm({...form, colorInterior: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
                  <div><label className="block text-xs font-medium text-gray-600 mb-1">Nhiên liệu</label>
                    <select value={form.fuel || ""} onChange={(e) => setForm({...form, fuel: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white"><option>Xăng</option><option>Dầu</option><option>Điện</option><option>Hybrid</option></select></div>
                  <div><label className="block text-xs font-medium text-gray-600 mb-1">Nguồn xe</label>
                    <select value={form.importSource || ""} onChange={(e) => setForm({...form, importSource: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white"><option value="">—</option><option>Nhà máy / Hãng</option><option>Đại lý khác</option><option>Nhập khẩu</option></select></div>
                  <div><label className="block text-xs font-medium text-gray-600 mb-1">Trạng thái</label>
                    <select value={form.status || ""} onChange={(e) => setForm({...form, status: e.target.value})} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white"><option>Có sẵn</option><option>Đã đặt</option><option>Đã bán</option><option>Bảo dưỡng</option></select></div>
                </div>
              )}
            </div>

            {/* Linked order */}
            {vehicle.order && (
              <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
                <h3 className="text-sm font-semibold text-gray-800 mb-4">Đơn hàng liên kết</h3>
                <div className="p-3 bg-gray-50 rounded-lg flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-blue-600">{vehicle.order.code}</p>
                    <p className="text-[10px] text-gray-500">Khách: {vehicle.order.customer?.name || "—"}</p>
                  </div>
                  <a href={`/orders/${vehicle.order.code}`} className="text-xs text-blue-600 hover:underline">Xem đơn →</a>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
