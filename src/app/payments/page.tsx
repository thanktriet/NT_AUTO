"use client";

import { useState, useEffect } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { Search, CheckCircle2, Clock, AlertCircle, DollarSign } from "lucide-react";
import { api } from "@/lib/api";

const statusConfig: Record<string, { color: string; icon: React.ReactNode }> = {
  "Đã giao": { color: "bg-green-100 text-green-700", icon: <CheckCircle2 size={12} /> },
  "Hóa đơn": { color: "bg-orange-100 text-orange-700", icon: <Clock size={12} /> },
  "Chờ giải ngân": { color: "bg-yellow-100 text-yellow-700", icon: <AlertCircle size={12} /> },
  "Đã ghép": { color: "bg-purple-100 text-purple-700", icon: <Clock size={12} /> },
  "Mở": { color: "bg-blue-100 text-blue-700", icon: <DollarSign size={12} /> },
};

export default function PaymentsPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.orders.list("limit=50").then((res) => {
      setOrders(res.data);
    }).finally(() => setLoading(false));
  }, []);

  const formatPrice = (val: string | null) => {
    if (!val || val === "0") return "0 đ";
    return parseInt(val).toLocaleString("vi-VN") + " đ";
  };

  const getPaymentInfo = (order: any) => {
    const total = parseInt(order.contractPrice || "0");
    const paid = order.payments?.reduce((sum: number, p: any) => sum + parseInt(p.amount), 0) || 0;
    const remaining = Math.max(0, total - paid);
    const progress = total > 0 ? Math.round((paid / total) * 100) : 0;
    return { total, paid, remaining, progress };
  };

  const totalValue = orders.reduce((sum, o) => sum + parseInt(o.contractPrice || "0"), 0);
  const totalPaid = orders.reduce((sum, o) => sum + (o.payments?.reduce((s: number, p: any) => s + parseInt(p.amount), 0) || 0), 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <Header />
      <main className="ml-64 pt-16 p-6">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-800">Tiến độ thanh toán</h2>
          <p className="text-xs text-gray-500">Theo dõi tiến độ thanh toán của tất cả đơn hàng</p>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
            <p className="text-xs text-gray-500">Tổng giá trị HĐ</p>
            <p className="text-lg font-bold text-gray-800 mt-1">{formatPrice(String(totalValue))}</p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
            <p className="text-xs text-gray-500">Đã thu</p>
            <p className="text-lg font-bold text-green-600 mt-1">{formatPrice(String(totalPaid))}</p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
            <p className="text-xs text-gray-500">Còn lại</p>
            <p className="text-lg font-bold text-orange-600 mt-1">{formatPrice(String(totalValue - totalPaid))}</p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
            <p className="text-xs text-gray-500">Tổng đơn</p>
            <p className="text-lg font-bold text-blue-600 mt-1">{orders.length}</p>
          </div>
        </div>

        {loading ? (
          <div className="bg-white rounded-xl p-8 text-center text-sm text-gray-500">Đang tải...</div>
        ) : (
          <div className="space-y-3">
            {orders.map((order) => {
              const info = getPaymentInfo(order);
              return (
                <div key={order.id} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-blue-200 transition-colors">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <a href={`/orders/${order.code}`} className="text-xs font-bold text-blue-600 hover:underline">{order.code}</a>
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium ${statusConfig[order.status]?.color || "bg-gray-100 text-gray-600"}`}>
                          {statusConfig[order.status]?.icon}
                          {order.status}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-gray-800">{order.customer?.name}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{order.vehicle ? `${order.vehicle.brand} ${order.vehicle.model} ${order.vehicle.version || ""}` : "Chưa ghép xe"}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500">Giá trị HĐ</p>
                      <p className="text-sm font-bold text-gray-800">{formatPrice(order.contractPrice)}</p>
                    </div>
                  </div>

                  {/* Progress */}
                  <div className="mb-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-gray-500">Tiến độ thanh toán</span>
                      <span className="text-xs font-semibold text-blue-600">{info.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2.5">
                      <div className={`h-2.5 rounded-full ${info.progress === 100 ? "bg-green-500" : "bg-blue-500"}`} style={{ width: `${info.progress}%` }}></div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-xs">
                    <div>
                      <p className="text-gray-500">Đã thanh toán</p>
                      <p className="font-medium text-green-700 mt-0.5">{formatPrice(String(info.paid))}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Còn lại</p>
                      <p className="font-medium text-orange-700 mt-0.5">{formatPrice(String(info.remaining))}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Hình thức</p>
                      <p className={`font-medium mt-0.5 ${order.paymentMethod === "Vay ngân hàng" ? "text-orange-600" : "text-gray-700"}`}>{order.paymentMethod}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
