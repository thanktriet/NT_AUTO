"use client";

import { useState, useEffect } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { Car, FileText, Truck, DollarSign, TrendingUp, Trophy, Eye } from "lucide-react";
import { api } from "@/lib/api";

export default function Home() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.dashboard().then(setData).finally(() => setLoading(false));
  }, []);

  const formatPrice = (val: string | number) => {
    const num = typeof val === "string" ? parseInt(val) : val;
    if (num >= 1000000000) return (num / 1000000000).toFixed(1) + " tỷ";
    if (num >= 1000000) return (num / 1000000).toFixed(0) + " triệu";
    return num.toLocaleString("vi-VN") + " đ";
  };

  const statusColors: Record<string, string> = {
    "Mở": "bg-blue-100 text-blue-700",
    "Đã ghép": "bg-purple-100 text-purple-700",
    "Hóa đơn": "bg-orange-100 text-orange-700",
    "Chờ giải ngân": "bg-yellow-100 text-yellow-700",
    "Đã giao": "bg-green-100 text-green-700",
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Sidebar />
        <Header />
        <main className="ml-64 pt-16 p-6">
          <div className="text-center text-sm text-gray-500 mt-20">Đang tải...</div>
        </main>
      </div>
    );
  }

  const stats = data?.stats || {};
  const ordersByStatus = data?.ordersByStatus || [];
  const recentOrders = data?.recentOrders || [];
  const topEmployees = data?.topEmployees || [];

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <Header />
      <main className="ml-64 pt-16 p-6">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-800">Tổng quan</h2>
          <p className="text-xs text-gray-500">Chào mừng trở lại! Đây là tổng quan hoạt động kinh doanh.</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 mb-1">Tổng xe</p>
                <p className="text-xl font-bold text-gray-900">{stats.totalVehicles || 0}</p>
              </div>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-blue-50">
                <Car size={22} className="text-blue-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 mb-1">Xe có sẵn</p>
                <p className="text-xl font-bold text-gray-900">{stats.availableVehicles || 0}</p>
              </div>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-green-50">
                <Truck size={22} className="text-green-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 mb-1">Đơn hàng</p>
                <p className="text-xl font-bold text-gray-900">{stats.totalOrders || 0}</p>
              </div>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-purple-50">
                <FileText size={22} className="text-purple-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 mb-1">Khách hàng</p>
                <p className="text-xl font-bold text-gray-900">{stats.totalCustomers || 0}</p>
              </div>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-orange-50">
                <TrendingUp size={22} className="text-orange-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 mb-1">Doanh thu</p>
                <p className="text-xl font-bold text-gray-900">{formatPrice(stats.totalRevenue || 0)}</p>
              </div>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-rose-50">
                <DollarSign size={22} className="text-rose-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Orders by status + Top employees */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6">
          {/* Order status breakdown */}
          <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm lg:col-span-2">
            <h3 className="text-sm font-semibold text-gray-800 mb-4">Đơn hàng theo trạng thái</h3>
            <div className="grid grid-cols-5 gap-3">
              {["Mở", "Đã ghép", "Hóa đơn", "Chờ giải ngân", "Đã giao"].map((status) => {
                const count = ordersByStatus.find((s: any) => s.status === status)?._count || 0;
                return (
                  <div key={status} className="text-center p-3 bg-gray-50 rounded-lg">
                    <p className="text-lg font-bold text-gray-800">{count}</p>
                    <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium mt-1 ${statusColors[status]}`}>{status}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Top sales staff */}
          <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Trophy size={16} className="text-yellow-500" />
              <h3 className="text-sm font-semibold text-gray-800">Top TVBH</h3>
            </div>
            <div className="space-y-3">
              {topEmployees.map((emp: any, index: number) => (
                <div key={emp.id} className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${index === 0 ? "bg-yellow-100 text-yellow-700" : index === 1 ? "bg-gray-100 text-gray-700" : "bg-orange-100 text-orange-700"}`}>
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-medium text-gray-800">{emp.name}</p>
                    <p className="text-[10px] text-gray-500">{emp._count?.orders || 0} đơn</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent orders */}
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm mt-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-800">Đơn hàng gần đây</h3>
            <a href="/orders" className="text-xs text-blue-600 hover:underline">Xem tất cả</a>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-[11px] font-medium text-gray-500 pb-2 uppercase">Mã ĐH</th>
                <th className="text-[11px] font-medium text-gray-500 pb-2 uppercase">Khách hàng</th>
                <th className="text-[11px] font-medium text-gray-500 pb-2 uppercase">Xe</th>
                <th className="text-[11px] font-medium text-gray-500 pb-2 uppercase">TVBH</th>
                <th className="text-[11px] font-medium text-gray-500 pb-2 uppercase">Trạng thái</th>
                <th className="text-[11px] font-medium text-gray-500 pb-2 uppercase"></th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order: any) => (
                <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="py-2.5 text-xs font-medium text-blue-600">
                    <a href={`/orders/${order.code}`}>{order.code}</a>
                  </td>
                  <td className="py-2.5 text-xs text-gray-800">{order.customer?.name}</td>
                  <td className="py-2.5 text-xs text-gray-600">
                    {order.vehicle ? `${order.vehicle.brand} ${order.vehicle.model}` : "Chưa ghép"}
                  </td>
                  <td className="py-2.5 text-xs text-gray-600">{order.employee?.name || "—"}</td>
                  <td className="py-2.5">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium ${statusColors[order.status] || "bg-gray-100 text-gray-600"}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="py-2.5">
                    <a href={`/orders/${order.code}`} className="p-1.5 text-gray-400 hover:text-blue-600 inline-flex">
                      <Eye size={14} />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
