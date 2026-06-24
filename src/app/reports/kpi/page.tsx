"use client";

import { useState, useEffect } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { TrendingUp, TrendingDown, Target, Users, Car, DollarSign, Trophy } from "lucide-react";
import { api } from "@/lib/api";

export default function KpiPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/reports/kpi").then(r => r.json()).then(setData).finally(() => setLoading(false));
  }, []);

  const formatPrice = (val: number) => {
    if (val >= 1000000000) return (val / 1000000000).toFixed(1) + " tỷ";
    if (val >= 1000000) return (val / 1000000).toFixed(0) + " triệu";
    return val.toLocaleString("vi-VN") + " đ";
  };

  const getChange = (current: number, previous: number) => {
    if (previous === 0) return { value: current > 0 ? "+100%" : "0", positive: current > 0 };
    const change = Math.round(((current - previous) / previous) * 100);
    return { value: `${change >= 0 ? "+" : ""}${change}%`, positive: change >= 0 };
  };

  if (loading) {
    return (<div className="min-h-screen bg-gray-50"><Sidebar /><Header /><main className="ml-64 pt-16 p-6"><div className="text-center text-sm text-gray-500 mt-20">Đang tải...</div></main></div>);
  }

  const kpi = data?.kpi || {};
  const topEmployees = data?.topEmployees || [];
  const ordersByStatus = data?.ordersByStatus || [];

  const revenueChange = getChange(kpi.revenue?.current || 0, kpi.revenue?.previous || 0);
  const ordersChange = getChange(kpi.orders?.current || 0, kpi.orders?.previous || 0);
  const vehiclesChange = getChange(kpi.vehiclesSold?.current || 0, kpi.vehiclesSold?.previous || 0);
  const customersChange = getChange(kpi.newCustomers?.current || 0, kpi.newCustomers?.previous || 0);

  const statusColors: Record<string, string> = {
    "Mở": "bg-blue-100 text-blue-700",
    "Đã ghép": "bg-purple-100 text-purple-700",
    "Hóa đơn": "bg-orange-100 text-orange-700",
    "Chờ giải ngân": "bg-yellow-100 text-yellow-700",
    "Đã giao": "bg-green-100 text-green-700",
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <Header />
      <main className="ml-64 pt-16 p-6">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-800">Dashboard chỉ tiêu</h2>
          <p className="text-xs text-gray-500">Theo dõi KPI và hiệu suất kinh doanh tháng này</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Doanh thu tháng</p>
                <p className="text-xl font-bold text-gray-800 mt-1">{formatPrice(kpi.revenue?.current || 0)}</p>
                <div className="flex items-center gap-1 mt-1">
                  {revenueChange.positive ? <TrendingUp size={12} className="text-green-600" /> : <TrendingDown size={12} className="text-red-600" />}
                  <span className={`text-xs ${revenueChange.positive ? "text-green-600" : "text-red-600"}`}>{revenueChange.value} vs tháng trước</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center"><DollarSign size={20} className="text-blue-600" /></div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Đơn hàng tháng</p>
                <p className="text-xl font-bold text-gray-800 mt-1">{kpi.orders?.current || 0}</p>
                <div className="flex items-center gap-1 mt-1">
                  {ordersChange.positive ? <TrendingUp size={12} className="text-green-600" /> : <TrendingDown size={12} className="text-red-600" />}
                  <span className={`text-xs ${ordersChange.positive ? "text-green-600" : "text-red-600"}`}>{ordersChange.value} vs tháng trước</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center"><Car size={20} className="text-emerald-600" /></div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Xe đã giao</p>
                <p className="text-xl font-bold text-gray-800 mt-1">{kpi.vehiclesSold?.current || 0}</p>
                <div className="flex items-center gap-1 mt-1">
                  {vehiclesChange.positive ? <TrendingUp size={12} className="text-green-600" /> : <TrendingDown size={12} className="text-red-600" />}
                  <span className={`text-xs ${vehiclesChange.positive ? "text-green-600" : "text-red-600"}`}>{vehiclesChange.value} vs tháng trước</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center"><Target size={20} className="text-purple-600" /></div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">KH mới tháng</p>
                <p className="text-xl font-bold text-gray-800 mt-1">{kpi.newCustomers?.current || 0}</p>
                <div className="flex items-center gap-1 mt-1">
                  {customersChange.positive ? <TrendingUp size={12} className="text-green-600" /> : <TrendingDown size={12} className="text-red-600" />}
                  <span className={`text-xs ${customersChange.positive ? "text-green-600" : "text-red-600"}`}>{customersChange.value} vs tháng trước</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center"><Users size={20} className="text-orange-600" /></div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Top employees */}
          <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Trophy size={16} className="text-yellow-500" />
              <h3 className="text-sm font-semibold text-gray-800">Bảng xếp hạng TVBH tháng này</h3>
            </div>
            <div className="space-y-3">
              {topEmployees.map((emp: any, index: number) => (
                <div key={emp.id} className="flex items-center gap-3">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${index === 0 ? "bg-yellow-100 text-yellow-700" : index === 1 ? "bg-gray-100 text-gray-700" : index === 2 ? "bg-orange-100 text-orange-700" : "bg-gray-50 text-gray-500"}`}>
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-medium text-gray-800">{emp.name}</p>
                    <p className="text-[10px] text-gray-500">{emp.ordersCount} đơn • {formatPrice(emp.revenue)}</p>
                  </div>
                </div>
              ))}
              {topEmployees.length === 0 && <p className="text-xs text-gray-500 italic">Chưa có dữ liệu tháng này</p>}
            </div>
          </div>

          {/* Orders by status */}
          <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-800 mb-4">Đơn hàng theo trạng thái</h3>
            <div className="space-y-3">
              {["Mở", "Đã ghép", "Hóa đơn", "Chờ giải ngân", "Đã giao"].map((status) => {
                const count = ordersByStatus.find((s: any) => s.status === status)?._count || 0;
                const total = ordersByStatus.reduce((sum: number, s: any) => sum + s._count, 0) || 1;
                const percent = Math.round((count / total) * 100);
                return (
                  <div key={status} className="flex items-center gap-3">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium w-24 text-center ${statusColors[status]}`}>{status}</span>
                    <div className="flex-1 bg-gray-100 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${percent}%` }}></div>
                    </div>
                    <span className="text-xs font-medium text-gray-700 w-8 text-right">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
