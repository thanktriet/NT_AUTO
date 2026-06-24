"use client";

import { useState, useEffect } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { Search, Filter, Plus, Download, Eye, Edit, Trash2, ChevronLeft, ChevronRight, Paperclip } from "lucide-react";
import { api } from "@/lib/api";

const statusColors: Record<string, string> = {
  "Mở": "bg-blue-100 text-blue-700",
  "Đã ghép": "bg-purple-100 text-purple-700",
  "Hóa đơn": "bg-orange-100 text-orange-700",
  "Chờ giải ngân": "bg-yellow-100 text-yellow-700",
  "Đã giao": "bg-green-100 text-green-700",
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (statusFilter !== "all") params.set("status", statusFilter);
    params.set("page", String(page));
    params.set("limit", "10");

    setLoading(true);
    api.orders.list(params.toString()).then((res) => {
      setOrders(res.data);
      setTotal(res.total);
    }).finally(() => setLoading(false));
  }, [search, statusFilter, page]);

  const totalPages = Math.ceil(total / 10);

  const formatPrice = (val: string | null) => {
    if (!val) return "—";
    const num = parseInt(val);
    return num.toLocaleString("vi-VN") + " đ";
  };

  const getPaymentProgress = (order: any) => {
    if (!order.contractPrice || order.contractPrice === "0") return 0;
    const paid = order.payments?.reduce((sum: number, p: any) => sum + parseInt(p.amount), 0) || 0;
    return Math.round((paid / parseInt(order.contractPrice)) * 100);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <Header />
      <main className="ml-64 pt-16 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-gray-800">Quản lý đơn hàng</h2>
            <p className="text-xs text-gray-500">Tổng cộng {total} đơn hàng</p>
          </div>
          <a href="/orders/new" className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700">
            <Plus size={16} />
            Tạo đơn hàng
          </a>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm mb-4">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Tìm theo mã, khách hàng, xe, số khung..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                className="w-full pl-9 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
              className="px-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50"
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="Mở">Mở</option>
              <option value="Đã ghép">Đã ghép</option>
              <option value="Hóa đơn">Hóa đơn</option>
              <option value="Chờ giải ngân">Chờ giải ngân</option>
              <option value="Đã giao">Đã giao</option>
            </select>
            <button className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50">
              <Download size={14} />
              Xuất Excel
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          {loading ? (
            <div className="p-8 text-center text-sm text-gray-500">Đang tải...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[1100px]">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="px-3 py-3 text-[11px] font-medium text-gray-500 uppercase">Mã ĐH</th>
                    <th className="px-3 py-3 text-[11px] font-medium text-gray-500 uppercase">Khách hàng</th>
                    <th className="px-3 py-3 text-[11px] font-medium text-gray-500 uppercase">Xe</th>
                    <th className="px-3 py-3 text-[11px] font-medium text-gray-500 uppercase">Số khung</th>
                    <th className="px-3 py-3 text-[11px] font-medium text-gray-500 uppercase">Biển số</th>
                    <th className="px-3 py-3 text-[11px] font-medium text-gray-500 uppercase">Giá HĐ</th>
                    <th className="px-3 py-3 text-[11px] font-medium text-gray-500 uppercase">Thanh toán</th>
                    <th className="px-3 py-3 text-[11px] font-medium text-gray-500 uppercase">TVBH</th>
                    <th className="px-3 py-3 text-[11px] font-medium text-gray-500 uppercase">Trạng thái</th>
                    <th className="px-3 py-3 text-[11px] font-medium text-gray-500 uppercase">Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => {
                    const progress = getPaymentProgress(order);
                    return (
                      <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                        <td className="px-3 py-3 text-xs font-medium text-blue-600">
                          <a href={`/orders/${order.code}`}>{order.code}</a>
                        </td>
                        <td className="px-3 py-3">
                          <p className="text-xs font-medium text-gray-800">{order.customer?.name}</p>
                          <p className="text-[10px] text-gray-500">{order.customer?.phone}</p>
                        </td>
                        <td className="px-3 py-3">
                          {order.vehicle ? (
                            <>
                              <p className="text-xs font-medium text-gray-800">{order.vehicle.brand} {order.vehicle.model}</p>
                              <p className="text-[10px] text-gray-500">{order.vehicle.version}</p>
                            </>
                          ) : <span className="text-xs text-gray-400 italic">Chưa ghép</span>}
                        </td>
                        <td className="px-3 py-3 text-xs text-gray-600 font-mono">
                          {order.vehicleVin || <span className="text-gray-400 italic">—</span>}
                        </td>
                        <td className="px-3 py-3 text-xs text-gray-700 font-medium">
                          {order.licensePlate || <span className="text-gray-400">—</span>}
                        </td>
                        <td className="px-3 py-3 text-xs font-medium text-gray-800">{formatPrice(order.contractPrice)}</td>
                        <td className="px-3 py-3">
                          <div className="w-16">
                            <div className="flex items-center justify-between mb-0.5">
                              <span className="text-[10px] font-medium text-gray-700">{progress}%</span>
                            </div>
                            <div className="w-full bg-gray-100 rounded-full h-1.5">
                              <div className={`h-1.5 rounded-full ${progress === 100 ? "bg-green-500" : "bg-blue-500"}`} style={{ width: `${progress}%` }}></div>
                            </div>
                          </div>
                        </td>
                        <td className="px-3 py-3 text-xs text-gray-600">{order.employee?.name || "—"}</td>
                        <td className="px-3 py-3">
                          <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium ${statusColors[order.status] || "bg-gray-100 text-gray-600"}`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="px-3 py-3">
                          <div className="flex items-center gap-1">
                            <a href={`/orders/${order.code}`} className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
                              <Eye size={14} />
                            </a>
                            <button className="p-1.5 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg">
                              <Edit size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                  {orders.length === 0 && (
                    <tr><td colSpan={10} className="px-4 py-8 text-center text-xs text-gray-500">Không tìm thấy đơn hàng</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {totalPages > 1 && (
            <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
              <p className="text-xs text-gray-500">Trang {page}/{totalPages} — {total} đơn hàng</p>
              <div className="flex items-center gap-1">
                <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="p-1.5 border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50">
                  <ChevronLeft size={14} className="text-gray-500" />
                </button>
                <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="p-1.5 border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50">
                  <ChevronRight size={14} className="text-gray-500" />
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
