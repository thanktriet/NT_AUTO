"use client";

import { useState, useEffect } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Download, TrendingUp, Calendar } from "lucide-react";

export default function RevenuePage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setLoading(true);
    fetch(`/api/reports/revenue?year=${year}`).then(r => r.json()).then(setData).finally(() => setLoading(false));
  }, [year]);

  const formatPrice = (val: number) => {
    if (val >= 1000000000) return (val / 1000000000).toFixed(1) + " tỷ";
    if (val >= 1000000) return (val / 1000000).toFixed(0) + " triệu";
    return val.toLocaleString("vi-VN") + " đ";
  };

  const formatChartPrice = (val: string | null) => {
    if (!val || val === "0") return "—";
    return parseInt(val).toLocaleString("vi-VN") + " đ";
  };

  if (loading) {
    return (<div className="min-h-screen bg-gray-50"><Sidebar /><Header /><main className="ml-64 pt-16 p-6"><div className="text-center text-sm text-gray-500 mt-20">Đang tải...</div></main></div>);
  }

  const monthlyRevenue = data?.monthlyRevenue || [];
  const chartData = monthlyRevenue.map((m: any) => ({ ...m, revenue: m.revenue / 1000000 }));

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <Header />
      <main className="ml-64 pt-16 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-gray-800">Báo cáo doanh thu</h2>
            <p className="text-xs text-gray-500">Phân tích doanh thu năm {year}</p>
          </div>
          <div className="flex items-center gap-2">
            <select value={year} onChange={(e) => setYear(parseInt(e.target.value))} className="px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white">
              <option value={2024}>Năm 2024</option>
              <option value={2025}>Năm 2025</option>
            </select>
            <button className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50">
              <Download size={14} /> Xuất báo cáo
            </button>
          </div>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp size={16} className="text-blue-600" />
              <p className="text-xs text-gray-500">Tổng doanh thu năm</p>
            </div>
            <p className="text-2xl font-bold text-gray-800">{formatPrice(data?.totalRevenue || 0)}</p>
          </div>
          <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <Calendar size={16} className="text-purple-600" />
              <p className="text-xs text-gray-500">Tổng đơn hàng năm</p>
            </div>
            <p className="text-2xl font-bold text-gray-800">{data?.totalOrders || 0} đơn</p>
          </div>
          <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp size={16} className="text-emerald-600" />
              <p className="text-xs text-gray-500">Trung bình/tháng</p>
            </div>
            <p className="text-2xl font-bold text-gray-800">{formatPrice(Math.round((data?.totalRevenue || 0) / 12))}</p>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm mb-6">
          <h3 className="text-sm font-semibold text-gray-800 mb-4">Doanh thu theo tháng (triệu đ)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData} barSize={30}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #e5e7eb", fontSize: "12px" }} formatter={(value) => [`${Number(value).toLocaleString()} triệu`, "Doanh thu"]} />
              <Bar dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top deals */}
        {data?.topDeals && data.topDeals.length > 0 && (
          <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-800 mb-4">Top giao dịch lớn nhất</h3>
            <table className="w-full text-left">
              <thead className="border-b border-gray-100">
                <tr>
                  <th className="pb-2 text-[11px] font-medium text-gray-500 uppercase">#</th>
                  <th className="pb-2 text-[11px] font-medium text-gray-500 uppercase">Khách hàng</th>
                  <th className="pb-2 text-[11px] font-medium text-gray-500 uppercase">Xe</th>
                  <th className="pb-2 text-[11px] font-medium text-gray-500 uppercase">Giá trị</th>
                  <th className="pb-2 text-[11px] font-medium text-gray-500 uppercase">TVBH</th>
                </tr>
              </thead>
              <tbody>
                {data.topDeals.map((deal: any, index: number) => (
                  <tr key={deal.id} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="py-3 text-xs font-bold text-gray-400">{index + 1}</td>
                    <td className="py-3 text-xs font-medium text-gray-800">{deal.customer?.name}</td>
                    <td className="py-3 text-xs text-gray-600">{deal.vehicle ? `${deal.vehicle.brand} ${deal.vehicle.model}` : "—"}</td>
                    <td className="py-3 text-xs font-semibold text-blue-600">{formatChartPrice(deal.contractPrice)}</td>
                    <td className="py-3 text-xs text-gray-600">{deal.employee?.name || "—"}</td>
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
