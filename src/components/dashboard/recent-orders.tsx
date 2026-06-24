"use client";

import { Eye } from "lucide-react";

interface RecentOrder {
  id: string;
  customer: string;
  phone: string;
  vehicle: string;
  version: string;
  value: string;
  date: string;
  staff: string;
  status: "Mở" | "Đã ghép" | "Hóa đơn" | "Chờ giải ngân" | "Đã giao";
}

const orders: RecentOrder[] = [
  { id: "DH010", customer: "Lý Thị Mỹ", phone: "0921 098 765", vehicle: "Hyundai Tucson", version: "2.0 ĐB", value: "850.000.000 đ", date: "23/03/2024", staff: "Lê Văn Hải", status: "Hóa đơn" },
  { id: "DH009", customer: "Ngô Quốc Khánh", phone: "0932 109 876", vehicle: "Vinfast VF9", version: "Plus", value: "1.530.000.000 đ", date: "22/03/2024", staff: "Nguyễn Thị Hoa", status: "Đã ghép" },
  { id: "DH008", customer: "Bùi Thị Hương", phone: "0943 210 987", vehicle: "Toyota Camry", version: "2.5Q", value: "1.350.000.000 đ", date: "21/03/2024", staff: "Trần Minh Tuấn", status: "Mở" },
  { id: "DH007", customer: "Đặng Văn Giang", phone: "0954 321 098", vehicle: "Ford Ranger", version: "Wildtrak", value: "870.000.000 đ", date: "20/03/2024", staff: "Phạm Thị Lan", status: "Chờ giải ngân" },
  { id: "DH006", customer: "Võ Thanh Phong", phone: "0965 432 109", vehicle: "Honda CR-V", version: "L", value: "1.100.000.000 đ", date: "19/03/2024", staff: "Lê Văn Hải", status: "Đã giao" },
  { id: "DH005", customer: "Hoàng Thị Em", phone: "0976 543 210", vehicle: "Kia Morning", version: "Luxury", value: "390.000.000 đ", date: "18/03/2024", staff: "Nguyễn Thị Hoa", status: "Đã ghép" },
];

const statusColors: Record<string, string> = {
  "Mở": "bg-blue-100 text-blue-700",
  "Đã ghép": "bg-purple-100 text-purple-700",
  "Hóa đơn": "bg-orange-100 text-orange-700",
  "Chờ giải ngân": "bg-yellow-100 text-yellow-700",
  "Đã giao": "bg-green-100 text-green-700",
};

export function RecentOrders() {
  return (
    <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-800">Đơn hàng gần đây</h3>
        <a href="/orders" className="text-xs text-blue-600 hover:underline">Xem tất cả</a>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-[11px] font-medium text-gray-500 pb-2 uppercase">Mã ĐH</th>
              <th className="text-[11px] font-medium text-gray-500 pb-2 uppercase">Khách hàng</th>
              <th className="text-[11px] font-medium text-gray-500 pb-2 uppercase">Xe</th>
              <th className="text-[11px] font-medium text-gray-500 pb-2 uppercase">Giá trị</th>
              <th className="text-[11px] font-medium text-gray-500 pb-2 uppercase">TVBH</th>
              <th className="text-[11px] font-medium text-gray-500 pb-2 uppercase">Ngày</th>
              <th className="text-[11px] font-medium text-gray-500 pb-2 uppercase">Trạng thái</th>
              <th className="text-[11px] font-medium text-gray-500 pb-2 uppercase"></th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="py-2.5 text-xs font-medium text-blue-600">
                  <a href={`/orders/${order.id}`}>{order.id}</a>
                </td>
                <td className="py-2.5">
                  <p className="text-xs font-medium text-gray-800">{order.customer}</p>
                  <p className="text-[10px] text-gray-500">{order.phone}</p>
                </td>
                <td className="py-2.5">
                  <p className="text-xs text-gray-800">{order.vehicle}</p>
                  <p className="text-[10px] text-gray-500">{order.version}</p>
                </td>
                <td className="py-2.5 text-xs font-medium text-gray-800">{order.value}</td>
                <td className="py-2.5 text-xs text-gray-600">{order.staff}</td>
                <td className="py-2.5 text-xs text-gray-500">{order.date}</td>
                <td className="py-2.5">
                  <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium ${statusColors[order.status]}`}>
                    {order.status}
                  </span>
                </td>
                <td className="py-2.5">
                  <a href={`/orders/${order.id}`} className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg inline-flex">
                    <Eye size={14} />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
