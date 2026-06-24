"use client";

import { FileText, Printer, Download } from "lucide-react";

interface Contract {
  id: string;
  customer: string;
  vehicle: string;
  value: string;
  date: string;
  status: "Đã ký" | "Chờ ký" | "Nháp";
}

const contracts: Contract[] = [
  {
    id: "HD00100001098",
    customer: "Nguyễn Văn An",
    vehicle: "Vinfast VF8 Plus",
    value: "1.250.000.000 đ",
    date: "10/03/2024",
    status: "Đã ký",
  },
  {
    id: "HD00100001099",
    customer: "Trần Thị Bình",
    vehicle: "Toyota Vios G CVT",
    value: "580.000.000 đ",
    date: "12/03/2024",
    status: "Chờ ký",
  },
  {
    id: "HD00100001100",
    customer: "Lê Hoàng Cường",
    vehicle: "Hyundai Accent 1.4 AT",
    value: "490.000.000 đ",
    date: "14/03/2024",
    status: "Nháp",
  },
];

const statusColors: Record<string, string> = {
  "Đã ký": "bg-green-100 text-green-700",
  "Chờ ký": "bg-yellow-100 text-yellow-700",
  "Nháp": "bg-gray-100 text-gray-600",
};

export function ContractSection() {
  return (
    <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <FileText size={16} className="text-blue-600" />
          <h3 className="text-sm font-semibold text-gray-800">
            Hợp đồng mua bán — HD00100001098
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1 px-3 py-1.5 text-xs bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Printer size={12} />
            In hợp đồng
          </button>
          <button className="flex items-center gap-1 px-3 py-1.5 text-xs border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors">
            <Download size={12} />
            Tải PDF
          </button>
        </div>
      </div>

      {/* Contract details */}
      <div className="grid grid-cols-2 gap-x-8 gap-y-3 text-xs">
        <div className="flex justify-between border-b border-gray-50 pb-2">
          <span className="text-gray-500">Số hợp đồng:</span>
          <span className="font-medium text-gray-800">HD00100001098</span>
        </div>
        <div className="flex justify-between border-b border-gray-50 pb-2">
          <span className="text-gray-500">Ngày lập:</span>
          <span className="font-medium text-gray-800">10/03/2024</span>
        </div>
        <div className="flex justify-between border-b border-gray-50 pb-2">
          <span className="text-gray-500">Khách hàng:</span>
          <span className="font-medium text-gray-800">Nguyễn Văn An</span>
        </div>
        <div className="flex justify-between border-b border-gray-50 pb-2">
          <span className="text-gray-500">SĐT:</span>
          <span className="font-medium text-gray-800">0912 345 678</span>
        </div>
        <div className="flex justify-between border-b border-gray-50 pb-2">
          <span className="text-gray-500">Xe:</span>
          <span className="font-medium text-gray-800">Vinfast VF8 Plus</span>
        </div>
        <div className="flex justify-between border-b border-gray-50 pb-2">
          <span className="text-gray-500">Màu xe:</span>
          <span className="font-medium text-gray-800">Xanh dương</span>
        </div>
        <div className="flex justify-between border-b border-gray-50 pb-2">
          <span className="text-gray-500">Giá trị HĐ:</span>
          <span className="font-medium text-blue-600">1.250.000.000 đ</span>
        </div>
        <div className="flex justify-between border-b border-gray-50 pb-2">
          <span className="text-gray-500">Trạng thái:</span>
          <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-medium bg-green-100 text-green-700">
            Đã ký
          </span>
        </div>
      </div>

      {/* Payment progress */}
      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-gray-500">Tiến độ thanh toán</span>
          <span className="text-xs font-semibold text-blue-600">75%</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all"
            style={{ width: "75%" }}
          ></div>
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-[10px] text-gray-400">Đã thanh toán: 937.500.000 đ</span>
          <span className="text-[10px] text-gray-400">Còn lại: 312.500.000 đ</span>
        </div>
      </div>
    </div>
  );
}
