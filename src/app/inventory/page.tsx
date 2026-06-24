"use client";

import { useState, useEffect } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { Search, Plus, Download, Eye, Edit, Car, Gauge, MapPin } from "lucide-react";
import { api } from "@/lib/api";

const statusColors: Record<string, string> = {
  "Có sẵn": "bg-green-100 text-green-700",
  "Đã đặt": "bg-yellow-100 text-yellow-700",
  "Đã bán": "bg-blue-100 text-blue-700",
  "Bảo dưỡng": "bg-orange-100 text-orange-700",
};

export default function InventoryPage() {
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [view, setView] = useState<"grid" | "table">("grid");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);

    setLoading(true);
    api.vehicles.list(params.toString()).then((data) => {
      setVehicles(data);
    }).finally(() => setLoading(false));
  }, [search]);

  const formatPrice = (val: string | null) => {
    if (!val) return "—";
    return parseInt(val).toLocaleString("vi-VN") + " đ";
  };

  const stats = {
    available: vehicles.filter(v => v.status === "Có sẵn").length,
    reserved: vehicles.filter(v => v.status === "Đã đặt").length,
    sold: vehicles.filter(v => v.status === "Đã bán").length,
    maintenance: vehicles.filter(v => v.status === "Bảo dưỡng").length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <Header />
      <main className="ml-64 pt-16 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-gray-800">Kho xe</h2>
            <p className="text-xs text-gray-500">Tổng cộng {vehicles.length} xe</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50">
              <Download size={14} />
              Xuất Excel
            </button>
            <a href="/inventory/import" className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700">
              <Plus size={16} />
              Nhập kho
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm text-center">
            <p className="text-2xl font-bold text-green-600">{stats.available}</p>
            <p className="text-xs text-gray-500 mt-1">Có sẵn</p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm text-center">
            <p className="text-2xl font-bold text-yellow-600">{stats.reserved}</p>
            <p className="text-xs text-gray-500 mt-1">Đã đặt</p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm text-center">
            <p className="text-2xl font-bold text-blue-600">{stats.sold}</p>
            <p className="text-xs text-gray-500 mt-1">Đã bán</p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm text-center">
            <p className="text-2xl font-bold text-orange-600">{stats.maintenance}</p>
            <p className="text-xs text-gray-500 mt-1">Bảo dưỡng</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm mb-4">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Tìm theo tên xe, hãng, VIN..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
              <button onClick={() => setView("grid")} className={`px-3 py-2 text-xs ${view === "grid" ? "bg-blue-600 text-white" : "text-gray-600 hover:bg-gray-50"}`}>Lưới</button>
              <button onClick={() => setView("table")} className={`px-3 py-2 text-xs ${view === "table" ? "bg-blue-600 text-white" : "text-gray-600 hover:bg-gray-50"}`}>Bảng</button>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="bg-white rounded-xl p-8 text-center text-sm text-gray-500">Đang tải...</div>
        ) : view === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {vehicles.map((vehicle) => (
              <div key={vehicle.vin} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden hover:border-blue-200 transition-colors group cursor-pointer" onClick={() => window.location.href = `/inventory/${vehicle.vin}`}>
                <div className="h-36 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                  <Car size={40} className="text-gray-400 group-hover:text-blue-400 transition-colors" />
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] text-gray-400 font-mono">{vehicle.vin}</span>
                    <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium ${statusColors[vehicle.status]}`}>
                      {vehicle.status}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-gray-800">{vehicle.brand} {vehicle.model}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{vehicle.colorExterior} • {vehicle.year}</p>
                  <div className="flex items-center gap-3 mt-2 text-[11px] text-gray-500">
                    <span className="flex items-center gap-1"><Gauge size={12} />{vehicle.km} km</span>
                  </div>
                  <div className="flex items-center gap-1 mt-2 text-[11px] text-gray-500">
                    <MapPin size={11} />
                    <span>{vehicle.location?.name || "Chưa xác định"}</span>
                  </div>
                  <p className="text-sm font-bold text-blue-600 mt-3">{formatPrice(vehicle.priceImport || vehicle.priceList)}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-4 py-3 text-[11px] font-medium text-gray-500 uppercase">VIN (Số khung)</th>
                  <th className="px-4 py-3 text-[11px] font-medium text-gray-500 uppercase">Xe</th>
                  <th className="px-4 py-3 text-[11px] font-medium text-gray-500 uppercase">Màu</th>
                  <th className="px-4 py-3 text-[11px] font-medium text-gray-500 uppercase">Giá bán</th>
                  <th className="px-4 py-3 text-[11px] font-medium text-gray-500 uppercase">Nguồn xe</th>
                  <th className="px-4 py-3 text-[11px] font-medium text-gray-500 uppercase">Vị trí</th>
                  <th className="px-4 py-3 text-[11px] font-medium text-gray-500 uppercase">Trạng thái</th>
                  <th className="px-4 py-3 text-[11px] font-medium text-gray-500 uppercase">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {vehicles.map((v) => (
                  <tr key={v.vin} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="px-4 py-3 text-xs font-medium text-blue-600 font-mono">{v.vin}</td>
                    <td className="px-4 py-3 text-xs font-medium text-gray-800">{v.brand} {v.model} {v.version || ""}</td>
                    <td className="px-4 py-3 text-xs text-gray-600">{v.colorExterior}</td>
                    <td className="px-4 py-3 text-xs font-medium text-gray-800">{formatPrice(v.priceImport || v.priceList)}</td>
                    <td className="px-4 py-3 text-xs text-gray-600">{v.importSource || "—"}</td>
                    <td className="px-4 py-3 text-xs text-gray-600">{v.location?.name || "—"}</td>
                    <td className="px-4 py-3"><span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium ${statusColors[v.status]}`}>{v.status}</span></td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <a href={`/inventory/${v.vin}`} className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"><Eye size={14} /></a>
                        <a href={`/inventory/${v.vin}?edit=1`} className="p-1.5 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg"><Edit size={14} /></a>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
