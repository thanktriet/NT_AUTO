"use client";

import { Badge } from "@/components/ui/badge";

interface DeliveryItem {
  id: string;
  customer: string;
  vehicle: string;
  date: string;
  status: "Đã giao" | "Chờ giao" | "Đang xử lý";
}

const deliveries: DeliveryItem[] = [
  {
    id: "DH001",
    customer: "Nguyễn Văn An",
    vehicle: "Vinfast VF8 Plus",
    date: "15/03/2024",
    status: "Đã giao",
  },
  {
    id: "DH002",
    customer: "Trần Thị Bình",
    vehicle: "Toyota Vios G",
    date: "16/03/2024",
    status: "Chờ giao",
  },
  {
    id: "DH003",
    customer: "Lê Hoàng Cường",
    vehicle: "Hyundai Accent AT",
    date: "17/03/2024",
    status: "Đang xử lý",
  },
  {
    id: "DH004",
    customer: "Phạm Minh Đức",
    vehicle: "Mazda CX-5 Premium",
    date: "18/03/2024",
    status: "Chờ giao",
  },
  {
    id: "DH005",
    customer: "Hoàng Thị Em",
    vehicle: "Kia Morning Luxury",
    date: "18/03/2024",
    status: "Đang xử lý",
  },
  {
    id: "DH006",
    customer: "Võ Thanh Phong",
    vehicle: "Honda CR-V L",
    date: "19/03/2024",
    status: "Đã giao",
  },
];

const statusColors: Record<string, string> = {
  "Đã giao": "bg-green-100 text-green-700",
  "Chờ giao": "bg-yellow-100 text-yellow-700",
  "Đang xử lý": "bg-blue-100 text-blue-700",
};

export function DeliverySchedule() {
  return (
    <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-800">
          Lịch giao xe sắp tới
        </h3>
        <a href="/vehicles/schedule" className="text-xs text-blue-600 hover:underline">
          Xem tất cả
        </a>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-[11px] font-medium text-gray-500 pb-2 uppercase tracking-wider">
                Mã ĐH
              </th>
              <th className="text-[11px] font-medium text-gray-500 pb-2 uppercase tracking-wider">
                Khách hàng
              </th>
              <th className="text-[11px] font-medium text-gray-500 pb-2 uppercase tracking-wider">
                Xe
              </th>
              <th className="text-[11px] font-medium text-gray-500 pb-2 uppercase tracking-wider">
                Ngày giao
              </th>
              <th className="text-[11px] font-medium text-gray-500 pb-2 uppercase tracking-wider">
                Trạng thái
              </th>
            </tr>
          </thead>
          <tbody>
            {deliveries.map((item) => (
              <tr
                key={item.id}
                className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
              >
                <td className="py-2.5 text-xs font-medium text-blue-600">
                  {item.id}
                </td>
                <td className="py-2.5 text-xs text-gray-700">
                  {item.customer}
                </td>
                <td className="py-2.5 text-xs text-gray-600">{item.vehicle}</td>
                <td className="py-2.5 text-xs text-gray-600">{item.date}</td>
                <td className="py-2.5">
                  <span
                    className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium ${statusColors[item.status]}`}
                  >
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
